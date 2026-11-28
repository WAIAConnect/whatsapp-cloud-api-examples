# Receive WhatsApp messages by webhook

Minimal receivers for WAIA Connect webhooks in **Node.js (Express)** and **Python (FastAPI)**.
They verify the signature over the **raw body**, deduplicate on the envelope `id` (`evt_…`) and handle:

| Event | What it is |
|---|---|
| `message.received` | A customer wrote to you. `data.message` is the WhatsApp message object. |
| `message.echo` | **Coexistence:** a message the owner sent **from the WhatsApp Business app on the phone** (`data.origin = "device"`). |
| `message.status` | Receipt of a message: `sent`, `delivered`, `read`, `failed`. For API sends, `connectMessageId` is your `msg_…`. |

Connect POSTs a versioned JSON envelope (`id`, `type`, `version`, `createdAt`, `connection`, `sequence`, `data`) with the headers `X-Connect-Signature-256`, `X-Connect-Timestamp`, `X-Connect-Delivery-Id` and `X-Connect-Event`. Delivery order is not guaranteed and a delivery can arrive more than once: order by `createdAt` + `sequence`, dedupe by `id`.

```bash
cd node-express && npm install && CONNECT_WEBHOOK_SECRET=whsec_YOUR_ENDPOINT_SECRET node server.js
cd python-fastapi && pip install -r requirements.txt && CONNECT_WEBHOOK_SECRET=whsec_YOUR_ENDPOINT_SECRET uvicorn main:app --port 3000
```

Expose it over HTTPS (e.g. `https://your-server.example.com/webhook`) and add it in the panel → **Webhooks**.

Docs: [Receive the webhook](https://waiaconnect.com/en/docs/receive-webhook) · [Event types](https://waiaconnect.com/en/docs/event-types) · [Verify the signature](https://waiaconnect.com/en/docs/verify-signature) · [Idempotency and order](https://waiaconnect.com/en/docs/idempotency)
