# WhatsApp webhook in a Supabase Edge Function

A Supabase Edge Function that receives WAIA Connect webhooks, **verifies the signature** (Web Crypto), stores every WhatsApp message in Postgres **exactly once** (`whatsapp_messages`, unique on the WhatsApp id) and, if you want, auto-replies through the API. It is the same code as the published guide.

```bash
supabase db push                                   # runs supabase/migrations/… (2 tables, RLS on)
supabase secrets set CONNECT_WEBHOOK_SECRET=whsec_YOUR_ENDPOINT_SECRET
supabase secrets set CONNECT_API_KEY=YOUR_API_KEY  # only needed to auto-reply
supabase secrets set AUTO_REPLY_TEXT="Thanks, we got your message"   # optional
supabase functions deploy connect-webhook --no-verify-jwt
```

**`--no-verify-jwt` is required:** Connect does not send a Supabase token, so with JWT verification on every delivery gets a 401. The HMAC signature is what proves the request comes from Connect.

Then, in the WAIA Connect panel → **Webhooks**, add `https://<your-project>.supabase.co/functions/v1/connect-webhook` with the events `message.received`, `message.echo` and `message.status`, and press **Test**.

Guide: [English](https://waiaconnect.com/en/guides/supabase-edge-function-whatsapp-webhook) · [Español](https://waiaconnect.com/guias/supabase-edge-function-webhook-whatsapp)
