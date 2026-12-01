import unittest

from judge import load_game_data


class ContentTests(unittest.TestCase):
    def setUp(self):
        self.data = load_game_data()

    def test_required_evidence_exists(self):
        clue_ids = {clue["id"] for clue in self.data["clues"]}
        self.assertTrue(set(self.data["evidence"]["required"]).issubset(clue_ids))

    def test_each_deduction_has_one_valid_answer(self):
        for deduction in self.data["deductions"]:
            option_ids = [option["id"] for option in deduction["options"]]
            self.assertEqual(len(option_ids), len(set(option_ids)))
            self.assertIn(deduction["correct"], option_ids)
            self.assertTrue(deduction["hint"])
            self.assertTrue(deduction["explain"])

    def test_suspect_codes_are_unique(self):
        codes = [person["code"] for person in self.data["suspects"]]
        self.assertEqual(len(codes), len(set(codes)))


if __name__ == "__main__":
    unittest.main()
