# Browser QA Round1 — v1.0.2/build1599

**25 PASS / 0 FAIL** browser check groups: 6 source/hash/frozen-release checks, 7 fresh/offline/upgrade/failure-recovery checks, 9 competition/style/full-shortcut checks, 2 release-isolation checks and1 AI-only-final theme/exit check. All knockout sizes and league counts complete using the retained shortcut in release mode. PWA upgrade uses production build1598 as baseline. All previous release bytes are preserved. These are Linux Chromium fixtures, not actual Android/iOS or live deployment.

This browser archive is separate from the Android deployment package. The Android instructions below refer only to that separate source ZIP. Screenshots are in the [development QA gallery](https://github.com/nickmoo-stuff/seamen-pool-development/tree/development-v1.0.2-christmas/docs/v1.0.2-build1599/screenshots). The browser branch incorporates main626acb5 without altering main.

---

# v1.0.2/build1599 — Christmas Multiplayer QA Round1

Continues development `06c6202` (build1598). Browser candidate incorporates production main `626acb5` (PR#4 merge) as an ancestor; immutable build1598 and earlier releases remain unchanged. VersionName stays1.0.2. Native app identity, signing, billing/purchase policy, saves, rules, physics and AI profiles are unchanged. Play versionCode1599 availability remains an owner check before upload; locally this is the next unused candidate build.

## Four corrections

1. **M1.1:** All competition buttons reuse the game's `modal-secondary` component; cards reuse `player-form`, with scoped dark controls/options, gold headings, warm gradients/borders, hover/pressed/keyboard focus, 44–48px targets, responsive layouts and reduced-motion support. Styles apply through central helpers to registration, draw/bracket, standings, pre-match/toss, replacement/reclaim, results, error/resume and champion screens. AI names stay pale pink with AI labels; humans stay white. Actual rendered screenshots were inspected, not just DOM class assertions. See [screenshots](https://github.com/nickmoo-stuff/seamen-pool-development/tree/development-v1.0.2-christmas/docs/v1.0.2-build1599/screenshots).
2. **M2.1:** Only the player-selection label changes from “Control” to “Human or AI?”.
3. **M2.2:** A competition final requests the existing Vaper/Lucy `assets/k4/Lucy Fir challenge.mp3` through the existing two-deck music system. Dedicated `competition_final` identity loops it without inventing a Story opponent. Normal fixtures keep normal match music. The theme remains audible through instant AI-only final announcements and stops on Continue/exit. Leaving the final/result route cancels/replaces the final request through the same controller; resuming requests it again for that same saved final. Existing volume/mute and user-gesture recovery remain intact. No new audio asset or player instance.
4. **M2.3:** Capture-phase `TTTTTPPPPPWWWWW` recogniser works in active local/competition frames, including release builds as explicitly requested. It takes `state.player`, clears pending AI/movement safely and calls the existing `finishFrame` pathway. Competition BD/result/standings/advancement/persistence use the existing hook. Shortcut wins bypass career recording, so they grant no trophies/unlocks/stats. Sequence state resets on incorrect input, >1s gaps, modal suspension, frame completion/restart, navigation, blur or visibility changes. Repeats are ignored; editable fields and non-local modes are excluded. Capturing local prefixes prevents the old repeated-T developer action and W power nudges from consuming this sequence. The existing developer-only Story repeated-T shortcut remains intentionally functional in Story; the new local recogniser never executes there. Release Story has no repeated-T action. No player-facing hint/button advertises the sequence.

## Verification and honest limits

Full existing regression plus targeted QA runs and PowerShell fixture results are recorded in `qa/v1.0.2-build1599/`. Automated end-to-end competition wins in the new QA suite deliberately use the authorised shortcut, **not** claims of physically playing105 full frames. The suite completes 4/8 knockouts and4–8 leagues, with every final checked for theme selection/resume/cleanup, result persistence and career isolation. Existing real-physics/EPA and actual-AI fixtures are retained separately. Additional checks cover AI-turn winner, BD3 from actual losing colours, uppercase, incomplete/wrong/timeout/held keys, duplicate results, menus/editable fields, local P1/P2, nonlocal modes, release availability and compatibility with developer Story controls.

Managed Chromium's direct-file navigation remains blocked. Physical Pixel8Pro/iOS Safari, external Windows Capacitor wrapper, signed APK/AAB and actual Play transactions are NOT TESTED. Native installer tests run PowerShell on Linux with simulated Capacitor sync, not actual device installation. Main-menu redesign and unrelated gameplay changes remain excluded.

## Android deployment

Extract the complete Android QA ZIP outside the existing wrapper. From the directory containing `Deploy-SeamenPool.ps1`:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\Deploy-SeamenPool.ps1 -ProjectPath 'C:\Users\Nick\Documents\SeamenPoolAndroid'
```

The script validates source/version/hashes, backs up and updates the existing wrapper, sets1.0.2/1599, runs installed Capacitor8.5.2 sync and verifies synced assets. No manual folder merging, uninstall, storage clearing, signing replacement or billing activation. Build/update afterwards in Android Studio through the existing workflow, retaining the same identity/signing. Browser candidate is a separate archive.

## Owner manual QA

1. **M1.1:** Inspect submenu, registration/AI selectors, bracket, standings, replacements, coin toss, results and champion on portrait/landscape/desktop or projector. Check hover, press, Tab focus, reduced motion and pink/white names.
2. **M2.1:** Confirm “Human or AI?” appears on every participant slot and unrelated Control wording is untouched.
3. **M2.2:** Reach a final in each format, mute/change volume, leave and resume/reload; check Vaper's theme only in finals and no overlap/menu leakage.
4. **M2.3:** During an active local frame type the exact sequence quickly; test both turns and AI's turn, BD and persistence. Wrong/slow/held/input-field/menu attempts must not win. Existing developer Story5T remains a separate Story-only test action.
5. **Outstanding eight-player knockout:** Complete all four quarter-finals, both semis and final; check locked draw, actual-turn winners, exactly-once advancement, reload and champion. Automated shortcut coverage passes; owner gameplay/device QA is still required.
6. Update the existing Android installation without uninstalling. Confirm version/build, Story/name/cosmetics/supporter ownership, controls, rotation, log and offline play. Browser publication is a separate owner approval/action; no clearing browser data is required.

No merge into production main, Google Play upload/publication, purchase or production billing activation is performed by this milestone.

Final development/deployment verification: **66 PASS /0 FAIL /1 NOT TESTED**. Pinned development commit `eea3d663bcd11c038ca0909e9b97c2e810d7591e`. Browser target97 verified offline entries. The prior automated timing-sensitive helm failure passed an isolated mouse/touch portrait/landscape rerun; gesture behaviour was not weakened. Physical Windows/Android/iOS, signed Android builds, actual transactions and Play versionCode1599 availability remain owner checks.
