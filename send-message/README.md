# Send a WhatsApp message (text, media, template, buttons, list)

`POST /v1/messages` with the WAIA Connect API, in **curl**, **Node.js** and **Python**.

- Every call carries `Authorization: Bearer YOUR_API_KEY` and an **`Idempotency-Key`** (a fresh UUID per message; a retry with the same key returns the same record instead of sending twice).
- The answer is **202** `{ "id": "msg_…", "status": "queued" }`: accepted, not sent yet. Track it with `GET /v1/messages/{id}` or the `message.status` webhook.
- `connectionId` is the `id` from `GET /v1/connections`; `to` is E.164, digits only.
- **Files:** Connect does not store files. Host the file and send its https `link` inside `image` / `document` / `audio` / `video`; Meta downloads it. Google Drive or Dropbox share links do not work.
- **Free text, buttons and lists** only go out inside the 24-hour window; outside it, use an approved **template**.

```bash
export CONNECT_API_KEY=YOUR_API_KEY CONNECTION_ID=conn_YOUR_CONNECTION_ID TO=5491100000000
./curl/send.sh text            # or: media | template | buttons | list
node node/send.mjs buttons     # Node 18+
python python/send.py template # pip install requests
```

Docs: [Send a message](https://waiaconnect.com/en/docs/send-a-message) · [Send media](https://waiaconnect.com/en/docs/send-media) · [Send a template](https://waiaconnect.com/en/docs/send-a-template) · [Buttons and lists](https://waiaconnect.com/en/docs/buttons-and-lists) · [Idempotency](https://waiaconnect.com/en/docs/idempotency)
