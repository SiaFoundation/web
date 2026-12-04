import type {
  PublicKey,
  FileContractID,
  Currency,
  Address,
  WalletEvent,
  TransactionID,
  Hash256,
  ConsensusState,
  ConsensusNetwork,
} from '@siafoundation/types'
import type {
  Contract,
  MaintenanceSettings,
  UsabilitySettings,
  PinnedSettings,
  WalletBalance,
  ConnectKey,
  Alert,
  AlertSeverity,
  Account,
  Quota,
  PutQuotaRequest,
  BlockedObject,
  ObjectAccount,
} from './types'
import type { Host, HostAddress } from '../types'

export const adminStateRoute = '/state'
export type AdminStateParams = void
export type AdminStatePayload = void
export type AdminStateResponse = {
  version: string
  commit: string
  os: string
  buildTime: string
  startTime: string
  scanHeight: number
  syncHeight: number
  synced: boolean
  network: 'mainnet' | 'zen'
  explorer: {
    enabled: boolean
    url?: string
  }
}

// syncer

export const adminSyncerConnectRoute = '/syncer/connect'
export type AdminSyncerConnectParams = void
export type AdminSyncerConnectPayload = string
export type AdminSyncerConnectResponse = void

// txpool

export const adminTxpoolRecommendedFeeRoute = '/txpool/recommendedfee'
export type AdminTxpoolRecommendedFeeParams = void
export type AdminTxpoolRecommendedFeePayload = void
export type AdminTxpoolRecommendedFeeResponse = string

// consensus

export const adminConsensusStateRoute = '/consensus/state'
export type AdminConsensusStateParams = void
export type AdminConsensusStatePayload = void
export type AdminConsensusStateResponse = ConsensusState

export const adminConsensusNetworkRoute = '/consensus/network'
export type AdminConsensusNetworkParams = void
export type AdminConsensusNetworkPayload = void
export type AdminConsensusNetworkResponse = ConsensusNetwork

// accounts

export const adminAccountsRoute = '/accounts'
export type AdminAccountsParams = {
  offset?: number
  limit?: number
  connectkey?: string
}
export type AdminAccountsPayload = void
export type AdminAccountsResponse = Account[]

export const adminAccountRoute = '/account/:accountkey'

export type AdminAccountParams = {
  accountkey: PublicKey
}
export type AdminAccountPayload = void
export type AdminAccountResponse = Account

export type AdminAccountUpdateParams = {
  accountkey: PublicKey
}
export type AdminAccountUpdatePayload = {
  maxPinnedData?: number
}
export type AdminAccountUpdateResponse = void

export type AdminAccountDeleteParams = {
  accountkey: PublicKey
}
export type AdminAccountDeletePayload = void
export type AdminAccountDeleteResponse = void

export const adminAccountSlabsPruneRoute = '/account/:accountkey/slabs/prune'
export type AdminAccountSlabsPruneParams = {
  accountkey: PublicKey
  // RFC 3339 timestamp, only slabs pinned before it are pruned. Defaults to
  // 72 hours ago.
  before?: string
}
export type AdminAccountSlabsPrunePayload = void
export type AdminAccountSlabsPruneResponse = void

export const adminContractRoute = '/contract/:contractid'
export type AdminContractParams = {
  contractid: FileContractID
}
export type AdminContractPayload = void
export type AdminContractResponse = Contract

export type AdminContractDeleteParams = {
  contractid: FileContractID
}
export type AdminContractDeletePayload = void
export type AdminContractDeleteResponse = void

export const adminContractsRoute = '/contracts'
export type AdminContractsSortBy =
  | 'id'
  | 'hostKey'
  | 'formation'
  | 'renewedFrom'
  | 'nextPrune'
  | 'lastBroadcastAttempt'
  | 'revisionNumber'
  | 'proofHeight'
  | 'expirationHeight'
  | 'capacity'
  | 'size'
  | 'initialAllowance'
  | 'remainingAllowance'
  | 'totalCollateral'
  | 'renewedTo'
  | 'usedCollateral'
  | 'contractPrice'
  | 'minerFee'
  | 'good'
  | 'state'
  | 'spending.appendSector'
  | 'spending.freeSector'
  | 'spending.fundAccount'
  | 'spending.sectorRoots'
