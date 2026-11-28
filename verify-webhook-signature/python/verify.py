"""Verify the X-Connect-Signature-256 header of a WAIA Connect webhook delivery.

Scheme (https://waiaconnect.com/en/docs/verify-signature):
    X-Connect-Signature-256: sha256=HMAC_SHA256(secret, "<X-Connect-Timestamp>.<raw body>")
"""
import hashlib
import hmac
import time
from typing import Optional

MAX_AGE_SECONDS = 300  # reject deliveries older than 5 minutes (anti-replay)


def verify_signature(
    secret: str,
    timestamp: str,
    raw_body: bytes,
    signature: str,
    now: Optional[float] = None,
) -> bool:
    """raw_body must be the EXACT bytes received (do not re-serialize the JSON)."""
    if not secret or not timestamp or not signature:
        return False
    try:
        ts = int(timestamp)
    except ValueError:
        return False
    if now is None:
        now = time.time()
    if abs(now - ts) > MAX_AGE_SECONDS:
        return False
    mac = hmac.new(secret.encode(), timestamp.encode() + b"." + raw_body, hashlib.sha256)
    expected = "sha256=" + mac.hexdigest()
    return hmac.compare_digest(expected, signature)  # constant-time compare
