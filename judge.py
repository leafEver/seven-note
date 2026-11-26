"""Deterministic scoring for the Seven Note mystery."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parent


def load_game_data() -> dict[str, Any]:
    return json.loads((ROOT / "game_data.json").read_text(encoding="utf-8"))


def judge(answer: dict[str, Any], data: dict[str, Any] | None = None) -> dict[str, Any]:
    data = data or load_game_data()
    culprit = str(answer.get("culprit", ""))
    motive = str(answer.get("motive", ""))
    evidence = {
        str(item)
        for item in answer.get("evidence", [])
        if isinstance(item, str)
    }
    required = set(data["evidence"]["required"])
    hits = evidence & required
    missing = required - evidence
    extras = evidence - required

    culprit_ok = culprit == data["culprit"]["correct"]
    motive_ok = motive == data["motive"]["correct"]
    culprit_points = 35 if culprit_ok else 0
    motive_points = 25 if motive_ok else 0
    precision = max(0.0, (len(hits) - 0.5 * len(extras)) / len(required))
    evidence_points = round(40 * min(1.0, precision))
    total = culprit_points + motive_points + evidence_points

    if total == 100:
        grade = "S · 真相还原者"
    elif total >= 75:
        grade = "A · 证据链基本闭合"
    elif total >= 50:
        grade = "B · 接近真相"
    else:
        grade = "C · 仍需调查"

    suspects = {item["id"]: item["name"] for item in data["suspects"]}
    clue_titles = {item["id"]: item["title"] for item in data["clues"]}
    motive_labels = {
        item["id"]: item["label"]
        for item in data["motive"]["options"]
    }

    return {
        "score": total,
        "grade": grade,
        "passed": total == 100,
        "culprit": {
            "correct": culprit_ok,
            "answer": culprit,
            "expected": data["culprit"]["correct"],
            "name": suspects.get(data["culprit"]["correct"], data["culprit"]["correct"]),
            "points": culprit_points,
            "max_points": 35,
        },
        "motive": {
            "correct": motive_ok,
            "answer": motive,
            "expected": data["motive"]["correct"],
            "label": motive_labels[data["motive"]["correct"]],
            "points": motive_points,
            "max_points": 25,
        },
        "evidence": {
            "correct_ids": sorted(hits),
            "missing_ids": sorted(missing),
            "extra_ids": sorted(extras),
            "missing_titles": [clue_titles[item] for item in sorted(missing)],
            "extra_titles": [clue_titles[item] for item in sorted(extras)],
            "points": evidence_points,
            "max_points": 40,
        },
        "truth": data["truth"],
        "source_ids": sorted(required),
    }
