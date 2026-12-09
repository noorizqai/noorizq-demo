# Spatial-1 cloud lip server (Colab GPU tier)
# Contract with the lab (spatial-1-lab.html):
#   POST {ping:true}                      -> {pong:true, model:"flare"|"avsr"|"stub", ready:bool, err?}
#   POST {crops:[{t,w,h,d(b64)}], fps, frames, feat} -> {word, similarity, transcript} | {error}
# Crops are 48x48 grayscale mouth-region stills only. No full frames ever arrive.
#
# FLARE (jxzhanggg/FLARE) is the primary model per the user's decision: their finetuned
# lipreading checkpoint reads open vocabulary (LRS3-scale). Their released inference path
# is fairseq-based; we replicate infer_s2s.py in-process (model loads once, per request we
# write a 96x96 lip mp4 + one-row manifest and run task.inference_step, mirroring
# decode.sh with modalities=["video"] and the face stream set to null, which their
# hubert_dataset.py explicitly supports). If FLARE's env fails to install/load, we fall
# back to Auto-AVSR (mpc001/auto_avsr, demo-grade API), then to stub. Honest modes only.
import base64, json, math, os, shutil, subprocess, sys, tempfile, time
import numpy as np

MODE = os.environ.get("LIP_MODE", "flare")   # "flare" primary, "avsr" fallback, "stub" wiring-only
READY = {"ok": False, "err": None}
M = {}

def _clone(url, dst):
    if not os.path.isdir(dst):
        subprocess.run(["git", "clone", "--depth", "1", url, dst], check=True)

# ---------- crops -> video ----------
def crops_to_video(crops, fps=25.0):
    """(T,48,48) float32 0..1 video from base64 grayscale crops, in time order."""
    ts, frames = [], []
    for c in crops:
        raw = base64.b64decode(c["d"])
        ts.append(c["t"]); frames.append(np.frombuffer(raw, np.uint8).reshape(c["h"], c["w"]))
    order = np.argsort(ts)
    v = np.stack([frames[i] for i in order]).astype(np.float32) / 255.0
    return v, fps

def write_lip_mp4(v, fps, path):
    """v: (T,48,48) float 0..1 -> 96x96 grayscale mp4 at fps, FLARE/AutoAVSR input format."""
    import cv2
    T = v.shape[0]
    if T < 3:
        raise RuntimeError(f"only {T} crop frame(s) arrived; need >=3 for a read")
    vw = cv2.VideoWriter(path, cv2.VideoWriter_fourcc(*"mp4v"), max(8.0, min(40.0, float(fps))), (96, 96), False)
    if not vw.isOpened():
        vw = cv2.VideoWriter(path, cv2.VideoWriter_fourcc(*"mp4v"), max(8.0, min(40.0, float(fps))), (96, 96), True)
    for i in range(T):
        f = cv2.resize(v[i], (96, 96), interpolation=cv2.INTER_LINEAR)
        vw.write(f)
    vw.release()
    cap = cv2.VideoCapture(path)
    n = int(cap.get(cv2.CAP_PROP_FRAME_COUNT)); cap.release()
    if n < T:  # some writers drop late frames; pad by repeating the last
        vw = cv2.VideoWriter(path, cv2.VideoWriter_fourcc(*"mp4v"), max(8.0, min(40.0, float(fps))), (96, 96), False)
        for i in range(max(T, n)):
            f = cv2.resize(v[min(i, T - 1)], (96, 96), interpolation=cv2.INTER_LINEAR)
            vw.write(f)
        vw.release()
        cap = cv2.VideoCapture(path); n = int(cap.get(cv2.CAP_PROP_FRAME_COUNT)); cap.release()
    return n

