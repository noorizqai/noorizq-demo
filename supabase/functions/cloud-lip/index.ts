// Spatial-1 cloud lip pass (server tier).
// Receives a prepared lip-feature clip from the lab, routes it to a GPU-hosted
// lip-reading model (e.g. FLARE) when LIP_MODEL_ENDPOINT is configured, and
// honestly reports unavailability otherwise. The lab treats any non-OK or
// non-word response as "no cloud pass" and keeps its instant local answer.
// Deploy: supabase functions deploy cloud-lip
import { serve } from "https://deno.land/std@0.208.0/http/server.ts";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "authorization, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return new Response("method not allowed", { status: 405, headers: CORS });
  const upstream = Deno.env.get("LIP_MODEL_ENDPOINT");
  if (!upstream) {
    return Response.json({ available: false, reason: "no cloud lip model attached" }, { headers: CORS });
  }
  try {
    const clip = await req.json();
    const r = await fetch(upstream, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(clip),
    });
    if (!r.ok) return Response.json({ available: false, reason: `upstream ${r.status}` }, { headers: CORS });
    return Response.json(await r.json(), { headers: CORS });
  } catch (e) {
    return Response.json({ available: false, reason: String(e) }, { headers: CORS });
  }
});
