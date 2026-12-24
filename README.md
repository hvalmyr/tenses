# Tenses — Spanish irregular verb atlas

A GitHub Pages implementation built independently from the previous private ChatGPT Sites project. The original source bundle was unavailable; the former 10,567-lemma classifications, ancestry audit and normative corrections have not been transferred.

## Run
Open the static site in `docs/` with an HTTP server. For GitHub Pages choose **Settings → Pages → Deploy from a branch → main /docs**. Target URL: https://hvalmyr.github.io/tenses/ .

The app imports the exact npm release `@jirimracek/conjugate-esp@2.3.6` through esm.sh (fallback jsDelivr). It checks the source inventory and a tener self-test before displaying automatically calculated counts. It uses the library's regular-simulation factory adapter; if unavailable it explicitly fails closed and displays a limited learning list, not fabricated matrix counts.

- 23 tense/form views, three address profiles, English/Russian/Spanish UI.
- The default mode excludes regular verbs and spelling-only changes; optional wider coverage includes gaps and spelling/prosody.
- Count and CSV selection share one predicate, with distinct canonical lemmas.
- English/Russian learning glosses are bundled for a subset of frequent verbs. Up to five Wiktionary article senses are loaded for visible cards without bundled glosses or when a card is opened, with revision links, status and source attribution. Missing entries remain missing; neither the dictionary coverage nor the linguistic analysis is a complete audit.
- Derivation metadata is explicitly incomplete. A conjugation model is not a family root.
- A few high-confidence corrections are encoded (abolir, sobrescribir); the previous release audit is not imported. Categories are automated heuristics, not an exhaustive taxonomy verified against RAE.
- No build or Actions workflow is required; the browser needs network access to the library CDN and to Wiktionary for dictionary requests.

## Source and licenses
Conjugation engine: https://github.com/jirimracek/conjugate-esp — MIT; pinned release 2.3.6. Dictionary requests: English and Russian Wiktionary via MediaWiki Action API, CC BY-SA with article/revision links. Learning glosses are short original editorial translations. RAE conjugation reference: https://www.rae.es/dpd/ayuda/modelos-de-conjugacion-verbal .

The previous complete source-model atlas remains at https://verbo-spanish-atlas-hvm-2026.fragrantbean2048.chatgpt.site/ . This replacement has not been browser-tested in the assistant environment and does not claim matching the old audited counts.