---
"@florent-uzio/custody": patch
---

Fix `client.vaults.exportPreparedOperations`: it now resolves to the export file as a `string`. It was typed as `{ "application/octet-stream": string }`, and a plaintext export was parsed into an object.
