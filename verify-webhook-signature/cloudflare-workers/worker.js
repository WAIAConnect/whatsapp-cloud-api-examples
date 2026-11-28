// Minimal Cloudflare Worker that receives WAIA Connect webhooks.
// Secret: `npx wrangler secret put CONNECT_WEBHOOK_SECRET` (your whsec_… value).
import { verifySignature } from "./verify.js";

export default {
  async fetch(request, env) {
    if (request.method !== "POST") return new Response("Method Not Allowed", { status: 405 });
    const raw = await request.text(); // raw body BEFORE parsing
    const ok = await verifySignature(
      env.CONNECT_WEBHOOK_SECRET,
      request.headers.get("X-Connect-Timestamp") ?? "",
      raw,
      request.headers.get("X-Connect-Signature-256") ?? ""
    );
    if (!ok) return new Response("invalid signature", { status: 401 });

    const event = JSON.parse(raw);
    // Deduplicate on event.id (evt_…): it is the same on every retry.
    console.log(event.type, event.id);
    return new Response("ok", { status: 200 });
  }
};
