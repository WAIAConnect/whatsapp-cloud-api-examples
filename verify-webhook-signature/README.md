# Verify the WAIA Connect webhook signature (HMAC-SHA256)

Every webhook delivery from WAIA Connect is signed:

```
X-Connect-Signature-256: sha256=HMAC_SHA256(secret, "<X-Connect-Timestamp>.<raw body>")
```

Compute the HMAC over the timestamp + `.` + the **raw bytes** of the request (re-serializing the JSON changes the hash), compare in **constant time**, and reject deliveries older than **5 minutes** (the timestamp is inside the HMAC, so a captured payload cannot be replayed). The `whsec_…` secret is shown once when you create the endpoint.

| Folder | Runtime | Test |
|---|---|---|
| [`node/`](node/) | Node.js 18+ (`node:crypto`) | `node --test node/` |
| [`python/`](python/) | Python 3.8+ (stdlib) | `python3 -m unittest discover -s python` |
| [`php/`](php/) | PHP 7.4+ (`hash_hmac`) | `php php/verify_test.php` |
| [`cloudflare-workers/`](cloudflare-workers/) | Web Crypto (Workers, Deno, Bun) | `node --test cloudflare-workers/` |

All tests run against [`test-vector.json`](test-vector.json): a fake secret, a timestamp and a body with the expected signature.

Docs: [Verify the signature](https://waiaconnect.com/en/docs/verify-signature) · [Static header vs signature](https://waiaconnect.com/en/docs/authenticate-webhook) · [Español](https://waiaconnect.com/docs/verificar-firma)
