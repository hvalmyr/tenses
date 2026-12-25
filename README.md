# Verbo — Spanish Verb Atlas

This repository publishes the recovered Verbo atlas on GitHub Pages. The complete original project is preserved as `verbo-original.zip`, with its per-file manifest and build instructions in `verbo-original-manifest.json`. GitHub Pages serves `docs/`, which matches the original deployed static bundle byte-for-byte.

## Live site

https://hvalmyr.github.io/tenses/

Configure repository Pages to deploy from branch `main`, folder `/docs`. The site's project path is `/tenses/`, and all asset URLs are relative.

## Original deployed version

The archive was recovered from the successful Verbo — Spanish Verb Atlas deployment, version 2, source commit `565b1b1959d39f642b02f72f14ec50f52a8c463c`.

The dataset includes 10,567 canonical lemmas from 14,456 source entries, 97 conjugation models, 23 grammatical views, three address profiles, 38 irregularity and restriction categories, and 11 normative corrections. The source archive includes derivation metadata, tests and audit reports, source files, styles, data, licenses, and the pinned dependency files.

## Rebuild and update the Pages files

Unpack the original project and follow its README:

```sh
unzip verbo-original.zip
cd verbo-original
npm ci --ignore-scripts --omit=dev --no-audit --no-fund --prefix data/sources/conjugate-esp/package
node scripts/build-data.cjs
node verify.mjs
node scripts/verify-classifier.cjs
node scripts/verify-full.cjs
```

From the repository root, copy the rebuilt static output to the Pages directory:

```sh
rm -rf docs
mkdir docs
cp -a verbo-original/dist/. docs/
```

The recovered source project has no root `package.json`. Its pinned dependency manifest and lockfile are inside the archive.

Files outside `docs/` are retained from the existing repository. GitHub Pages serves only the exact recovered bundle in `docs/`.
