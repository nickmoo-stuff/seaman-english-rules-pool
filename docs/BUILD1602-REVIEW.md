# Browser v1.0.2 (Build 1602) — QA candidate

**49 PASS / 0 FAIL** browser check groups: 9 exact-source/integrity/frozen-release checks, 7 PWA/offline/update-recovery checks, 9 complete competition/keyboard/layout checks, 2 continuous-session checks, 3 retry/stale-callback checks, 1 native-clock navigation check, 2 native final/recording checks, 8 retirement-priority UI cases, 1 total-exhaustion/persistence check, 1 current/future version-label check and 6 full-screen mute cases (both types × desktop/portrait/short landscape).

Continues published build1601 main `8e64c76` as an ancestor. New immutable release: `releases/v1.0.2-b1602/`. Final development source pin: `1425edc603fc5bb05438123b050c4d8add90b073`. Finalising that report-only source pin was verified to leave all tested browser payload bytes, verification inventories and cache identifiers identical. Prior releases, the historical Android/native trees, PWA identity/origin and save keys remain unchanged.

The original universal mute button node/handler/style is reused across competition screens, with one shared persistent master-audio setting. Finals now invoke Lucy directly. **Unmocked Lucy and Vaper Story traces identify identical recording bytes in the approved game**; this semantic binding change does not invent a different audible composition. Each final's real media response was compared with the baseline Lucy runtime trace by SHA-256. See the finding and owner listening check below.

Fresh play/offline launch and a real shot, build1601→1602 updates without interrupting a frame, corrupt/missing/interrupted updates and successful retry passed without clearing saves. The browser cannot initiate native Play purchases or establish verified Play ownership. Tests use actual keyboard events for all supported competition sizes and mouse/touch input for mute across setup, draw, fixtures, coin, frame, results and champion. Mocked clock/retry checks are separate from unmocked Chromium playback; physical-device listening and background audio are unverified.

Development/deployment separately reports **80 PASS / 0 FAIL / 1 NOT TESTED** suites. The executable skip is managed Chromium direct-file navigation; real Windows wrapper, Android/iOS hardware, signed app builds and Play transactions/code availability remain unverified.

The complete Android QA ZIP is separate. Do not copy this browser archive into the Android wrapper. Serve the browser root over HTTP localhost for archive QA so the verified root launcher/worker can run. No merge, deployment, native activation or Google Play action has occurred.

