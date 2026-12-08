# v1.0.2 (Build 1604) — final Christmas coin polish

[Changes, real rendered-motion/PCM checks, update recovery and QA](docs/BUILD1604-REVIEW.md). New immutable `releases/v1.0.2-b1604/`; previous releases, saves and PWA identity retained. Android QA is a separate guarded package. No merge/deployment.

# v1.0.2 (Build 1603) — The Iron Maw

[Assignments, recording integrity, automated evidence and QA](docs/BUILD1603-REVIEW.md). New immutable `releases/v1.0.2-b1603/`, preserving previous releases, save origin and PWA identity. Android QA is a separate package. No merge/deployment.

# v1.0.2 (Build 1602) — competition mute and Lucy soundtrack

[Report, traced audio finding, automated evidence and QA](docs/BUILD1602-REVIEW.md). New immutable `releases/v1.0.2-b1602/`, preserving production main, older releases, save origin and PWA identity. Android QA is a separate package. No merge/deployment.

# v1.0.2 (Build 1601) — Christmas Multiplayer follow-up

[Investigation, changes, automated evidence and manual QA](docs/BUILD1601-REVIEW.md). New immutable release `releases/v1.0.2-b1601/`, preserving production main, earlier releases, saves and PWA identity. Android QA is a separate package. No merge/deployment.

# v1.0.2 (Build 1600) — Christmas Multiplayer candidate

[Five fixes, tests, release notes and owner QA](docs/BUILD1600-REVIEW.md). Immutable `releases/v1.0.2-b1600/`, preserving origin, PWA identity and previous releases. The historical root `www` is not the Android candidate; use the separate Android QA ZIP. No merge/deployment.

# v1.0.2/build1599 — QA Round1 browser candidate

[Corrections, screenshots and manual QA](docs/QA1599-REVIEW.md). Incorporates production main626acb5 and preserves build1598. No merge/deployment.

# v1.0.2/build1598 — Christmas Multiplayer browser candidate

Branch `development-v1.0.2-christmas`; new immutable release `releases/v1.0.2-b1598/`. Previous releases, installed PWA identity and save origin remain preserved. [Review and manual QA](docs/CHRISTMAS-v1.0.2-REVIEW.md). No merge/deployment.

# Browser deployment candidate: v1.0.1 / build 1597

This review branch selects `releases/v1.0.1-b1597-qa2/`, with a verified root worker. See [deployment correction, tests and review checklist](docs/MAINTENANCE-v1.0.1-REVIEW.md). The copied Android `www` remains unchanged; do not deploy it directly over this launcher. Rebuild browser inventories with `python tools/prepare-maintenance-browser.py` after any relevant change.

---

# seamen-pool-development
Seamen English Rules Pool — development and QA

Current **K6G corrected pre-release: v1.0.0/build 1595** (Play code availability unverified), branch `stage6-k6g-player-name-persistence`.
See [root cause, focused tests and minimal installation/QA](docs/K6G/REPORT.md).
Story names save in the existing career record; main-menu Settings reuses the naming interface. Gameplay and native billing are unchanged. No new native patch or K6F promotion is needed; retain the existing approved local native policy.

See [approved whole-game baseline regression](docs/K5A/REPORT.md),
[K4B Spinball Wizard QA](docs/K4/K4B-QA.md),
[K4A.4 presentation and artwork QA](docs/K4/K4A4-QA.md),
[catalogue-wide developer unlock](docs/K4/UNLOCK-ALL-QA.md),
[approved artwork refresh](docs/K4/K4A.2-ARTWORK-QA.md),
[K4A.2 desktop QA corrections](docs/K4/K4A.2-QA.md),
[K4 implementation and remaining limitations](docs/K4/RELEASE-READINESS.md),
[Windows/browser QA](docs/K4/WINDOWS-QA.md) and [changelog](docs/K4/CHANGELOG.md).
Native purchases remain disabled; no deployment or Android publication.

Previous approved **K3I.1 Alpha candidate: 0.17.52/build 1582**, purchases disabled.
Use the [single full release ZIP](downloads/SeamenPool-v0.17.52-build1582-Alpha.zip),
not a generic source-branch ZIP. See the [Windows installation guide](release/K3I.1/WINDOWS-INSTALL.md)
and [release-readiness evidence/remaining checks](release/K3I.1/K3I.1-RELEASE-READINESS.md).
Lesson 3 hotfix from approved `2318acc`; the previous Alpha passed Pixel 8 Pro QA.
Play availability of 1582 and the new external Android build remain unconfirmed.

K3G.1 prepares a **disabled** supporter purchase foundation, proposed source
candidate 0.17.50/build 1580. See the [QA/security report](K3G.1-QA.md) and
[separate Capacitor 8.5.2 bridge patch](native-patches/K3G.1/README.md).

The Android wrapper is maintained separately on Windows. The
[K3F.1 billing foundation patch](native-patches/K3F.1/README.md) applies to that
existing Capacitor 8.5.2 project; it does not replace the wrapper or advance the
approved web game's version. See the [verification report](K3F.1-QA.md).

The [consolidated K3G.1 web corrections](K3G.1-restore-QA.md) include ongoing
supporter chapter wording and persistent restore/check feedback, at the same
0.17.50/build 1580 with the existing native bridge unchanged.

The [K3H.1 device billing review integration](native-patches/K3H.1/README.md)
uses on-device Google Play ownership checks with explicit client-side security
limitations. Payments remain disabled. It supplies a small guarded native patch
and three-file web overlay on approved 0.17.50/build 1580; no full web archive
or Android release is regenerated. See [verification evidence](K3H.1-QA.md).
