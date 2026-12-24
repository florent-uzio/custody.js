# ADR-0003 — Version resolution: auto-detect live, lazy, fail-open

- Status: Accepted (implemented in #136, #137)
- Date: 2026-07-07
- Related: ADR-0001 (runtime gating), ADR-0002 (capability model)

## Context

The guard needs a **resolved version** and its capability set. Constraints:
users don't know their version and won't check; the current constructor is
synchronous and shipped (v2.4.0); the live spec is fetchable at
`<apiUrl>/api/OpenAPI?scope=&layout=` (the same source the `rc-version` skill
uses, apparently unauthenticated).

## Decision

**Resolution order:** explicit `apiVersion` → auto-detection → _unresolved_.

- **Explicit `apiVersion`** (opt-in): skips detection, gates against the bundled
  capability data for that version (ADR-0004). This is a **closed set** — the
  option's type is `KnownAppVersion` (the bundled versions), so an unbundled
  value is a compile error for typed callers. An untyped/cast caller that passes
  an unbundled value still throws at construction, listing the known versions.
  (There is no coherent offline meaning for an unbundled explicit version;
  unbundled versions are the job of auto-detection.)
- **Auto-detection** (default): on the **first** API call, fetch the live spec,
  build the capability set from it (ADR-0002), and cache it for the client's
  lifetime. Concurrent first calls **dedupe** to a single fetch.
  - The constructor stays **synchronous** — no breaking change.
  - `await client.ready()` is offered to front-load detection and surface its
    errors explicitly.
  - Opt-out via a client option (e.g. `autoDetectVersion: false`).

**Single unresolved rule — fail-open + warn.** Whenever no version is resolved —
detection failed (unreachable/malformed spec) **or** auto-detect is disabled and
no `apiVersion` was given — the guard is **disabled**: all calls pass through,
one warning is emitted, and the backend rejects anything unsupported itself.

A spec is **malformed** when no endpoint can be read from it: an empty body, an
HTML page, an error object, a document with no `paths`. Its HTTP status does not
matter. A spec that lists endpoints but has no `x-app-version` is **not**
malformed: it still gates, and the version reads `"unknown"`.

This **replaces** the original "default to the highest version" idea. Defaulting
to the highest bundled version would gate confidently _wrong_ against any
instance that isn't exactly that version (blocking endpoints it has, allowing
features it lacks) — see the non-monotonic finding in `GLOSSARY.md`.

## Consequences

- Backward compatible: existing `new RippleCustody(options)` code is unchanged
  and gains gating for free once an instance is reachable.
- The first call carries one extra network round-trip (cached thereafter).
- Gating quality depends on the live spec being reachable and well-formed; when
  it isn't, the SDK degrades to today's behavior (no gating) rather than to
  wrong gating.
- One rule ("no resolved version → no gate") governs every unresolved path —
  easy to reason about and document.

## Rejected alternatives

- **Async factory as the only entry point** (`await RippleCustody.create`):
  cleaner ordering but forces migration off the sync constructor. May still be
  added later as a convenience; not the primary contract.
- **Explicit `resolveVersion()` required before use**: easy to forget; every
  caller pays boilerplate.
- **Hard-fail on detection failure**: couples all traffic to one endpoint's
  uptime; a transient hiccup breaks otherwise-valid calls.
- **Fail-closed to latest bundled** / **default to highest**: confidently wrong
  under non-monotonic versions.
