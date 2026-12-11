---
"@florent-uzio/custody": patch
---

Drop the `dayjs` dependency: the intent envelope's `expiryAt` is now computed with native `Date`. Expiry is exactly `expiryDays × 24h` from now, with no local-timezone/DST adjustment, and a fractional `expiryDays` is honoured instead of rounded to whole days.
