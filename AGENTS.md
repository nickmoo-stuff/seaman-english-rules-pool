# Project writing conventions

Use British English for player-facing text, including colour, centre, behaviour,
minimise and maximise. Pool School uses the explicitly requested house spelling
**practice**; retain it in tutorial instructions and feedback.

Permanent release QA: display version and build together as `v1.0.2 (Build 1600)` (using current authoritative APP_VERSION/APP_BUILD_NUMBER dynamically) at existing version positions in browser and Android. Verify computed labels, metadata, cache inventories and native deployment version agree for every release; never ship a version-only label.