# ---------- FLARE ----------
def load_flare():
    import torch
    from fairseq import checkpoint_utils, utils as fsutils
    repo = "/content/FLARE"; flare = os.path.join(repo, "flare")
    _clone("https://github.com/jxzhanggg/FLARE.git", repo)
    for p in (repo, flare):
        if p not in sys.path: sys.path.insert(0, p)
    import flare.hubert  # noqa: registers the av_hubert task + model
    ckpt = os.environ.get("FLARE_CKPT", "/content/flare_finetuned_base.pt")
    if not os.path.exists(ckpt):
        from huggingface_hub import hf_hub_download
        ckpt = hf_hub_download(repo_id="Anony94/FLARE-checkpoints",
                               filename="pretrained_models/exp_22_base/finetuned/checkpoints/checkpoint_last.pt")
    models, saved_cfg, task = checkpoint_utils.load_model_ensemble_and_task([ckpt])
    models = [m.eval() for m in models]
    if torch.cuda.is_available():
        models = [m.cuda() for m in models]
    # mirror infer_s2s.py: modalities override, tokenizer/bpe, generation cfg from their s2s_decode.yaml
    saved_cfg.task.modalities = ["video"]
    task.build_tokenizer(saved_cfg.tokenizer); task.build_bpe(saved_cfg.bpe)
    task.cfg.noise_prob = 0.0; task.cfg.noise_snr = 0; task.cfg.noise_wav = None
    task.cfg.modalities = ["video"]
    from fairseq.dataclass.configs import GenerationConfig
    gen = GenerationConfig()
    gen.beam = 50; gen.max_len_a = 1.0; gen.max_len_b = 0; gen.lenpen = 1.0; gen.lm_weight = 0.0
    gen.score_reference = False
    M.update(dict(models=models, saved_cfg=saved_cfg, task=task, gen=gen,
                  dictdir=os.path.join(flare, "data_demo", "tsv_merge_face_lip_dataset"),
                  torch=torch, fsutils=fsutils))

def infer_flare(crops, fps):
    import torch
    task = M["task"]; models = M["models"]; saved = M["saved_cfg"]; fsutils = M["fsutils"]
    v, fps = crops_to_video(crops, fps)
    tmp = tempfile.mkdtemp(prefix="sp1req_")
    for f in ("dict.wrd.txt", "dict.km.txt"):
        shutil.copy(os.path.join(M["dictdir"], f), os.path.join(tmp, f))
    lip = os.path.join(tmp, "lip.mp4")
    n = write_lip_mp4(v, fps, lip)
    size = os.path.getsize(lip)
    with open(os.path.join(tmp, "test.tsv"), "w") as f:
        f.write("/\n")
        f.write(f"utt\t{lip}\tnull\t{lip}\t{n}\t{size}\n")   # id, face(null), lip, audio(unused), nframes, size
    with open(os.path.join(tmp, "test.wrd"), "w") as f:
        f.write("yes\n")
    task.cfg.data = tmp; task.cfg.label_dir = tmp
    saved.task.data = tmp; saved.task.label_dir = tmp
    task.load_dataset("test", task_cfg=saved.task)
    ds = task.dataset("test"); ds.testing = True
    itr = task.get_batch_iterator(
        dataset=ds, max_tokens=1000, max_sentences=1,
        max_positions=fsutils.resolve_max_positions(task.max_positions(), *[m.max_positions() for m in models]),
        ignore_invalid_inputs=False, required_batch_size_multiple=1, seed=1,
        num_shards=1, shard_id=0, num_workers=0, data_buffer_size=0,
    ).next_epoch_itr(shuffle=False)
    sample = next(itr)
    gen = task.build_generator(models, M["gen"], extra_gen_cls_kwargs={"lm_model": None, "lm_weight": 0.0})
    if torch.cuda.is_available():
        sample = fsutils.move_to_cuda(sample)
    hypos = task.inference_step(gen, models, sample)
    h = hypos[0][0]
    ids = h["tokens"].int().cpu()
    text = task.datasets["test"].label_processors[0].decode(ids, {task.target_dictionary.pad(), task.target_dictionary.eos()})
    text = " ".join(text.split())
    score = float(h.get("score") or 0.0)
    sim = min(1.0, max(0.0, 2 ** (score / max(1, len(ids)))))   # per-token confidence from beam score
    words = text.split()
    return {"word": words[0] if words else None, "similarity": round(sim, 3), "transcript": text}

