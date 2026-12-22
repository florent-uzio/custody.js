import type { components, paths } from "../models/custody-types.js"

// Request types

export type GetUserInvitationsPathParams =
  paths["/v1/domains/{domainId}/users/invitations"]["post"]["parameters"]["path"]
export type GetUserInvitationsQueryParams =
  paths["/v1/domains/{domainId}/users/invitations"]["get"]["parameters"]["query"]

export type CreateUserInvitationPathParams =
  paths["/v1/domains/{domainId}/users/invitations"]["post"]["parameters"]["path"]

export type Core_InvitationIn = components["schemas"]["Core_InvitationIn"]
/** @deprecated Renamed to `Core_InvitationIn` in Custody 1.46.0. */
export type CoreExtensions_InvitationIn = components["schemas"]["CoreExtensions_InvitationIn"]

export type GetUserInvitationPathParams =
  paths["/v1/domains/{domainId}/users/invitations/{id}"]["get"]["parameters"]["path"]

export type CancelUserInvitationPathParams =
  paths["/v1/domains/{domainId}/users/invitations/{id}/cancel"]["post"]["parameters"]["path"]

export type RenewUserInvitationPathParams =
  paths["/v1/domains/{domainId}/users/invitations/{id}/renew"]["post"]["parameters"]["path"]

export type CompleteUserInvitationPathParams =
  paths["/v1/domains/{domainId}/users/invitations/{id}/complete"]["post"]["parameters"]["path"]

export type FillUserInvitationPathParams =
  paths["/v1/users/invitations/{idOrCode}"]["post"]["parameters"]["path"]
export type Core_InvitationAnswerIn = components["schemas"]["Core_InvitationAnswerIn"]
/** @deprecated Renamed to `Core_InvitationAnswerIn` in Custody 1.46.0. */
export type CoreExtensions_InvitationAnswerIn =
  components["schemas"]["CoreExtensions_InvitationAnswerIn"]

export type GetPublicUserInvitationPathParams =
  paths["/v1/users/invitations/{idOrCode}"]["get"]["parameters"]["path"]

// Response types

export type Core_InvitationOut = components["schemas"]["Core_InvitationOut"]
export type Core_InvitationPage = components["schemas"]["Core_InvitationPage"]
/** @deprecated Renamed to `Core_InvitationOut` in Custody 1.46.0. */
export type CoreExtensions_InvitationOut = components["schemas"]["CoreExtensions_InvitationOut"]

export type Core_PublicInvitationOut = components["schemas"]["Core_PublicInvitationOut"]
/** @deprecated Renamed to `Core_PublicInvitationOut` in Custody 1.46.0. */
export type CoreExtensions_PublicInvitationOut =
  components["schemas"]["CoreExtensions_PublicInvitationOut"]