[Authoritative development report and screenshots](https://github.com/nickmoo-stuff/seamen-pool-development/blob/development-v1.0.2-christmas/docs/v1.0.2-build1602/QA.md). Evidence: `qa/v1.0.2-build1602/`.

---

# v1.0.2 (Build 1602) — competition mute and Lucy soundtrack

Baseline: build 1601, development `40a3f98`. Browser candidate incorporates published main `8e64c76`. Existing Christmas branches are continued; no production merge, deployment, Android build or Google Play action.

## Changes

1. Competition screens reuse the **original** main-menu universal mute button node, CSS class, handler and saved master-audio state. The common competition renderer places it at the existing safe-area-aware upper-right CSS offsets for setup, draw, fixtures/standings, coin toss, match results and championship screens. It remains accessible when scrolling. Headings reserve space around it. Main-menu exit restores the same node to its original parent; active frames retain the existing header mute, sharing the same setting. No competition-specific mute preference or duplicate button was created.
2. Championship preparation, normal match-music guards and frame initialisation now select `lucy_fir` through the existing Story encounter lifecycle. Ordinary competition playback remains the existing shuffled bag before and after the final. No new audio controller, music file, encoding, Story assignment or effect was introduced.
3. Authoritative version is 1.0.2/build 1602 across web metadata, workers, packaging and the deployment script. Previous immutable releases and Android download snapshots remain preserved.

## Soundtrack investigation — important finding

The actual Lucy profile → authored `chapter_4_lucy_fir_challenge` → Story match was traced with **unmocked Chromium media playback**. The active native media clock advances through the transition on the same deck. Its actual `currentSrc` response bytes have SHA-256:

`d14e9e0fb00c72f537f642cc7539142c9d169b005f9ac261e7fa0195434e047e`

That observed stream resolves to `assets/k4/Lucy Fir challenge.mp3`. The filename was not used to choose a replacement. An independent authored Vaper intro → Story match trace resolves to **the same response bytes**. This follows the approved K6D implementation, which deliberately shared Lucy's recording among five bosses.

Consequently, directly selecting Lucy fixes the encounter binding, but **does not create an audible change from build 1601's Vaper-bound final**: the approved game already gives Lucy and Vaper the same recording. The supplied repository contains no separate Lucy-only boss recording. If a different composition is intended, its asset/identification is still needed; no substitute was guessed and Story music was preserved. Native stream playback is verified; physical listening on the owner's device is not claimed.

`tests/fixtures/build1601-lucy-story-audio.json` retains the observed baseline Lucy trace. The final-audio regression compares each competition's actual played response against those runtime-traced bytes, rather than asserting a filename. Current Lucy and Vaper native traces are also retained in QA evidence.

## Automated verification

**80 PASS / 0 FAIL / 1 NOT TESTED** distinct development/deployment suites, using the latest execution per suite. Full execution passed 78 suites; one retained test still expected the old build label. That assertion was corrected and the complete retirement/version/save test rerun successfully. Its initial failure is retained. The six installer fixtures add one distinct suite. The sole executable skip is environment-blocked direct-file navigation. Logs are in `qa/v1.0.2-build1602/`. Targeted coverage includes:

- Both competition types on desktop 1440×1000, portrait 390×844 and short landscape 855×384, with mouse/touch interaction across setup, draw, fixtures, coin, frames, results and championship.
- Original DOM-node identity, unique button, unchanged CSS styling and top/right offsets, visible hit target, shared header/master mute, track/deck/time/play-count preservation, home restoration and saved mute after reload.
- Both championship finals using unmocked media playback and a byte comparison against the actual Lucy Story trace; mute, coin, frame and result continuity; shuffled music before/after and clean exits.
- Complete existing regression for rules/physics, aiming/spin, all chapters, AI profiles, six-T input, all competition sizes, replacement priority/exhaustion, permanent retirement, save data, supporter safeguards and existing layouts.
- Whole build 1601 game.js equality apart from the version constant and authorised competition-final hook; unchanged replacement model, six-T recogniser, supporter code, assets and native billing patches.
- PowerShell-on-Linux installer fixtures: success, repeat deployment/backups, failed sync rollback, unexpected native mutation rollback, incompatible version rejection and corrupt package rejection. Sync is simulated in these fixtures.

The main-menu card is transformed, so its fixed button has a different containing block from the full-screen competition. Layout tests compare the **same CSS offsets**, dimensions and styling and verify the actual competition target at the safe viewport edge; they do not assume equal desktop screen coordinates for differently sized screens.

Physical Windows/Android/iOS, signed APK/AAB, real Play transactions, Play versionCode availability and hardware background-audio behaviour remain unverified. Headless Chromium is not physical iOS Safari. Uncached browser music retains the existing streaming policy; no offline soundtrack guarantee was added.

[Portrait setup](https://github.com/nickmoo-stuff/seamen-pool-development/blob/development-v1.0.2-christmas/docs/v1.0.2-build1602/screenshots/portrait-setup.png), [short landscape champion](https://github.com/nickmoo-stuff/seamen-pool-development/blob/development-v1.0.2-christmas/docs/v1.0.2-build1602/screenshots/landscape-champion.png) and [desktop coin toss](https://github.com/nickmoo-stuff/seamen-pool-development/blob/development-v1.0.2-christmas/docs/v1.0.2-build1602/screenshots/desktop-coin.png) are captured from the tested source. Portrait/landscape captures were visually inspected.

## Android deployment

Extract the **complete Android QA package** separately from your existing wrapper. In the folder containing `Deploy-SeamenPool.ps1`, run:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\Deploy-SeamenPool.ps1 -ProjectPath 'C:\Users\Nick\Documents\SeamenPoolAndroid'
```

The script checks hashes/version, makes a timestamped rollback backup, safely replaces www, sets the existing Android app version to 1.0.2/1602, runs installed Capacitor 8.5.2 sync and verifies the packaged source. It preserves native configuration, billing policy, signing and the existing installation. It never uninstalls or clears storage. No new native patch is required; do not reapply historical patches from the source archive. Build/install an update using the normal Android Studio workflow. Confirm versionCode 1602 is unused before any future upload.

The separate browser candidate uses a new verified `releases/v1.0.2-b1602/` release and the existing root launcher/worker, origin, PWA identity and save keys. Serve its root over HTTP localhost for ZIP QA. Its source archive must not replace the Android wrapper.

## Focused desktop / Android QA

1. Confirm v1.0.2 (Build 1602), saved name/progress, cosmetics and existing supporter ownership. Update the existing Android app without uninstalling.
2. Visit both competition types: setup, draw, fixtures/standings, coin toss, individual results and champion. Find the same upper-right mute button; scroll and check its touch target on portrait/short landscape. Verify the normal header mute during a frame.
3. Mute/unmute while a track plays. Confirm all sound follows the shared setting, the current track continues without restarting and the preference survives restart. Check keyboard operation, volume and background/resume on real devices.
4. Listen to Lucy's actual Story encounter and both finals. Confirm the intended recording and no interruption during final preparation → coin → frame → result. Be aware the approved Vaper encounter currently uses this same recording. Confirm shuffled playback returns on the overview and menu music on explicit exit.
5. Use six rapid separate T presses to reach finals; test both knockout sizes and a league. Check one result per sequence, correct current-turn winner/BD and saved advancement. Test pause, held keys and text fields.
6. Retire a human during and between frames; verify Chapter 1 priority, permanent replacement and unchanged statistics after reload. Verify browser offline launch/update recovery and retained saves.

## Release notes

Restored the shared universal mute throughout local competition menus and results. Championship finals now invoke Lucy Fir's actual Story encounter directly. Continuous playlists, shortcuts, retirement, progression, saves, gameplay and billing remain preserved. Main-menu optimisation remains parked.