# ---------- Auto-AVSR fallback ----------
def load_avsr():
    import torch, argparse
    repo = "/content/auto_avsr"
    _clone("https://github.com/mpc001/auto_avsr.git", repo)
    if repo not in sys.path: sys.path.insert(0, repo)
    ckpt = os.environ.get("AVSR_CKPT", "/content/vsr_trlrs2lrs3vox2avsp_base.pth")
    if not os.path.exists(ckpt):
        got = False
        for url in ("http://www.doc.ic.ac.uk/~pm4115/autoAVSR/vsr_trlrs2lrs3vox2avsp_base.pth",):
            try:
                subprocess.run(["wget", "-q", "--content-disposition", url, "-O", ckpt],
                               check=True, timeout=1800); got = True; break
            except Exception:
                pass
        if not got:
            subprocess.run(["pip", "install", "-q", "gdown"], check=True)
            subprocess.run(["gdown", "-O", ckpt, "1r1kx7l9sWnDOCnaFHIGvOtzuhFyFA88_"],
                           check=True, timeout=3600)
    from lightning import ModelModule, get_beam_search_decoder  # the repo's lightning.py
    mm = ModelModule(argparse.Namespace(modality="video"))
    ck = torch.load(ckpt, map_location="cpu")
    mm.model.load_state_dict(ck)
    mm.eval()
    mm.to("cuda" if torch.cuda.is_available() else "cpu")
    M.update(dict(mm=mm, torch=torch))

def infer_avsr(crops, fps):
    """Auto-AVSR test transform: /255, center-crop 88, grayscale, Normalize(0.421,0.165).
    Their crops are 96x96 mouth regions; ours are 48x48, so upscale to 96 first."""
    import cv2
    torch = M["torch"]; mm = M["mm"]
    v, fps = crops_to_video(crops, fps)
    fr = []
    for i in range(v.shape[0]):
        f = cv2.resize(v[i], (96, 96), interpolation=cv2.INTER_LINEAR)
        f = f[4:92, 4:92]                       # CenterCrop(88) equivalent
        f = (f - 0.421) / 0.165
        fr.append(f.astype(np.float32))
    x = torch.from_numpy(np.stack(fr)).float().unsqueeze(1)     # (T,1,88,88)
    dev = next(mm.parameters()).device
    with torch.no_grad():
        text = mm(x.to(dev))
    return {"word": (text.split()[0] if text.split() else None),
            "similarity": 0.5, "transcript": text.strip()}

# ---------- stub ----------
def infer_stub(crops, fps):
    return {"word": "stub", "similarity": 0.5, "transcript": "stub mode: wiring only, no model"}

def load_model():
    """FLARE primary (user's call). If its env fails, Auto-AVSR. If that fails, stub."""
    if MODE == "stub":
        M["kind"] = "stub"; return "stub"
    try:
        load_flare(); M["kind"] = "flare"; READY["ok"] = True; return "flare"
    except Exception as e:
        err = f"flare: {type(e).__name__}: {e}"
    try:
        load_avsr(); M["kind"] = "avsr"; READY["ok"] = True
        READY["err"] = err; return "avsr"
    except Exception as e2:
        READY["err"] = err + f" | avsr: {type(e2).__name__}: {e2}"
    M["kind"] = "stub"; return "stub"

LOADED = load_model()
INF = {"flare": infer_flare, "avsr": infer_avsr, "stub": infer_stub}[M["kind"]]

# ---- app ----
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
import nest_asyncio, threading, uvicorn

api = FastAPI()
api.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

@api.post("/")
async def root(req: Request):
    j = await req.json()
    if j.get("ping"):
        return {"pong": True, "model": M["kind"], "ready": READY["ok"] or M["kind"] == "stub",
                **({"fallback_reason": READY["err"]} if READY["err"] else {})}
    try:
        out = INF(j["crops"], j.get("fps", 25.0))
        return out
    except Exception as e:
        return {"word": None, "similarity": 0, "error": f"{type(e).__name__}: {e}"}

subprocess.run("pkill -f cloudflared; fuser -k 7860/tcp; sleep 1", shell=True, capture_output=True)

os.environ["SP1_SERVER_UP"] = "1"   # rerun-of-cell guard: the notebook skips re-exec when set