export type AdminContractsParams = {
  offset?: number
  limit?: number
  revisable?: boolean
  good?: boolean
  hostkey?: string[]
  id?: FileContractID[]
  sortby?: AdminContractsSortBy[]
  desc?: boolean[]
}
export type AdminContractsPayload = void
export type AdminContractsResponse = Contract[]

export const adminExplorerExchangeRateSiacoinRoute =
  '/explorer/exchange-rate/siacoin/:currency'
export type AdminExplorerExchangeRateSiacoinParams = {
  currency: string
}
export type AdminExplorerExchangeRateSiacoinPayload = void
export type AdminExplorerExchangeRateSiacoinResponse = number

export const adminHostRoute = '/host/:hostkey'
export type AdminHostParams = {
  hostkey: PublicKey
}
export type AdminHostPayload = void
export type AdminHostResponse = Host

export const adminHostScanRoute = '/host/:hostkey/scan'
export type AdminHostScanParams = {
  hostkey: PublicKey
}
export type AdminHostScanPayload = void
export type AdminHostScanResponse = Host

export const adminHostResetLostSectorsRoute =
  '/host/:hostkey/lostsectors/reset'
export type AdminHostResetLostSectorsParams = {
  hostkey: PublicKey
}
export type AdminHostResetLostSectorsPayload = void
export type AdminHostResetLostSectorsResponse = void

export const adminHostsRoute = '/hosts'
export type AdminHostsSortBy =
  | 'recentUptime'
  | 'settings.protocolVersion'
  | 'settings.acceptingContracts'
  | 'settings.maxCollateral'
  | 'settings.maxContractDuration'
  | 'settings.remainingStorage'
  | 'settings.totalStorage'
  | 'settings.prices.contractPrice'
  | 'settings.prices.collateral'
  | 'settings.prices.storagePrice'
  | 'settings.prices.ingressPrice'
  | 'settings.prices.egressPrice'
  | 'settings.prices.freeSectorPrice'
export type AdminHostsParams = {
  offset?: number
  limit?: number
  usable?: boolean
  blocked?: boolean
  activecontracts?: boolean
  hostkey?: string[]
  sortby?: AdminHostsSortBy[]
  desc?: boolean[]
}
export type AdminHostsPayload = void
export type AdminHostsResponse = Host[]

export const adminHostsBlocklistRoute = '/hosts/blocklist'
export type AdminHostsBlocklistParams = {
  offset?: number
  limit?: number
}
export type AdminHostsBlocklistPayload = void
export type AdminHostsBlocklistResponse = PublicKey[]

export const adminHostsBlocklistUpdateRoute = '/hosts/blocklist'
export type AdminHostsBlocklistUpdateParams = void
export type AdminHostsBlocklistUpdatePayload = {
  hostKeys: PublicKey[]
  reasons: string[]
}
export type AdminHostsBlocklistUpdateResponse = void

export const adminHostsBlocklistDeleteRoute = '/hosts/blocklist/:hostkey'
export type AdminHostsBlocklistDeleteParams = {
  hostkey: PublicKey
}
export type AdminHostsBlocklistDeletePayload = void
export type AdminHostsBlocklistDeleteResponse = void

export const adminHostsScanRoute = '/hosts/scan'
export type AdminHostsScanParams = {
  // Scan every known host instead of only those that are due.
  force?: boolean
}
export type AdminHostsScanPayload = void
export type AdminHostsScanResponse = void

export const adminHostImportRoute = '/hosts'
export type AdminHostImportParams = void
export type AdminHostImportPayload = {
  publicKey: PublicKey
  // At most 4 addresses, and at most 2 per protocol.
  addresses: HostAddress[]
}
export type AdminHostImportResponse = Host

export const adminSettingsContractsRoute = '/settings/contracts'
export type AdminSettingsContractsParams = void
export type AdminSettingsContractsPayload = void
export type AdminSettingsContractsResponse = MaintenanceSettings

export const adminSettingsContractsUpdateRoute = '/settings/contracts'
export type AdminSettingsContractsUpdateParams = void
export type AdminSettingsContractsUpdatePayload = MaintenanceSettings
export type AdminSettingsContractsUpdateResponse = void

