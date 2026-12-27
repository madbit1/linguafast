# LinguaFast — official product website

**Canonical public site:** https://madbit1.github.io/linguafast/  
**Source:** this public repository, `madbit1/linguafast`, branch `main`. The Android application source and signing keys are maintained separately and privately.

[Latest stable Android release](https://github.com/madbit1/linguafast-updates/releases/latest) · [Setup and support](https://madbit1.github.io/linguafast/support.html) · [Stylish Future Designs](https://madbit1.github.io/)

**[Build 53 (v1.53.0)](https://github.com/madbit1/linguafast-updates/releases/tag/android-v53) · 20 December 2026**

The translation screen can show one small Google banner or one sponsored travel offer at a time. Open **Settings → Ad privacy** to review available Google ad choices. Travel offers open in your browser. Stylish Future Designs may earn a commission on bookings.

**Build 52 (v1.52.0)** adjusts the Translate editor when the Android keyboard opens or changes height. The [user guide](https://madbit1.github.io/linguafast/support.html#keyboard) also covers voice input, draft recovery and language direction.

[Build 52 release](https://github.com/madbit1/linguafast-updates/releases/tag/android-v52) · APK SHA-256 `5a721592e771160194567502e1eca71a59800b35403ada76db795c2453e11dfe`. For other builds, use the checksum on the matching release page.

## Catalogue maintenance

The Stylish Future Designs catalogue lives in `madbit1/madbit1.github.io`. The old `apps/` pages are redirects. Keep one entry per product. Group related repositories, builds and modules under that entry. Link LinguaFast to the existing product page at the site root. Preserve the privacy, support and release URLs used by installed apps. Only link verified public distributions. Keep the catalogue in the main Pages repository.

## Pages and maintenance

- `index.html`: feature overview, clearly labelled historical v36 illustration, translation features, three-step Quick Setup guide and live GitHub release card
- `support.html`: user help for the Quick Setup, Android system-language labels, microphone placement, AI keys, dictation, updates and saved local data
- `privacy.html`: privacy notice aligned with published flows and the locally handled new setup (no extra AI calls simply to choose a language)
- `site.js`: read-only latest signed APK lookup with a bundled release fallback, v37–v42 descriptions and conditional setup availability; no analytics or keys
- `images/linguafast-v36-translate.svg`: privacy-safe v36 main-screen illustration; all text is example data
- `style.css`, `favicon.svg`, `robots.txt`, `sitemap.xml`: styling and metadata

The public repository `madbit1/linguafast-updates` contains a **legacy duplicate website** in its `docs/` directory. Keep it synchronized or direct readers to this canonical site; do not publish contradictory release/privacy notices. The update repository is binary-only for releases; never upload private Android app source, secrets, signing material or personal data.

## Accuracy and safety

Website phone and chat examples are **illustrations, not screenshots** or proof of translation correctness. The user approves Android installation. Play Protect and Samsung Auto Blocker must not be bypassed. GitHub releases are not Google Play approval.

Outstanding before Play distribution: genuine device screenshots, verified private developer and privacy contact, legal review, platform policy and data-safety review, and an approved Play build/AAB. Pricing for optional AI depends on the user's selected provider; speech accuracy depends on installed Android speech services.

## Automatic release updates and branding — 13 December 2026

The live release card and expandable release notes read the stable public GitHub release feed on page load. `release.json` is the checked public fallback when GitHub's API is unavailable. Future versions display their own published notes, rather than a fixed v42 summary. General feature/help/privacy text and demonstrations still need editorial review when behaviour changes; release notes do not manufacture screenshots.

The private Termux publisher calls `android/tools/sync_public_website.py` after a signed release has been published and its downloaded bytes verified. It validates the public APK digest, refreshes this site's version fallback/release metadata and mirrors the allowlisted public website files into `linguafast-updates/docs/`. A synchronization failure is reported separately from an already-published APK and can be retried without rebuilding. No paid Actions runner is needed. Both public repositories need write access in the owner's existing Termux session.

New app/developer icons are in `images/brand/`. These are refreshed website assets; Android package artwork is maintained separately. Website publication does not install an app update. Both 512×512 PNGs have opaque backgrounds and are below 1 MB. Original artwork was generated for this project; no trademark clearance or global uniqueness is claimed.

Validation: `node tests/release-card.cjs`.
