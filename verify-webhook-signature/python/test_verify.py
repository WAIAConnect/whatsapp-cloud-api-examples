import json
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from verify import verify_signature  # noqa: E402

with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "test-vector.json")) as f:
    V = json.load(f)

BODY = V["rawBody"].encode()
NOW = int(V["timestamp"]) + 10


class VerifySignatureTest(unittest.TestCase):
    def test_known_vector(self):
        self.assertTrue(verify_signature(V["secret"], V["timestamp"], BODY, V["expectedSignature"], NOW))

    def test_tampered_body(self):
        self.assertFalse(verify_signature(V["secret"], V["timestamp"], BODY.replace(b"hello", b"hellO"), V["expectedSignature"], NOW))

    def test_wrong_secret(self):
        self.assertFalse(verify_signature("whsec_wrong", V["timestamp"], BODY, V["expectedSignature"], NOW))

    def test_replay_older_than_5_minutes(self):
        self.assertFalse(verify_signature(V["secret"], V["timestamp"], BODY, V["expectedSignature"], int(V["timestamp"]) + 301))

    def test_missing_signature(self):
        self.assertFalse(verify_signature(V["secret"], V["timestamp"], BODY, "", NOW))


if __name__ == "__main__":
    unittest.main()
