"""explain_meta_error(code, lang) — plain-language explanation of a WhatsApp / Meta error code.

No dependencies (Python 3.8+). Reads whatsapp-error-codes.json from this folder
(CC BY 4.0, WAIA Connect — waiaconnect.com).
"""
import json
import os
import re

LANGS = ("en", "es", "pt", "it")
_BY_CODE = None


def load(file=None):
    global _BY_CODE
    path = file or os.path.join(os.path.dirname(os.path.abspath(__file__)), "whatsapp-error-codes.json")
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    _BY_CODE = {c["code"]: c for c in data["codes"]}
    return data


def normalize_code(code):
    """131047, "131047" or "(#131047) Re-engagement message" -> "131047"; None if there is no number."""
    if code is None:
        return None
    m = re.search(r"\d{1,8}", str(code))
    return m.group(0) if m else None


def explain_meta_error(code, lang="en"):
    """A dict with title, explanation, action, retryable, retry_after_seconds, ... or None if the code is unknown."""
    if _BY_CODE is None:
        load()
    c = normalize_code(code)
    row = _BY_CODE.get(c) if c else None
    if row is None:
        return None
    lang = lang if lang in LANGS else "en"
    return {
        "code": row["code"],
        "title": row["title"][lang],
        "explanation": row["explanation"][lang],
        "action": row["action"][lang],
        "retryable": row["retryable"],
        "retry_after_seconds": row["retryAfterSeconds"],
        "category": row["category"],
        "responsible": row["responsible"],
        "scope": row["scope"],
        "official": row["official"],
        "url": row["url"][lang],
        "source_urls": row["sourceUrls"],
        "verified_on": row["verifiedOn"],
        "origen": row.get("origen"),
    }


def retry_decision(code):
    """(retry, after_seconds). Unknown codes: no automatic retry."""
    e = explain_meta_error(code)
    if e is None or not e["retryable"]:
        return False, None
    return True, e["retry_after_seconds"]