export const adminSettingsHostsRoute = '/settings/hosts'
export type AdminSettingsHostsParams = void
export type AdminSettingsHostsPayload = void
export type AdminSettingsHostsResponse = UsabilitySettings

export const adminSettingsHostsUpdateRoute = '/settings/hosts'
export type AdminSettingsHostsUpdateParams = void
export type AdminSettingsHostsUpdatePayload = UsabilitySettings
export type AdminSettingsHostsUpdateResponse = void

export const adminSettingsPricePinningRoute = '/settings/pricepinning'
export type AdminSettingsPricePinningParams = void
export type AdminSettingsPricePinningPayload = void
export type AdminSettingsPricePinningResponse = PinnedSettings

export const adminSettingsPricePinningUpdateRoute = '/settings/pricepinning'
export type AdminSettingsPricePinningUpdateParams = void
export type AdminSettingsPricePinningUpdatePayload = PinnedSettings
export type AdminSettingsPricePinningUpdateResponse = void

export const adminWalletRoute = '/wallet'
export type AdminWalletParams = void
export type AdminWalletPayload = void
export type AdminWalletResponse = {
  address: Address
} & WalletBalance

export const adminWalletEventsRoute = '/wallet/events'
export type AdminWalletEventsParams = {
  offset?: number
  limit?: number
}
export type AdminWalletEventsPayload = void
export type AdminWalletEventsResponse = WalletEvent[]

export const adminWalletPendingRoute = '/wallet/pending'
export type AdminWalletPendingParams = void
export type AdminWalletPendingPayload = void
export type AdminWalletPendingResponse = WalletEvent[]

export const adminWalletSendRoute = '/wallet/send'
export type AdminWalletSendParams = void
export type AdminWalletSendPayload = {
  address: Address
  amount: Currency
  subtractMinerFee: boolean
  useUnconfirmed: boolean
}
export type AdminWalletSendResponse = TransactionID

// connect

export const adminConnectKeyRoute = '/apps/connect/keys/:key'
export type AdminConnectKeyParams = {
  key: string
}
export type AdminConnectKeyPayload = void
export type AdminConnectKeyResponse = ConnectKey

export const adminConnectKeysRoute = '/apps/connect/keys'
export type AdminConnectKeysParams = {
  offset?: number
  limit?: number
  // Only return keys whose pinned data or number of apps exceeds their quota.
  exceedsquota?: boolean
}
export type AdminConnectKeysPayload = void
export type AdminConnectKeysResponse = ConnectKey[]

export const adminConnectKeyAddRoute = '/apps/connect/keys'
export type AdminConnectKeyAddParams = void
export type AdminConnectKeyAddPayload = {
  description: string
  quota: string
}
export type AdminConnectKeyAddResponse = ConnectKey

export const adminConnectKeyUpdateRoute = '/apps/connect/keys'
export type AdminConnectKeyUpdateParams = void
export type AdminConnectKeyUpdatePayload = {
  key: string
  description: string
  quota: string
}
export type AdminConnectKeyUpdateResponse = void

export const adminConnectKeyDeleteRoute = '/apps/connect/keys/:key'
export type AdminConnectKeyDeleteParams = {
  key: string
}
export type AdminConnectKeyDeletePayload = void
export type AdminConnectKeyDeleteResponse = void

// objects

export const adminObjectAccountsRoute = '/object/:objectkey/accounts'
export type AdminObjectAccountsParams = {
  objectkey: Hash256
  offset?: number
  limit?: number
}
export type AdminObjectAccountsPayload = void
export type AdminObjectAccountsResponse = ObjectAccount[]

export const adminObjectsBlocklistRoute = '/objects/blocklist'
export type AdminObjectsBlocklistParams = {
  offset?: number
  limit?: number
}
export type AdminObjectsBlocklistPayload = void
export type AdminObjectsBlocklistResponse = BlockedObject[]

export const adminObjectBlocklistEntryRoute = '/objects/blocklist/:objectkey'
export type AdminObjectBlocklistEntryParams = {
  objectkey: Hash256
}
export type AdminObjectBlocklistEntryPayload = void
export type AdminObjectBlocklistEntryResponse = BlockedObject

