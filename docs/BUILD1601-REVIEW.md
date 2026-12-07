# Browser v1.0.2 (Build 1601) — review candidate

**40 PASS / 0 FAIL** browser check groups: 8 source/integrity/frozen-release checks, 7 PWA/update/recovery checks, 9 full competition/keyboard/layout checks, 2 session-music checks, 3 blocked-playback/stale-callback checks, 1 unmocked media-clock check, 8 four-player retirement UI cases, 1 genuine exhaustion/persistence check and 1 current/future version-label check.

The candidate incorporates published main `c36d014` as an ancestor. New immutable release: `releases/v1.0.2-b1601/`. The final development source is pinned to `40a3f98e0502214453a0d465032a3be7952b5eb3`; finalising that report-only source pin was verified to leave the tested browser payload, cache fingerprint and inventories byte-identical. Previous releases, the historical Android/native trees, origin, installed PWA identity and storage keys are unchanged.

Evidence is in `qa/v1.0.2-build1601/results.json` and its logs. Fresh/offline play, all assets, real build1600 upgrades and corrupt/missing/interrupted update recovery passed without clearing progress. Tests run the actual release-mode browser candidate using real keyboard events for every competition size. Media state/retry tests use mocks; the additional unmocked Chromium test verifies the native clock advances continuously on the same track/deck without extra play() calls through coin/frame/result/overview/retirement, then exits to one menu deck. Browser purchases and verified Play ownership remain unavailable.

The complete Android QA package is separate. Do not copy this browser archive into the Android wrapper. Use the Android download branch and its `Deploy-SeamenPool.ps1` script. Browser archive QA requires an HTTP localhost server; the verified root launcher uses service workers and SHA-256 checks. No merge, deployment or purchase activation has occurred.

Development/deployment separately reports **77 PASS / 0 FAIL / 1 NOT TESTED** distinct suites. The executable skip is managed Chromium direct-file navigation. Physical Windows/Android/iOS, signed AABs, mobile background audio and real Play transactions remain unverified here. Initial code and fixture failure reports are retained and explained below.

