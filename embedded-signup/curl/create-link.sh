#!/usr/bin/env bash
# Create a white-label onboarding link for ONE of your customers and follow it up.
# Docs: https://waiaconnect.com/en/docs/hosted-onboarding
#       https://waiaconnect.com/en/docs/webhooks-api          (the webhook born with the link)
#       https://waiaconnect.com/en/docs/onboarding-link-intro-page (intro: full | minimal)
#
#   CONNECT_API_KEY=YOUR_API_KEY ./create-link.sh
set -euo pipefail

API="https://api.waiaconnect.com/v1"
KEY="${CONNECT_API_KEY:?set CONNECT_API_KEY}"

# 1) The link. externalId = YOUR id for this customer: it travels in every webhook of the
#    number (envelope.connection.externalId), so you need no mapping table.
#    webhook = the number is born with its webhook; its secret comes back NOW, once.
curl -sS -X POST "$API/onboarding-links" \
  -H "Authorization: Bearer $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "label": "Sample Pharmacy",
    "externalId": "pharmacy-42",
    "lang": "en",
    "intro": "minimal",
    "expiresIn": 86400,
    "redirectUrl": "https://app.yourcompany.com/whatsapp/done",
    "webhook": {
      "url": "https://api.yourcompany.com/hooks/connect",
      "events": ["connection.created", "onboarding.completed", "onboarding.failed", "message.received", "message.status"]
    }
  }'
# 201 → { "url": "https://…/c/<token>", "expiresAt": "…", "publicId": "onb_…",
#         "webhook": { "secret": "whsec_…", "createdOnCompletion": true, … } }
# The url (with its single-use token) and the secret are shown ONCE: store them now.
# 409 CONNECTION_EXTERNAL_ID_TAKEN = another number of your account already uses that externalId.

# 2) Optional: poll one link instead of waiting for onboarding.completed / onboarding.failed.
# curl -sS "$API/onboarding-links/onb_YOUR_LINK_ID" -H "Authorization: Bearer $KEY"
# → status (pending | used | expired | revoked), engagement, outcome { state, reason, metaErrorCode, linkUsable, … }

# 3) Every link of one customer (newest first).
# curl -sS "$API/onboarding-links?externalId=pharmacy-42" -H "Authorization: Bearer $KEY"

# 4) Revoke a pending link.
# curl -sS -X DELETE "$API/onboarding-links/onb_YOUR_LINK_ID" -H "Authorization: Bearer $KEY"
