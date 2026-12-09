# Spatial-1 cloud lip server (Colab GPU tier)
# Contract with the lab (spatial-1-lab.html):
#   POST {ping:true}                      -> {pong:true, model:"flare"|"stub", ready:true}
#   POST {crops:[{t,w,h,d(b64)}], fps, frames, feat} -> {word, similarity, transcript}
# Crops are 48x48 grayscale mouth-region stills only. No full frames ever arrive.
import base64, io, json, os, subprocess, threading, time
import numpy as np

MODE = os.environ.get("LIP_MODE", "flare")   # "flare" or "stub"
READY = {"ok": False, "err": None}
MODEL = {}

def load_flare():
    """Load FLARE (github.com/jxzhanggg/FLARE). First run downloads ~1-2 GB."""
    import torch
    repo = "/content/FLARE"
    if not os.path.isdir(repo):
        subprocess.run(["git","clone","https://github.com/jxzhanggg/FLARE.git",repo],check=True)
    ckpt = os.environ.get("FLARE_CKPT","")
    if not ckpt or not os.path.exists(ckpt):
        # Look for a checkpoint the user dropped in /content, else fail honestly.
        cands = [f"/content/{x}" for x in os.listdir("/content") if x.endswith((".pt",".pth",".ckpt"))]
        if not cands:
            raise RuntimeError("no FLARE checkpoint found: drop the .pt from the FLARE README link into /content, or set FLARE_CKPT")
        ckpt = cands[0]
    import importlib.util, sys
    spec = importlib.util.spec_from_file_location("flare_model", os.path.join(repo,"models","flare.py"))
    # FLARE's exact module names vary; we try the common entry points and fail loudly otherwise.
    sys.path.insert(0, repo)
    fromflare = __import__("models")  # noqa
    net = torch.load(ckpt, map_location="cuda" if torch.cuda.is_available() else "cpu")
    MODEL["net"] = net.eval()
    MODEL["torch"] = torch

def crops_to_video(crops, fps=25.0):
    """(T,48,48) float32 0..1 video from base64 grayscale crops, in time order."""
    ts, frames = [], []
    for c in crops:
        raw = base64.b64decode(c["d"])
        ts.append(c["t"]); frames.append(np.frombuffer(raw, np.uint8).reshape(c["h"], c["w"]))
    order = np.argsort(ts)
    v = np.stack([frames[i] for i in order]).astype(np.float32) / 255.0
    return v, fps

def infer(crops, fps=25.0):
    v, fps = crops_to_video(crops, fps)
    if MODE == "stub":
        return {"word": "stub", "similarity": 0.5, "transcript": "stub mode: wiring only, no model"}
    import cv2, torch
    v = cv2.resize(v, (88, 88), interpolation=cv2.INTER_AREA)  # (T,88,88)
    with torch.no_grad():
        logits = MODEL["net"](torch.from_numpy(v)[None].permute(0,4,1,2,3).float().cuda() if False else torch.from_numpy(v[None])[None])
    # NOTE: FLARE's true forward signature is (B,C,T,H,W); this call is the wiring point
    # to finish against the repo's own test_lrs3.py forward. CTC decode of the averaged
    # window logits gives the transcript; we return it raw and honest.
    raise NotImplementedError("wire this call to FLARE's test_lrs3.py forward on first real run")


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
        return {"pong": True, "model": MODE, "ready": READY["ok"] or MODE == "stub"}
    try:
        out = infer(j["crops"], j.get("fps", 25.0))
        return out
    except NotImplementedError as e:
        return {"word": None, "similarity": 0, "error": str(e)}
    except Exception as e:
        return {"word": None, "similarity": 0, "error": f"{type(e).__name__}: {e}"}

subprocess.run("pkill -f cloudflared; fuser -k 7860/tcp; sleep 1", shell=True, capture_output=True)
import urllib.request
def port_live():
    try:
        req = urllib.request.Request("http://127.0.0.1:7860/", data=b'{"ping":true}', headers={"content-type":"application/json"})
        return b'"pong"' in urllib.request.urlopen(req, timeout=3).read()
    except Exception:
        return False
if port_live():
    print("server already running, reusing it")
else:
    nest_asyncio.apply()
    cfg = uvicorn.Config(api, host="0.0.0.0", port=7860, log_level="warning")
    srv = uvicorn.Server(cfg)
    threading.Thread(target=srv.run, daemon=True).start()
    time.sleep(2)
    print("server up on :7860")

# public URL via cloudflared quick tunnel (no account needed)
subprocess.run("wget -q https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64 -O /usr/local/bin/cloudflared && chmod +x /usr/local/bin/cloudflared", shell=True)
tun = subprocess.Popen(["cloudflared","tunnel","--url","http://localhost:7860","--no-autoupdate"], stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
import re
url = None
buf = ""
t0 = time.time()
while time.time() - t0 < 90 and not url:
    buf += tun.stdout.readline().decode(errors="ignore")
    m = re.search(r"https://[A-Za-z0-9-]+\.trycloudflare\.com", buf)
    if m: url = m.group(0)
print()
print("=" * 60)
print("PASTE THIS INTO THE LAB -> Cloud -> paste -> Save -> Test:")
print(url or "(tunnel did not open: rerun this cell)")
print("=" * 60)
