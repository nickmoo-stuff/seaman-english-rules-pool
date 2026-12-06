# v1.0.2/build1598 Christmas Multiplayer browser candidate

Branch `development-v1.0.2-christmas`, pinned development source `06c620206cbe84356bd6cf97758341f85e05afdc`. The new immutable browser release is `releases/v1.0.2-b1598/`. All previous releases and the historical Android-import `www` are unchanged. The root launcher/worker select the new release with 96 verified offline entries, SHA-256 checksums and a distinct cache fingerprint. Installed PWA identity, origin, save keys and previous complete-cache recovery are preserved. Android-native purchase authority remains unavailable in the browser.

## Implemented

Local Multiplayer now offers existing head-to-head, 4/8-player knockouts, and 4–8-player mini leagues. Registration validates names and the six actual Chapter1/Cyclops AI choices, requiring two initial humans. These local AI choices grant no Story or supporter rights. AI-controlled roster names are pale pink with explicit AI labels and original portraits; humans remain white. Replacements retain the human's identity and statistics.

Draw/schedule, once-only coin tosses, results, standings and champion are saved in a separate validated versioned competition record. League BD counts losing assigned colours (never white/black); unknown colours use the documented seven-ball fallback. W/BD/head-to-head rank the league; unresolved qualifying/seeding ties play additional round robins. Regular-season statistics stay frozen in tiebreakers/playoffs. Semi-finals seed1v4/2v3.

Human-involved frames use the existing physics/EPA engine and actual character profiles. AI-only fixtures use the disclosed relative-ability model from those profiles and modelled margins1–7, saving results before announcing them; they are not physical frame simulations. An unfinished frame restarts with the saved breaker on resume; previous completed fixtures remain intact. One active competition and the most recent completed results are retained, with explicit abandon/new-competition confirmation and save export/import support. Champion celebration uses existing audio/settings and reduced-motion-aware CSS.

## Executed checks

**25 PASS / 0 FAIL** browser check groups:

-7 PWA fresh/offline/upgrade/integrity-failure/retry groups, preserving v1.0.1 progress and settings without data clearing.
-5 exact source projection, old-release byte preservation, installed identity, JavaScript syntax and integrity-inventory groups.
-7 Chromium iPhone/iPad UA/touch/viewport/media/standalone profiles; not actual iOS Safari.
-3 responsive competition fixture-driven end-to-end knockout groups: portrait, landscape and desktop; saved draw/toss/reload, names, champion and career isolation.
-3 actual engine integration groups: real Cyclops physical shot, compact real-physics legal black win/actual colour BD, confirmed concession/exactly-once result.

Logs and result JSON are in `qa/v1.0.2/`. The full development regression/deployment separately reports63 PASS /0 FAIL /1 policy-blocked file-origin NOT TESTED. No physical Android/iOS/Windows deployment, signed AAB, real purchases, Play code availability or live publication is claimed. A previously timing-sensitive double-tap/media profile was rerun without concurrent load; gesture implementation was not weakened.

## Owner manual QA before approval (M8)

1. **M1:** Submenu/back/head-to-head; all counts and invalid registrations; human white vs pale-pink AI labels and contrast on phone/projector.
2. **M2/M3:** Complete knockouts and a league. Inspect scheduled order, BD after legal/illegal-black/forfeit results, top-four seeds, exceptional ties, champion and frozen playoff statistics.
3. **M4/M5:** Human/AI and AI-only fixtures; replace/reclaim a human and check inherited stats; saved coin toss, concession confirmation, celebration, muted audio/reduced motion.
4. **M6:** Leave to Story/head-to-head and resume; reload mid-frame (same breaker); abandon confirmation, last champion retention and save export/import. Check Story/supporter progress remains independent.
5. **M7:** On real Safari/Android and desktop, verify aiming, spin, power, shot protections, rotation, opponent panel and Game menu log. Only after separate deployment approval, test the installed PWA upgrade/offline restart without clearing data.

Rebuild with `python tools/prepare-christmas-browser.py`, requiring the pinned sibling development checkout. Static check: `python tests/christmas-assets.py`. Deployment simulator: `python tests/christmas-pwa-server.py`, then `node tests/christmas-pwa.cjs`. Other browser suites support `TEST_URL` and should run on a separate static server while fault injection is active.

No merge, publication, transaction, billing activation or Android deployment was performed. Recommended release notes: “Christmas local multiplayer: knockout tournaments and mini leagues, familiar pirate AI, temporary replacements, saved competitions, golden coin tosses and champion celebrations. Every ball counts!”
