import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from explain import explain_meta_error, load, normalize_code, retry_decision  # noqa: E402


class ExplainTest(unittest.TestCase):
    def test_dataset(self):
        data = load()
        self.assertEqual(data["count"], len(data["codes"]))
        self.assertEqual(data["license"], "CC BY 4.0")

    def test_131047(self):
        en = explain_meta_error(131047)
        self.assertEqual(en["code"], "131047")
        self.assertFalse(en["retryable"])
        self.assertNotEqual(explain_meta_error("131047", "pt")["title"], en["title"])

    def test_unknown(self):
        self.assertIsNone(explain_meta_error(99999999))
        self.assertEqual(explain_meta_error(131047, "xx")["title"], explain_meta_error(131047)["title"])
        self.assertEqual(retry_decision(99999999), (False, None))

    def test_origen(self):
        self.assertEqual(explain_meta_error(3441067)["origen"], "observado")
        self.assertEqual(explain_meta_error(131047)["origen"], "oficial")

    def test_helpers(self):
        self.assertEqual(normalize_code("(#131047) Re-engagement message"), "131047")
        self.assertTrue(retry_decision(130429)[0])


if __name__ == "__main__":
    unittest.main()
