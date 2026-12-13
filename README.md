# LinguaFast — official product website

**Canonical public site:** https://madbit1.github.io/linguafast/  
**Source:** this public repository, `madbit1/linguafast`, branch `main`. The Android application source and signing keys are maintained separately and privately.

**Latest independently confirmed published Android APK at this update:** v1.42.0 / build 42, release [android-v42](https://github.com/madbit1/linguafast-updates/releases/tag/android-v42), APK SHA-256 `d3b1cd182cf7a1cbcb48026414f9e42253edb04cec812462d9d4284a4a2db05c`. GitHub `releases/latest` reports a non-draft, non-prerelease signed APK asset and matching digest, published on 26 November 2026. The complete APK bytes have not been independently compared against the current private source, and on-device installation/use remain to be confirmed.

## Pages and maintenance

- `index.html`: feature overview, clearly labelled historical v36 illustration, current v42 functionality, three-step Quick Setup guide and live GitHub release card
- `support.html`: user help for the Quick Setup, Android system-language labels, microphone placement, AI keys, dictation, updates and saved local data
- `privacy.html`: privacy notice aligned with v42 published flows and the locally handled new setup (no extra AI calls simply to choose a language)
- `site.js`: read-only latest signed APK lookup with independently confirmed v42 fallback, v37–v42 descriptions and conditional setup availability; no analytics or keys
- `images/linguafast-v36-translate.svg`: privacy-safe v36 main-screen illustration; all text is example data
- `style.css`, `favicon.svg`, `robots.txt`, `sitemap.xml`: styling and metadata

The public repository `madbit1/linguafast-updates` contains a **legacy duplicate website** in its `docs/` directory. Keep it synchronized or direct readers to this canonical site; do not publish contradictory release/privacy notices. The update repository is binary-only for releases; never upload private Android app source, secrets, signing material or personal data.

## Accuracy and safety

Website phone and chat examples are **illustrations, not screenshots** or proof of translation correctness. The secure in-app updater was confirmed on the user's Samsung through v36; v42 GitHub publication and APK digest have been independently confirmed, but successful v42 phone installation has not been established here. The user still approves Android installation. Play Protect and Samsung Auto Blocker must not be bypassed. GitHub releases are not Google Play approval.

Outstanding before Play distribution: genuine device screenshots, verified private developer and privacy contact, legal review, platform policy and data-safety review, and an approved Play build/AAB. Pricing for optional AI depends on the user's selected provider; speech accuracy depends on installed Android speech services.

## Current in-progress app follow-up

The published v42 release describes a guided first-run Quick Setup, keeping existing settings and encrypted AI keys, plus a shorter Guest C Auto-detect dropdown label. Source tests cover layout, stored-data retention and the 12 supported UI locales. GitHub confirms the signed v42 APK asset and checksum; live Samsung visual and microphone testing remain to be confirmed. This public repository contains only product information and public site files; the Android source and signing material remain private.

## Automatic release updates and branding — 13 December 2026

The live release card and expandable release notes read the stable public GitHub release feed on page load. `release.json` is the checked public fallback when GitHub's API is unavailable. Future versions display their own published notes, rather than a fixed v42 summary. General feature/help/privacy text and demonstrations still need editorial review when behaviour changes; release notes do not manufacture screenshots.

The private Termux publisher calls `android/tools/sync_public_website.py` after a signed release has been published and its downloaded bytes verified. It validates the public APK digest, refreshes this site's version fallback/release metadata and mirrors the allowlisted public website files into `linguafast-updates/docs/`. A synchronization failure is reported separately from an already-published APK and can be retried without rebuilding. No paid Actions runner is needed. Both public repositories need write access in the owner's existing Termux session.

New app/developer icons are in `images/brand/`. These are refreshed website assets; the matching Android icon requires the future v43 signed app update. Website publication does not install an app update. Both 512×512 PNGs have opaque backgrounds and are below 1 MB. Original artwork was generated for this project; no trademark clearance or global uniqueness is claimed.

Validation: `node tests/release-card.cjs`.
