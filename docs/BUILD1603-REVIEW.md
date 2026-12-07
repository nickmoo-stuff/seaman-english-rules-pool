# Browser v1.0.2 (Build 1603) — The Iron Maw

**55 PASS / 0 FAIL** browser check groups: 10 exact-source/integrity/frozen-release checks, 8 PWA/offline/update checks (including the new recording's offline SHA-256), 9 complete competition/keyboard/layout checks, 2 continuous-session checks, 3 retry checks, 1 native-clock navigation check, 2 native final/recording checks, 8 priority UI cases, 1 total-exhaustion check, 1 current/future version-label check, 6 full mute/viewport cases, 3 assignment/retry/asset checks and 1 native-loop check.

Continues published build1602 main `6c23ff2` as an ancestor. New immutable release: `releases/v1.0.2-b1603/`. Development source pin: `0fc55853e4236278a8e74e10624bf7fb22f47e49`. Finalising the report-only source pin was verified to leave the tested payload, verification hashes and cache identifiers byte-identical. Previous releases, historical Android/native trees, PWA identity, origin and saves remain unchanged.

The supplied MP3 is preserved byte-for-byte as `assets/audio/The_Iron_Maw.mp3`. Vaper, Lucy and both championship finals now select it. Actual native media response hashes are checked against the supplied recording; other bosses retain the unchanged previous recording. It is included in the verified offline inventory and fetched with the correct bytes/SHA-256 while fully offline. Fresh play, a real offline shot, build1602→1603 updates, corrupt/missing/interrupted updates and successful retry preserve saved data. Browser Play purchases/verified ownership remain unavailable.

Native playback/loop tests do not mock play/pause/clock; near-end loop seeking uses an HTTP byte-range fixture. State/rejection tests separately use media mocks. Physical Android/iOS listening/background behaviour, the Windows wrapper, signed AABs and real Play transactions remain unverified. Development/deployment separately reports **82 PASS / 0 FAIL / 1 NOT TESTED**; the executable skip is managed Chromium direct-file navigation.

The complete Android QA ZIP is separate. Do not copy the browser archive into the Android wrapper. Serve the browser root over HTTP localhost for archive QA so the verified root launcher and worker can run. No merge, deployment or purchase activation.

[Authoritative development report](https://github.com/nickmoo-stuff/seamen-pool-development/blob/development-v1.0.2-christmas/docs/v1.0.2-build1603/QA.md). Browser evidence: `qa/v1.0.2-build1603/`.

---

# v1.0.2 (Build 1603) — The Iron Maw

Baseline: approved build1602, development `1425edc`. Browser candidate incorporates published main `6c23ff2`. Existing `development-v1.0.2-christmas` branches continue. No production merge, deployment, Android build, Play upload or purchase activation.

## Recording and assignments

The supplied recording is added byte-for-byte as `www/assets/audio/The_Iron_Maw.mp3`:

- 5,817,238 bytes; MP3 stereo, 44.1kHz; duration 181.76 seconds.
- SHA-256: `0ae82a1f4942b682d7846fbfa55f7663164597a9d2c6314f1d1b02a229c13734`.
- No re-encoding, trimming, renaming of existing assets or replacement of the uploaded original.

It is selected for Darth Vaper and Lucy Fir Story encounters, and the existing Lucy-bound knockout and mini league championship finals. Captain Blackball, Mr Wiggles and Captain Blockbeard retain `assets/k4/Lucy Fir challenge.mp3`, unchanged SHA-256 `d14e9e0fb00c72f537f642cc7539142c9d169b005f9ac261e7fa0195434e047e`. Normal opponents and the ten-track shuffled playlist are unchanged.

One small source selector is used by both the initial encounter play request and rejected-play retry. The existing internal encounter key, controller, loop policy and lifecycle are retained for compatibility. New encounters/rematches start at zero; introduction→frame→associated victory presentation remains continuous, and background/paused resume retains the position. Competition overview after the final restores the shuffled playlist; explicit exit restores menu music. Universal mute/volume uses the same state and controls as build1602.

The new file is included in both web worker inventories and the browser's verified core/offline inventory. It is outside the existing streamed match-music folder, preserving cached boss-music availability when offline installation succeeds. The previous recording is retained in both assets and cache inventories.

## Automated verification

**82 PASS / 0 FAIL / 1 NOT TESTED** distinct development/deployment suites. The complete regression passed 81 suites; the six guarded installer fixtures add one suite. The sole executable skip is environment-blocked direct-file navigation. Logs are in `qa/v1.0.2-build1603/`.

- Unmocked Chromium traces follow the actual Lucy profile/authored intro and Vaper authored intro into Story frames. Both actual media response hashes must match the supplied MP3 and differ from the old recording.
- Both competition finals run through real UI/keyboard events and native media playback; response hashes must match the supplied recording. Coin/frame/result transitions and mute do not restart it; one deck plays, and the playlist/menu return correctly.
- A complete opponent assignment matrix verifies that only Vaper/Lucy select the new recording and the other three boss assignments remain unchanged. Other opponents do not acquire a boss recording.
- Both changed Story encounters cover autoplay rejection/retry, duplicate-request protection, paused resume and fresh-rematch position zero. Existing intro/victory/replay tests are retained.
- Native MP3 decoding and looping are exercised by seeking near the actual end and allowing HTML audio to wrap naturally. There is no synthetic ended event or extra play() request. This uses a byte-range HTTP transport fixture because Python's basic local test server ignores Range headers; the media clock/playback methods themselves are unmocked.
- Complete existing rules/physics, aiming/spin, Chapters0–4, AI, six-T, competition sizes, mute/layout, permanent retirement/priority, saves, cosmetics and mocked billing regression runs.
- Whole build1602 game.js equality apart from the build constant; competition UI/model/styles, six-T and supporter source equality. Old assets/native billing are unchanged. New MP3 byte count/hash is checked against the upload.
- PowerShell-on-Linux deployment fixtures cover update/repeat/backups, failed sync rollback, protected native mutation rollback, future-version rejection and corrupted package rejection. Capacitor sync is simulated in these fixtures.

Headless Linux Chromium is not physical Android/iOS Safari. Physical listening/background suspension, the real Windows wrapper, signed APK/AAB, Google Play transactions and versionCode availability remain unverified. No hardware or actual purchase PASS is claimed.

## Android deployment

Extract the complete Android QA ZIP outside your existing wrapper. From the folder containing the script:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\Deploy-SeamenPool.ps1 -ProjectPath 'C:\Users\Nick\Documents\SeamenPoolAndroid'
```

The single guarded script checks all source hashes/version, creates a timestamped rollback backup, safely updates www and existing version metadata to 1.0.2/1603, runs installed Capacitor8.5.2 sync and verifies the packaged source. It preserves native configuration, signing, billing policy and the existing installation. It does not uninstall, clear device storage or activate purchases. No new native patch is needed; do not reapply historical patches from the archive. Build/install an update using the existing Android Studio workflow. Confirm versionCode1603 availability before any future Play upload.

The separate browser candidate uses immutable `releases/v1.0.2-b1603/`, retaining old releases, root launcher/worker, origin, PWA identity and save keys. Serve its root over HTTP localhost for archive QA; do not copy the browser archive into the Android wrapper.

## Desktop / Pixel 8 Pro smoke checks

1. Confirm v1.0.2 (Build 1603), saved player name/progress, cosmetics and existing supporter ownership. Update without uninstalling.
2. Start Darth Vaper and Lucy Fir Story encounters. Verify The Iron Maw starts from the beginning, continues from intro into the frame and remains continuous through associated results/Theatre. Start a fresh rematch and check a fresh beginning.
3. Reach knockout and mini league playoff finals with six rapid T presses if needed. Verify the new recording on preparation/coin/frame/results, then shuffled music after Continue and menu music on explicit exit.
4. Leave a long encounter playing through the recording's end. Verify natural looping, no overlapping tracks, mute/unmute without rewinding, volume and app background/resume.
5. Verify Blackball, Mr Wiggles and Blockbeard still play the previous recording. Other opponents and ordinary competition fixtures retain their approved music.
6. Check the shared mute on setup/fixtures/coin/results/champion in portrait/short landscape. Verify permanent retirement, Chapter1-first replacement and persistence after restart. Check browser offline launch/update retains progress and the new cached recording.

## Release notes

The Iron Maw is now the dedicated Vaper/Lucy and competition-final recording. Other Story music remains unchanged. Build1602 universal mute, continuous playlists, six-T wins, retirement, saves, gameplay, cosmetics and supporter behaviour remain preserved. Main-menu optimisation remains parked.
