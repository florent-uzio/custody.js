---
"@florent-uzio/custody": patch
---

Fix the version guard rejecting endpoints that a release's spec spells with a doubled leading slash (`//v1/…`), with `UnsupportedInVersionError`. This affected `client.sponsors.*` calls, and the `client.vaults` operation export and import on 1.46.0.
