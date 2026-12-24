#!/usr/bin/env python3
"""Join licensed Spanish-verb entries from English/Russian Wiktionary extracts.
Missing coverage stays missing; does not create automatic translations.
"""
import argparse
import json
import lzma
from pathlib import Path

def records(path):
    opener = lzma.open if str(path).endswith(".xz") else open
    with opener(path, "rt", encoding="utf-8") as f:
        for line in f:
            if line.strip():
                yield json.loads(line)

def collect(path, lemma_set, edition, max_senses=8):
    result = {}
    for entry in records(path):
        lemma = str(entry.get("word", "")).strip().casefold()
        if lemma not in lemma_set or entry.get("pos") != "verb" or entry.get("lang_code") not in {"es", "spa"}:
            continue
        seen = {s["text"] for s in result.get(lemma, [])}
        for sense in entry.get("senses", []):
            if {"form-of", "alt-of"} & set(sense.get("tags") or []):
                continue
            for gloss in sense.get("glosses") or []:
                gloss = str(gloss).strip()
                if gloss and gloss not in seen and len(result.get(lemma, [])) < max_senses:
                    result.setdefault(lemma, []).append({"text":gloss,"tags":sense.get("tags", []),"sourceEdition":edition})
                    seen.add(gloss)
    return result

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--lemmas", required=True)
    parser.add_argument("--english", required=True)
    parser.add_argument("--russian", required=True)
    parser.add_argument("--out", required=True)
    args = parser.parse_args()
    lemmas = {s.strip().casefold() for s in Path(args.lemmas).read_text(encoding="utf-8").splitlines() if s.strip()}
    en = collect(args.english, lemmas, "enwiktionary")
    ru = collect(args.russian, lemmas, "ruwiktionary")
    entries = {}
    for lemma in sorted(lemmas):
        entries[lemma] = {}
        for lang, values, edition in (("en",en,"enwiktionary"),("ru",ru,"ruwiktionary")):
            senses = values.get(lemma, [])
            entries[lemma][lang] = {"senses":senses,"source":edition if senses else None}
    result = {"meta":{"source":"Wiktionary via Kaikki/Wiktextract","license":"See source dump revision and Wiktionary license","entryCount":len(lemmas),"coverage":{"en":sum(bool(v["en"]["senses"]) for v in entries.values()),"ru":sum(bool(v["ru"]["senses"]) for v in entries.values())}},"entries":entries}
    Path(args.out).write_text(json.dumps(result,ensure_ascii=False,separators=(",",":")),encoding="utf-8")
    print(json.dumps(result["meta"],ensure_ascii=False,indent=2))

if __name__ == "__main__":
    main()
