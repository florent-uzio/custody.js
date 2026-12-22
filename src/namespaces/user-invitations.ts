import { URLs } from "../constants/urls.js"
import type { Transport } from "../transport/index.js"
import type {
  CancelUserInvitationPathParams,
  CompleteUserInvitationPathParams,
  Core_InvitationAnswerIn,
  Core_InvitationIn,
  Core_InvitationOut,
  Core_InvitationPage,
  Core_PublicInvitationOut,
  CreateUserInvitationPathParams,
  FillUserInvitationPathParams,
  GetPublicUserInvitationPathParams,
  GetUserInvitationPathParams,
  GetUserInvitationsPathParams,
  GetUserInvitationsQueryParams,
  RenewUserInvitationPathParams,
} from "./user-invitations.types.js"

export function createUserInvitations(t: Transport) {
  return {
    list: (
      pathParams: GetUserInvitationsPathParams,
      query?: GetUserInvitationsQueryParams,
    ): Promise<Core_InvitationPage> => t.get(URLs.userInvitations, pathParams, query),

    get: (params: GetUserInvitationPathParams): Promise<Core_InvitationOut> =>
      t.get(URLs.userInvitation, params),

    create: (
      pathParams: CreateUserInvitationPathParams,
      body: Core_InvitationIn,
    ): Promise<Core_InvitationOut> =>
      t.post(URLs.userInvitations, body, pathParams, { sign: false }),

    fill: (
      pathParams: FillUserInvitationPathParams,
      body: Core_InvitationAnswerIn,
    ): Promise<void> => t.post(URLs.publicUserInvitation, body, pathParams, { sign: false }),

    cancel: (pathParams: CancelUserInvitationPathParams): Promise<Core_InvitationOut> =>
      t.post(URLs.userInvitationCancel, undefined, pathParams),

    renew: (pathParams: RenewUserInvitationPathParams): Promise<Core_InvitationOut> =>
      t.post(URLs.userInvitationRenew, undefined, pathParams),

    complete: (pathParams: CompleteUserInvitationPathParams): Promise<Core_InvitationOut> =>
      t.post(URLs.userInvitationComplete, undefined, pathParams),

    getPublic: (pathParams: GetPublicUserInvitationPathParams): Promise<Core_PublicInvitationOut> =>
      t.get(URLs.publicUserInvitation, pathParams),
  } as const
}
