---
"@florent-uzio/custody": patch
---

Fix auto-detection blocking every call with `UnsupportedInVersionError` when the instance's OpenAPI endpoint answers with something that is not a spec (an empty body, an HTML page, a document with no `paths`). Calls now pass through with one warning, and `client.ready()` and `client.backendVersion()` reject with a `CustodyError`. An invalid internal document no longer blocks `client.internal.*` calls.
