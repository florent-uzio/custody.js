---
"@florent-uzio/custody": minor
---

Sync OpenAPI specs to Custody 1.45.0 and regenerate types. 1.45.0 adds the `PUT` and `DELETE /v1/domains/{domainId}/account/{entityId}/sponsored-domains/{sponsoredDomainId}` operations (`SponsorListController_addSponsoredDomain`, `SponsorListController_removeSponsoredDomain`), plus their obsolete `/v1/domain/...` twins. It adds the `Core_ExpireWhen` schema (`notPreparedWithinHours`, 1 to 168, default 168) as an optional `expireWhen` on `Core_v0_CreateTransactionOrder`, `Core_v0_CreateTransferOrder`, `Core_Propose_v0_CreateTransactionOrder` and `Core_TransactionOrder`, and the `Expiration` cause on `Core_ApiInterruptedTransactionCause`. `EDS_Channel`, `EDS_ChannelCreate` and `EDS_ChannelUpdate` gain an optional `scope` (`SELF`, `DESCENDANTS`, `SELF_AND_DESCENDANTS`). `GET /v1/domains/{domainId}/omnibus/{omnibusId}/transfers` gains a `custodyTransactionOrderIds` query filter (at most 50), with which `createdAfter` and `createdBefore` become optional. The known-version capability map gains `1.45.0`.

The SDK exposes the new endpoints as `client.sponsors.addSponsoredDomain(params)` and `client.sponsors.removeSponsoredDomain(params)`.
