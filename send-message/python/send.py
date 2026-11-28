"""Send WhatsApp messages with the WAIA Connect API (Python 3.8+, requests).

Docs: https://waiaconnect.com/en/docs/send-a-message

    pip install requests
    CONNECT_API_KEY=YOUR_API_KEY CONNECTION_ID=conn_YOUR_CONNECTION_ID TO=5491100000000 \
        python send.py text|media|template|buttons|list
"""
import os
import sys
import uuid

import requests

API = os.environ.get("CONNECT_API_BASE", "https://api.waiaconnect.com") + "/v1/messages"

MESSAGES = {
    "text": {"type": "text", "text": {"body": "Hello from WAIA Connect"}},
    # Connect does not store files: host the file and send its https link (Meta downloads it).
    "media": {
        "type": "image",
        "image": {"link": "https://your-server.example.com/product.jpg", "caption": "New product"},
    },
    # The template must already be APPROVED in Meta. "components" carries its variables.
    "template": {"type": "template", "template": {"name": "hello_world", "language": "en_US", "components": []}},
    # Interactive messages only go out inside the 24-hour window.
    "buttons": {
        "type": "interactive",
        "interactive": {
            "type": "button",
            "body": {"text": "Do you confirm your appointment on Thursday at 10:30?"},
            "action": {
                "buttons": [
                    {"type": "reply", "reply": {"id": "confirm", "title": "Confirm"}},
                    {"type": "reply", "reply": {"id": "reschedule", "title": "Reschedule"}},
                ]
            },
        },
    },
    "list": {
        "type": "interactive",
        "interactive": {
            "type": "list",
            "body": {"text": "Pick your order"},
            "action": {
                "button": "See options",
                "sections": [
                    {"title": "Pizzas", "rows": [{"id": "pz-1", "title": "Margherita"}, {"id": "pz-2", "title": "Pepperoni"}]}
                ],
            },
        },
    },
}


def send(message, idempotency_key=None):
    res = requests.post(
        API,
        headers={
            "Authorization": "Bearer " + os.environ["CONNECT_API_KEY"],
            # One fresh key per message; reuse it ONLY when retrying the same message.
            "Idempotency-Key": idempotency_key or str(uuid.uuid4()),
        },
        json={"connectionId": os.environ["CONNECTION_ID"], "to": os.environ["TO"], **message},
        timeout=30,
    )
    return res.status_code, res.json()


if __name__ == "__main__":
    kind = sys.argv[1] if len(sys.argv) > 1 else "text"
    if kind not in MESSAGES:
        sys.exit("usage: python send.py " + "|".join(MESSAGES))
    # 202 -> {"id": "msg_…", "status": "queued"}: accepted, NOT sent yet.
    print(send(MESSAGES[kind]))