The following report covers the shared changes and separate Android package. [Authoritative development report and screenshots](https://github.com/nickmoo-stuff/seamen-pool-development/blob/development-v1.0.2-christmas/docs/v1.0.2-build1601/QA.md).

---

# v1.0.2 (Build 1601) — continuous competition sessions

Continues approved build 1600/c362076. Browser candidate incorporates production main c36d014. Existing immutable releases, PWA identity/origin/storage keys, Android signing/native/billing policy, career data, physics, typography and version-label positions are retained. Play versionCode 1601 availability remains an external owner check.

## Changes

1. Retirement controls are removed from individual match announcements. On both competition overviews they sit below Main menu. In-frame Game Menu retirement remains unchanged. No retirement controls appear after completion.
2. New AI-only outcomes display “AI match”. Historical saved reasons beginning with the old technical wording are also translated at render time; historical scores/results and the probability/margin model are unchanged. The complete old phrase is absent from current www.
3. Confirm/start or resume begins a competition-owned shuffled bag of the existing 10 match tracks. Each bag plays every track once, avoiding an immediate boundary repeat. Navigation, coin tosses, active frames, results, AI-only fixtures and retirement preserve the playing deck/time. Actual ended callbacks advance the bag, with queued-request deduplication and no competition crossfade/overlap. Rejected playback retries on resume; a paused track retains its time even if the first resume attempt is blocked. Late callbacks cannot overwrite a newer menu request. Final preparation interrupts this session with the verified shared Vaper Story encounter lifecycle. Its result announcement retains the theme; returning to the overview resumes shuffled playback, never menu music. Explicit Main menu/Return to Local Multiplayer ends the session, invalidates ended callbacks and restores menu music. Volume/mute and background resume use the existing controller; an ordinary paused playlist track resumes without rewinding. Story and head-to-head follow their existing non-session paths.
4. The local/competition QA sequence is now six separate rapid T presses. Repeat events are ignored; Shift is treated as a modifier rather than an unrelated sequence-breaking character. Other unrelated keys, >1s gaps, editable fields, menus and frame transitions reset/reject it. The capture-phase local recogniser prevents the developer Story six-T handler from consuming local presses. Current-turn winners go through finishFrame and normal competition persistence/BD/progression without career rewards. No visible shortcut button/hint was added.
5. Character lookup for local AI now uses immutable legacy-number→stable-ID mappings instead of positional PIRATES-array indices. The metadata catalogue comes from actual engine character records. The eligible-candidate function builds each chapter tier separately and returns immediately at the first nonempty tier; random choice sees only that tier. Registered AI and case/trim-normalised original human names are excluded. Missing/mismatched catalogue entries produce an error rather than quietly skipping a chapter. Tier definitions are frozen. Existing permanent selections are retained, never retrospectively rerolled.

## Investigation: facts and limits

A packaged build 1600 reproduction shows that physical Shift transitions between the old uppercase T/P/W groups reset the old 15-key recogniser; the unmodified typed sequence still succeeds. This identifies a concrete keyboard-input failure, not a broken result pathway. It does not prove the tester used that exact typing pattern. Build 1601 tests real separate and shifted T events through actual packaged browser UI.

The reported clean four-player/two-human/two-AI Chapter 2 selection was **not reproduced** in build 1600. Eight baseline UI cases (mid-frame and overview, varying human names/AI choices) selected only the eligible Chapter 1 pool. Build 1601 repeats those UI cases and enforces stable identities/chapter checks. Separate genuine-exhaustion tests reserve Chapter 1 names, exclude Graham/Shelle, consume the remaining Chapter 2 candidates and reach Chapter 3 through the actual retirement interface. An eight-human registration through the UI then exhausts all seven remaining candidates; the eighth retirement shows a readable error, leaves stored state unchanged and retains the seven selected replacements after reload. Do not describe this as a proven reproduction of the reported lower-tier choice; the exact cause in that tester's original saved/runtime state remains unverified.

## Automated checks

**77 PASS / 0 FAIL / 1 NOT TESTED** distinct development/deployment suites, using the latest result per suite. The complete run passed 74 suites with one direct-file test blocked by the environment; final targeted runs add genuine UI exhaustion, unmocked media playback and the installer fixtures. Logs and initial failure reports are retained in qa/v1.0.2-build1601. Tests cover both knockout sizes/all league sizes, retained typography/version formats, real physics/rules/AI, save and supporter isolation, permanent retirement, shuffled bags/track continuity, final-only interruption, explicit exits, six-T input and UI priority/fallback. Browser tests run the actual release-mode immutable candidate with keyboard events, not direct winner calls for the competition completion checks. Installer tests use PowerShell on Linux and simulated Capacitor sync; real Windows/Android/iOS, signed AAB, native background playback and Play transactions/code availability are not verified here. Managed Chromium direct-file navigation remains blocked.

During the first regression run, three failures exposed an overbroad metadata replacement that also changed the table width and two effect-duration constants. Those unintended changes were restored to the approved build 1600 values. Explicit baseline-equality checks now protect all three; the layout, lesson and spin checks were rerun successfully before a complete final regression run. The initial failed report is retained rather than presented as a pass.

Release-browser testing also exposed a media-fixture race: mocked play() resolved before native metadata loaded, so setting currentTime before load could be undone by Chromium without any game seek. A delayed-media trace records this. A ready-state wait alone did not eliminate that native/mock interaction. Controller fixtures now isolate the media clock alongside their mocked play/pause methods, retaining the exact track/time/play-count assertions and detecting every programmatic rewind. A separate unmocked Chromium playback test verifies a monotonically advancing native clock, unchanged track/deck, no extra play() calls and one active deck through the real UI. A separate real controller defect was reproduced with a blocked paused-track resume: the browser's gesture helper retried it as a fresh track. The shared retry function now routes resume requests through the existing competition session, preserving position. Regression coverage includes actual button-triggered gesture retry, not just direct resume calls.

[Portrait result](https://github.com/nickmoo-stuff/seamen-pool-development/blob/development-v1.0.2-christmas/docs/v1.0.2-build1601/screenshots/result-390.png), [portrait overview bottom](https://github.com/nickmoo-stuff/seamen-pool-development/blob/development-v1.0.2-christmas/docs/v1.0.2-build1601/screenshots/retirement-bottom-390.png) and [short landscape overview bottom](https://github.com/nickmoo-stuff/seamen-pool-development/blob/development-v1.0.2-christmas/docs/v1.0.2-build1601/screenshots/retirement-bottom-855.png) were visually inspected. Desktop and additional viewport captures are in the same screenshots directory.

## Android deployment

From the extracted complete Android QA ZIP folder:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\Deploy-SeamenPool.ps1 -ProjectPath 'C:\Users\Nick\Documents\SeamenPoolAndroid'
```

The script verifies source hashes/version, backs up and updates the existing wrapper, sets 1.0.2/1601, runs installed Capacitor 8.5.2 sync and verifies packaged source. No uninstall, storage clearing, signing replacement, native billing activation or manual file merging. Build/update afterwards using existing Android Studio signing/configuration. Browser candidate is a separate archive.

## Owner QA

1. Verify v1.0.2 (Build 1601) on title/menu and that typography/layout remain as approved.
2. Check no retirement controls on a single-match announcement; find them below Main menu on knockout and league overviews. Test in-frame permanent retirement.
3. Let a match track play, navigate overview→coin→frame→result→retirement and confirm no restart/time jump or menu track. Let tracks end naturally. Test mute/volume, app background/resume and explicit exit to Main menu.
4. Reach/resume knockout and league finals: shared Vaper theme only there, no overrides, then shuffled music back on the overview. AI-only results should retain continuous session music.
5. Type six separate T presses during either human/AI turn. Test five presses, held keys, unrelated letters, slow entry and text fields. Confirm one result, correct remaining-colour BD and saved advancement. Existing Story shortcut remains separately development-only.
6. Repeat a four-player/two-human/two-AI competition with several names/AI choices. Check every retirement stays Chapter 1 while a candidate remains; then test genuine Chapter 2/3 exhaustion and save/reload. Supply the original exported competition save if the lower-tier selection reappears.
7. Complete eight-player knockout and a league; verify prior Story/cosmetics/supporter ownership and offline/update save retention on real devices.

## Release notes

Continuous shuffled competition music with championship-theme interruption; simpler six-T QA win sequence; retirement controls consolidated at overview bottom; clearer AI results; stricter chapter-priority selection and stable AI identities. No unrelated main-menu optimisation or new paid content.

No production merge, Google Play upload/publication or real purchase was performed.
