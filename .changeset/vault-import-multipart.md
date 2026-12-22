---
"@florent-uzio/custody": patch
---

Fix `client.vaults.importPreparedOperations`, which sent its files as multipart fields named `0`, `1`, … instead of the `files` parts the server reads.
