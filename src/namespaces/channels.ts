import { URLs } from "../constants/urls.js"
import type {
  CreateChannelPathParams,
  DeleteChannelPathParams,
  EDS_Channel,
  EDS_ChannelAuditEvent,
  EDS_ChannelCreate,
  EDS_ChannelUpdate,
  EDS_Event,
  EDS_WebhookSigningKeySet,
  GetAllChannelsEventsPathParams,
  GetChannelAuditEventsPathParams,
  GetChannelEventPathParams,
  GetChannelEventsPathParams,
  GetChannelPathParams,
  GetChannelsPathParams,
  TestChannelPathParams,
  UpdateChannelPathParams,
} from "../services/channels/channels.types.js"
import type { Transport } from "../transport/index.js"

export function createChannels(t: Transport) {
  return {
    list: (params: GetChannelsPathParams): Promise<EDS_Channel[]> => t.get(URLs.channels, params),

    get: (params: GetChannelPathParams): Promise<EDS_Channel> => t.get(URLs.channel, params),

    create: (params: CreateChannelPathParams, body: EDS_ChannelCreate): Promise<EDS_Channel> =>
      t.post(URLs.channels, body, params, { sign: false }),

    update: (params: UpdateChannelPathParams, body: EDS_ChannelUpdate): Promise<EDS_Channel> =>
      t.patch(URLs.channel, body, params),

    delete: (params: DeleteChannelPathParams): Promise<void> => t.delete(URLs.channel, params),

    test: (params: TestChannelPathParams): Promise<void> =>
      t.post(URLs.channelTest, undefined, params, { sign: false }),

    listEvents: (params: GetChannelEventsPathParams): Promise<EDS_Event[]> =>
      t.get(URLs.channelEvents, params),

    getEvent: (params: GetChannelEventPathParams): Promise<EDS_Event> =>
      t.get(URLs.channelEvent, params),

    listAllEvents: (params: GetAllChannelsEventsPathParams): Promise<EDS_Event[]> =>
      t.get(URLs.channelsEvents, params),

    /** Audit trail of channel changes in a domain — `GET /v1/domains/{domainId}/channel-audit-events`. */
    listAuditEvents: (params: GetChannelAuditEventsPathParams): Promise<EDS_ChannelAuditEvent[]> =>
      t.get(URLs.channelAuditEvents, params),

    /** Public keys (JWKS) that sign webhook deliveries — `GET /v1/webhook-signing-keys`. */
    getWebhookSigningKeys: (): Promise<EDS_WebhookSigningKeySet> => t.get(URLs.webhookSigningKeys),
  } as const
}
