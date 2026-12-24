# Tenses — Spanish Verb Atlas

This repository holds the localization and bilingual-definition integration work for the Spanish Verb Atlas.

**Status: integration incomplete.** The original full atlas (10,567 canonical lemmas, 23 form rows) currently runs at https://verbo-spanish-atlas-hvm-2026.fragrantbean2048.chatgpt.site/ . Its production source and classified dataset are **not included in this repository yet**. This repository must not be presented as a replacement for the complete atlas.

## What is here
- `src/i18n.js`: Spanish, English, and Russian UI translations and all 23 tense/form labels.
- `scripts/import_kaikki.py`: a licensed, source-traceable importer of English and Russian dictionary senses from Kaikki/Wiktionary Spanish-verb exports.
- `docs/index.html`: project status and a link to the current complete atlas (not the finished multilingual app).

## Integration
1. Retrieve the original atlas's source repository or deployable build and its versioned inventory.
2. Export its exact 10,567 canonical lemma keys into UTF-8 `lemmas.txt`, one per line.
3. Download Spanish-entry JSONL or JSONL.xz exports from English and Russian Wiktionary via https://kaikki.org/ . Record dump versions, checksums and licensing.
4. Run `python3 scripts/import_kaikki.py --lemmas lemmas.txt --english en-es.jsonl.xz --russian ru-es.jsonl.xz --out definitions.json`.
5. Merge definitions by canonical lemma, preserve individual senses and citations, and show missing coverage explicitly. Dictionary glosses may be translations or definitions; do not silently conflate them.
6. Replace existing UI labels with `t(key, locale)` and `tenseLabel(id, locale)` (mapping original tense IDs as needed). Add language selector `es/en/ru` and two source-backed definition panels for EN/RU.
7. Re-run the exact count/list and export invariants. Definitions must not affect conjugation totals.
8. Build the app with base path `/tenses/` and publish its static output to `docs/` on `main`.

## GitHub Pages
Once the full app is present, in **Settings → Pages**, choose **Deploy from a branch**, `main`, `/docs`. URL: https://hvalmyr.github.io/tenses/ . Creating files through the GitHub connector cannot set the repository Pages settings automatically.

## Data licensing
Wiktionary text is licensed under applicable Wiktionary terms, typically CC BY-SA. Keep attribution, edition links, dump versions, and license details for reused definitions. Conjugation data and translation data must have separate provenance.

## Limits
No complete bilingual definition table is currently bundled. The importer produces accurate **coverage reports**, and missing entries remain missing rather than fabricated.