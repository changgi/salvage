#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""index.html 의 한국어 문자열과 영어판을 짝지어 data/i18n-pairs.json 과 i18n.js 를 만든다.

번역은 data/_nodes.json 의 순서와 같은 TR 목록으로 준다(원문을 다시 타이핑하지 않기 위해).

사용법: python3 _mk_i18n.py          (누락 보고)
        python3 _mk_i18n.py --write  (파일 두 개를 쓴다)
"""
from __future__ import annotations

import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent
RUNTIME = pathlib.Path("/workspace/_bjgroup/memorymark/i18n.js")

TITLE_EN = "Salvage — wet records, 48 hours"
META_EN = {
    "og:locale": "en_US",
    "og:title": "Wet records, 48 hours",
    "og:description": "Wet paper must reach frozen storage within 48 hours; tapes and CDs must not be frozen. Those two lines are what this tool checks in a register. Never sent.",
    "twitter:title": "Salvage — wet records, 48 hours",
    "twitter:description": "The 48-hour freeze window, treatment by material, when mould appeared. Eight signals on a wet-records salvage register.",
    "og:image:alt": "Salvage screen — eight signals on a wet-records salvage register",
}

TR = [
    "Salvage — wet records, 48 hours",
    "Skip to the register",
    "Salvage home",
    "Wet-records salvage",
    "Main sections",
    "Register",
    "Verdict",
    "By incident",
    "To do",
    "Report",
    "Rules",
    "Wet records,",
    "48 hours",
    "Wet paper has to be packed and moved to frozen storage within 48 hours. After that mould grows and the leaves block together, and past 72 hours the cost of recovery climbs sharply. The material matters too — paper, photographs, film, leather, textile and parchment are frozen, while tapes, disks and CDs delaminate in a freezer and must be air-dried within 48 hours instead of left wet. This tool sets a salvage register against eight signals and points, row by row, to what does not line up — discovery and report, material, packing and freezing times, mould, photographs and safety measures. Run it right after a disaster, or before reporting how the response went. The register is neither stored nor sent.",
    "Try the sample",
    "Check my own register",
    "How it judges",
    "sample incidents",
    "signals",
    "register fields",
    "sent",
    "Sample wet-records salvage verdict summary",
    "Sample · 12 fictional incidents",
    "12 rows · 17 fields",
    "15 findings",
    "Verdict mix — 3 sound · 2 freeze or dry · 2 48-hour window · 5 incident, report, mould or review",
    "Sound",
    "Freeze & dry",
    "Incident, report, mould, review",
    "Incident",
    "Where it fails",
    "Annex photo cabinet, glass plates",
    "Late report",
    "Reported 12 hours after discovery",
    "Media room cassettes",
    "Must not freeze",
    "Sent to freezing",
    "Drawing room blueprints",
    "No 48-hour record",
    "Packing and freezing blank",
    "Past 48 hours",
    "Missing or wrong freeze",
    "Mould",
    "01 — Register",
    "One line per incident is enough",
    "A header line, then one line per damaged item. Commas and tabs both work, and a table copied from Excel pastes straight in. Write the material as paper, photographs, film, magnetic, optical, leather, textile, parchment or blueprint; the bracket note is optional and “paper (files)” is understood. Times in 2026-12-08 21:40 form are safest, and a date alone counts as 00:00. The earlier of the packing and freezing times is taken as the end of the 48 hours. In the mould field write the time it appeared or “found”, and in the safety field write power off, gloves, isolation or protection. The register is read inside the browser only.",
    "Wet-records salvage register",
    "Choose a register file",
    "Sample — times and materials that do not match",
    "Sample — a register done in time",
    "Judge",
    "Clear",
    "Header example — incident no, place, found at, reported at, material, qty, condition, packed at, frozen at, drying method, mould, photo record, safety, handler, reviewer, review date, note. Similar column names are recognised; missing ones are skipped.",
    "02 — Verdict",
    "Did this register hold the 48 hours?",
    "Each of the eight signals looks at a different place. Incident and place: can this damage be fixed by number, place and found time? Report and first action: was anyone told within two hours of discovery? Material: is it written so freezing or air drying can be chosen? The 48-hour window: did packing or freezing come within 48 hours? Freeze and dry: is the treatment right for the material? Mould: did it appear before freezing, and were isolation and protection noted? Record and safety: are there scene photographs and a safety measure? Review: are the handler, reviewer and review date kept? Each signal loses points in proportion to the rows it catches.",
    "Register score",
    "High",
    "Medium",
    "Low",
    "Eight signals",
    "What was found",
    "Severity filter",
    "All",
    "03 — By incident",
    "Which incident to look at first",
    "One bar is one damaged item, and its length is how much incident, report, material, 48-hour window, freezing, mould, record and review that row carries. A low row is an incident whose salvage cannot yet be confirmed. Starting with the ones past 48 hours and the ones with mould splits the list into incidents whose recovery cost changes and incidents where only the papers change.",
    "Row completeness",
    "90 and above",
    "75–90",
    "Below 75",
    "Incident, 48 hours, freeze, mould",
    "Issue filter",
    "Incident & report",
    "Record & review",
    "To pack or freeze",
    "04 — To do",
    "Three things to change now",
    "Start with the signal that lost the most. For an incident with no found time or past 48 hours, copy the found, packed and frozen times again from the original log and count what was left from there. For a freezable material with no freezing time, record when it reached frozen storage; for a magnetic or optical medium that was frozen, take it out now and switch to air drying. If mould appeared before freezing, isolate it, wear protection and re-set the recovery priority. After fixing, run the same register again and note how the score and the finding count moved.",
    "Check list",
    "05 — Report",
    "Put the conditions beside the numbers",
    "How many out of how many, and against which deadline and material rules. The report does not judge whether a record can be recovered or hold anyone responsible; it lists what to look at again before a disaster investigation or a conservation request.",
    "Copy text",
    "Save Markdown",
    "Save TXT",
    "Save JSON",
    "Save CSV",
    "Print · PDF",
    "06 — Rules",
    "What is counted, and what is not",
    "48 hours is the first deadline",
    "The national archives disaster response manual and wet-records salvage guidance require water-damaged paper records to be packed and moved to frozen storage within 48 hours of discovery. After 48 hours mould grows and the leaves block together; past 72 hours the cost of recovery climbs sharply. This tool measures from the found time to the earlier of the packed and frozen times, and points to rows past 48 hours as well as rows with no record at all.",
    "The material decides the treatment",
    "Paper, photographs, film, leather, textile and parchment are frozen as a rule. Magnetic media (tape, cassette, disk) and optical media (CD, DVD) delaminate and lose their coating in a freezer, so they must not be left wet — air-dry them within 48 hours. Photographs, especially glass plates and negatives, are separated and padded before freezing. This tool reads the material and splits a missing freeze from freezing a medium that must not be frozen.",
    "Mould shows itself in the times",
    "Mould appears after 48–72 hours above 70% humidity. Mouldy records are kept out of the room with the rest, isolated, and handled with masks and gloves. This tool marks “mould before freezing” when the mould time precedes packing or freezing, and “isolation missing” when mould is recorded without isolation or protection. It also checks the report against a two-hour limit.",
    "A low score means “this register cannot show that the salvage was done in time”. It is not a judgment on whether a record can be recovered or on anyone's responsibility, and does not replace a disaster investigation or an audit. Where an institution's manual or a conservator sets another deadline or method, that prevails. This page is not an audit or a staff appraisal.",
    "A static page that compares the discovery, report, material, packing, freezing, drying and mould of water-damaged records against eight signals and points, row by row, to incidents past 48 hours and treatments that do not suit the material. The register is neither stored nor sent anywhere.",
    "Footer links",
    "GitHub repository",
    "Guide",
    "MIT licence",
    "Made by",
    "© 2026 Song Chang-gi · MIT License · no personal data",
    "Version",
    "· zero external CDN · static page",
]


def main() -> int:
    nodes = json.loads((ROOT / "data" / "_nodes.json").read_text(encoding="utf-8"))
    if len(nodes) != len(TR):
        print(f"노드 {len(nodes)}개 · 번역 {len(TR)}개 — 개수가 다릅니다")
        for i, (a, b) in enumerate(zip(nodes, TR)):
            if a[:30] != b[:30]:
                print(f"  {i + 1}: {a[:40]}  ||  {b[:40]}")
                break
        return 1
    pairs = dict(zip(nodes, TR))
    if "--write" not in sys.argv:
        print(f"OK — {len(pairs)} 키")
        return 0

    (ROOT / "data/i18n-pairs.json").write_text(
        json.dumps({"title": TITLE_EN, "meta": META_EN, "dict": pairs}, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    body = json.dumps(pairs, ensure_ascii=False, indent=0)
    runtime_src = RUNTIME.read_text(encoding="utf-8")
    tail = runtime_src.split('  var SITE_CSS = "";', 1)[1]
    head = """/*!
 * i18n.js — KO/EN bilingual overlay, zero network requests. (i18n.template v2.1 런타임)
 *
 * Dictionary keys are Korean strings exactly as rendered; values are the English edition.
 * Language resolution: ?lang=ko|en → localStorage i18n-lang → timezone/language.
 */
(function () {
  'use strict';

  var DICT = """ + body + """;
  var RULES = [];
  var TITLE_EN = """ + json.dumps(TITLE_EN, ensure_ascii=False) + """;
  var META_EN = """ + json.dumps(META_EN, ensure_ascii=False) + """;
  var SITE_CSS = "";""" + tail
    (ROOT / "i18n.js").write_text(head, encoding="utf-8")
    print(f"wrote i18n.js ({len(pairs)} keys) and data/i18n-pairs.json")
    return 0


if __name__ == "__main__":
    sys.exit(main())
