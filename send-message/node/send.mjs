// Send WhatsApp messages with the WAIA Connect API (Node 18+, no dependencies).
// Docs: https://waiaconnect.com/en/docs/send-a-message
//
//   CONNECT_API_KEY=YOUR_API_KEY CONNECTION_ID=conn_YOUR_CONNECTION_ID TO=5491100000000 \
//     node send.mjs text|media|template|buttons|list
import { randomUUID } from "node:crypto";

const API = `${process.env.CONNECT_API_BASE ?? "https://api.waiaconnect.com"}/v1/messages`;
const { CONNECT_API_KEY, CONNECTION_ID, TO } = process.env;
if (!CONNECT_API_KEY || !CONNECTION_ID || !TO) {
  console.error("Set CONNECT_API_KEY, CONNECTION_ID and TO");
  process.exit(2);
}

const MESSAGES = {
  text: { type: "text", text: { body: "Hello from WAIA Connect" } },
  // Connect does not store files: host the file and send its https link (Meta downloads it).
  media: {
    type: "document",
    document: { link: "https://your-server.example.com/invoice.pdf", filename: "invoice.pdf", caption: "Your invoice" }
  },
  // The template must already be APPROVED in Meta. "components" carries its variables.
  template: { type: "template", template: { name: "hello_world", language: "en_US", components: [] } },
  // Interactive messages only go out inside the 24-hour window.
  buttons: {
    type: "interactive",
    interactive: {
      type: "button",
      body: { text: "Do you confirm your appointment on Thursday at 10:30?" },
      action: {
        buttons: [
          { type: "reply", reply: { id: "confirm", title: "Confirm" } },
          { type: "reply", reply: { id: "reschedule", title: "Reschedule" } }
        ]
      }
    }
  },
  list: {
    type: "interactive",
    interactive: {
      type: "list",
      body: { text: "Pick your order" },
      action: {
        button: "See options",
        sections: [{ title: "Pizzas", rows: [{ id: "pz-1", title: "Margherita" }, { id: "pz-2", title: "Pepperoni" }] }]
      }
    }
  }
};

export async function send(message, idempotencyKey = randomUUID()) {
  const res = await fetch(API, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${CONNECT_API_KEY}`,
      // One fresh key per message; reuse it ONLY when retrying the same message.
      "Idempotency-Key": idempotencyKey,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ connectionId: CONNECTION_ID, to: TO, ...message })
  });
  return { status: res.status, body: await res.json() };
}

const kind = process.argv[2] ?? "text";
if (!MESSAGES[kind]) {
  console.error(`usage: node send.mjs ${Object.keys(MESSAGES).join("|")}`);
  process.exit(2);
}
// 202 → { id: "msg_…", status: "queued" }: accepted, NOT sent yet.
console.log(await send(MESSAGES[kind]));
