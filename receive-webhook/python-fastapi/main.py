"""Minimal WAIA Connect webhook receiver (Python 3.8+, FastAPI).

Docs: https://waiaconnect.com/en/docs/receive-webhook

    pip install -r requirements.txt
    CONNECT_WEBHOOK_SECRET=whsec_YOUR_ENDPOINT_SECRET uvicorn main:app --port 3000
"""
import hashlib
import hmac
import json
import os
import time

from fastapi import FastAPI, Request, Response

SECRET = os.environ.get("CONNECT_WEBHOOK_SECRET", "")
seen = set()  # use your database in production: dedupe on the envelope id (evt_…)

app = FastAPI()


def verify(ts: str, raw_body: bytes, sig: str) -> bool:
    """sha256=HMAC_SHA256(secret, "<X-Connect-Timestamp>.<raw body>"), 5-minute window."""
    if not SECRET or not ts or not sig or not ts.isdigit() or abs(time.time() - int(ts)) > 300:
        return False
    mac = hmac.new(SECRET.encode(), ts.encode() + b"." + raw_body, hashlib.sha256)
    return hmac.compare_digest("sha256=" + mac.hexdigest(), sig)


@app.post("/webhook")
async def webhook(request: Request):
    raw = await request.body()  # the RAW bytes: the signature is over them
    if not verify(
        request.headers.get("X-Connect-Timestamp", ""),
        raw,
        request.headers.get("X-Connect-Signature-256", ""),
    ):
        return Response("invalid signature", status_code=401)

    event = json.loads(raw)
    if event["id"] in seen:  # a retry: already handled
        return Response(status_code=200)
    seen.add(event["id"])

    data = event.get("data") or {}
    if event["type"] == "message.received":  # a customer wrote to you
        print("in  <-", data["message"].get("from"), data["message"].get("type"))
    elif event["type"] == "message.echo":  # Coexistence: the owner replied FROM THE PHONE
        print("echo ->", data["message"].get("to"), data["message"].get("type"))
    elif event["type"] == "message.status":  # sent / delivered / read / failed
        print("status", data.get("status"), data.get("connectMessageId") or data.get("messageId"))
    else:
        print("other", event["type"])
    return Response(status_code=200)  # answer fast; do heavy work asynchronously
