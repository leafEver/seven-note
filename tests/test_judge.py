import unittest

from judge import judge, load_game_data


class JudgeTests(unittest.TestCase):
    def setUp(self):
        self.data = load_game_data()

    def test_perfect_solution(self):
        result = judge(
            {
                "culprit": "zhou",
                "motive": "credit",
                "evidence": ["private-chat", "upload-log", "voice-memo"],
            },
            self.data,
        )
        self.assertEqual(result["score"], 100)
        self.assertTrue(result["passed"])

    def test_wrong_alibi_is_scored(self):
        result = judge(
            {
                "culprit": "lin",
                "motive": "credit",
                "evidence": ["private-chat", "upload-log", "voice-memo"],
            },
            self.data,
        )
        self.assertEqual(result["score"], 65)
        self.assertFalse(result["culprit"]["correct"])

    def test_distractor_evidence_lowers_precision(self):
        result = judge(
            {
                "culprit": "zhou",
                "motive": "credit",
                "evidence": ["private-chat", "upload-log", "live-video"],
            },
            self.data,
        )
        self.assertLess(result["score"], 100)
        self.assertIn("voice-memo", result["evidence"]["missing_ids"])
        self.assertIn("live-video", result["evidence"]["extra_ids"])


if __name__ == "__main__":
    unittest.main()
