#!/usr/bin/env bash
# Send WhatsApp messages with the WAIA Connect API (curl).
# Docs: https://waiaconnect.com/en/docs/send-a-message
#
#   export CONNECT_API_KEY=YOUR_API_KEY            # wc_live_… from the panel (API keys)
#   export CONNECTION_ID=conn_YOUR_CONNECTION_ID   # "id" from GET /v1/connections
#   export TO=5491100000000                        # E.164, digits only
#   ./send.sh text|media|template|buttons|list
set -euo pipefail

API="${CONNECT_API_BASE:-https://api.waiaconnect.com}/v1/messages"
: "${CONNECT_API_KEY:?set CONNECT_API_KEY}" "${CONNECTION_ID:?set CONNECTION_ID}" "${TO:?set TO}"

case "${1:-text}" in
  text)
    BODY='{"type":"text","text":{"body":"Hello from WAIA Connect"}}' ;;
  media)
    # Connect does not store files: host the file and send its https link (Meta downloads it).
    BODY='{"type":"image","image":{"link":"https://your-server.example.com/product.jpg","caption":"New product"}}' ;;
  template)
    # The template must already be APPROVED in Meta. "components" carries its variables.
    BODY='{"type":"template","template":{"name":"hello_world","language":"en_US","components":[]}}' ;;
  buttons)
    # Interactive messages only go out inside the 24-hour window.
    BODY='{"type":"interactive","interactive":{"type":"button","body":{"text":"Do you confirm your appointment on Thursday at 10:30?"},"action":{"buttons":[{"type":"reply","reply":{"id":"confirm","title":"Confirm"}},{"type":"reply","reply":{"id":"reschedule","title":"Reschedule"}}]}}}' ;;
  list)
    BODY='{"type":"interactive","interactive":{"type":"list","body":{"text":"Pick your order"},"action":{"button":"See options","sections":[{"title":"Pizzas","rows":[{"id":"pz-1","title":"Margherita"},{"id":"pz-2","title":"Pepperoni"}]}]}}}' ;;
  *) echo "usage: $0 text|media|template|buttons|list" >&2; exit 2 ;;
esac

# Add connectionId + to to the body.
BODY="{\"connectionId\":\"${CONNECTION_ID}\",\"to\":\"${TO}\",${BODY#\{}"

# One fresh Idempotency-Key per message (reuse it only when retrying the SAME message).
IDEM="$(cat /proc/sys/kernel/random/uuid 2>/dev/null || uuidgen)"

curl -sS -X POST "$API" \
  -H "Authorization: Bearer ${CONNECT_API_KEY}" \
  -H "Idempotency-Key: ${IDEM}" \
  -H "Content-Type: application/json" \
  -d "$BODY"
echo
# 202 → {"id":"msg_…","status":"queued"}: accepted, NOT sent yet.
# Track it with GET /v1/messages/msg_… or the message.status webhook.