// Blocks the object, or updates the reason if it is already blocked.
export const adminObjectBlocklistAddRoute = '/objects/blocklist/:objectkey'
export type AdminObjectBlocklistAddParams = {
  objectkey: Hash256
}
export type AdminObjectBlocklistAddPayload = {
  reason: string
}
export type AdminObjectBlocklistAddResponse = void

export const adminObjectBlocklistRemoveRoute = '/objects/blocklist/:objectkey'
export type AdminObjectBlocklistRemoveParams = {
  objectkey: Hash256
}
export type AdminObjectBlocklistRemovePayload = void
export type AdminObjectBlocklistRemoveResponse = void

// alerts

export const adminAlertsRoute = '/alerts'
export type AdminAlertsParams = {
  offset?: number
  limit?: number
  severity?: AlertSeverity
}
export type AdminAlertsPayload = void
export type AdminAlertsResponse = Alert[]

export const adminAlertsIdRoute = '/alerts/:id'
export type AdminAlertParams = {
  id: Hash256
}
export type AdminAlertPayload = void
export type AdminAlertResponse = Alert

export const adminAlertsDismissRoute = '/alerts/dismiss'
export type AdminAlertsDismissParams = void
export type AdminAlertsDismissPayload = Hash256[]
export type AdminAlertsDismissResponse = void

// stats

export const adminStatsSectorsRoute = '/stats/sectors'
export type AdminStatsSectorsParams = void
export type AdminStatsSectorsPayload = void
export type AdminStatsSectorsResponse = {
  slabs: number
  migrated: number
  pinned: number
  unpinnable: number
  unpinned: number
  lost: number
  checked: number
  checkFailed: number
  unrecoverableSlabs: number
  stuckSlabs: number
}

export const adminStatsAccountsRoute = '/stats/accounts'
export type AdminStatsAccountsParams = void
export type AdminStatsAccountsPayload = void
export type AdminStatsAccountsResponse = {
  registered: number
  active: number
  // Active accounts funded on enough distinct hosts to be ready.
  ready: number
  // Active accounts awaiting funding on enough distinct hosts.
  pendingFunding: number
  pinnedData: number
  pinnedSize: number
}

export const adminStatsContractsRoute = '/stats/contracts'
export type AdminStatsContractsParams = void
export type AdminStatsContractsPayload = void
export type AdminStatsContractsResponse = {
  contracts: number
  badContracts: number
  renewing: number
  contractTax: Currency
  lockedAllowance: Currency
  remainingAllowance: Currency
  totalCapacity: number
  totalSize: number
}

export const adminStatsHostsRoute = '/stats/hosts'
export type AdminStatsHostsParams = void
export type AdminStatsHostsPayload = void
export type AdminStatsHostsResponse = {
  active: number
  goodForUpload: number
  totalScans: number
  failedScans: number
}

export const adminStatsConnectKeysRoute = '/stats/connectkeys'
export type AdminStatsConnectKeysParams = void
export type AdminStatsConnectKeysPayload = void
export type AdminStatsConnectKeysResponse = {
  total: number
  active: number
  quotas: {
    quota: string
    total: number
    active: number
  }[]
}

// quotas

export const adminQuotasRoute = '/quotas'
export type AdminQuotasParams = {
  offset?: number
  limit?: number
}
export type AdminQuotasPayload = void
export type AdminQuotasResponse = Quota[]

export const adminQuotaRoute = '/quotas/:key'
export type AdminQuotaParams = {
  key: string
}
export type AdminQuotaPayload = void
export type AdminQuotaResponse = Quota

export const adminQuotaUpdateRoute = '/quotas/:key'
export type AdminQuotaUpdateParams = {
  key: string
}
export type AdminQuotaUpdatePayload = PutQuotaRequest
export type AdminQuotaUpdateResponse = void

export const adminQuotaDeleteRoute = '/quotas/:key'
export type AdminQuotaDeleteParams = {
  key: string
}
export type AdminQuotaDeletePayload = void
export type AdminQuotaDeleteResponse = void
