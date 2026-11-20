import {
  Currency,
  FileContractID,
  Hash256,
  PublicKey,
} from '@siafoundation/types'

export type WalletBalance = {
  confirmed: Currency
  unconfirmed: Currency
  spendable: Currency
  immature: Currency
}

// ContractState describes the current state of the contract on the network.
// - pending: the contract has not yet been seen on-chain
// - active: the contract was mined on-chain
// - resolved: the contract has been renewed or a valid storage proof has been submitted
// - expired: the contract has expired without a valid storage proof
// - rejected: the contract didn't make it into a block
export type ContractState =
  | 'pending'
  | 'active'
  | 'resolved'
  | 'expired'
  | 'rejected'

// ContractSpending describes the spending of a contract. Every time
// contract funds are moved from the indexer to a host, the spending is
// recorded.
export type ContractSpending = {
  appendSector: Currency
  freeSector: Currency
  fundAccount: Currency
  sectorRoots: Currency
}

export type Contract = {
  id: FileContractID
  hostKey: PublicKey
  formation: string
  renewedFrom: FileContractID
  nextPrune: string
  lastBroadcastAttempt: string
  revisionNumber: number
  proofHeight: number
  expirationHeight: number
  capacity: number
  size: number
  initialAllowance: Currency
  remainingAllowance: Currency
  totalCollateral: Currency
  renewedTo: FileContractID
  usedCollateral: Currency
  contractPrice: Currency
  minerFee: Currency
  good: boolean
  state: ContractState
  spending: ContractSpending
}

export type Pin = number

export type MaintenanceSettings = {
  enabled: boolean
  period: number
  renewWindow: number
  wantedContracts: number
}

export type UsabilitySettings = {
  maxEgressPrice: Currency
  maxIngressPrice: Currency
  maxStoragePrice: Currency
  minCollateral: Currency
  minProtocolVersion: `v${number}.${number}.${number}`
}

export type PinnedSettings = {
  currency: string
  maxEgressPrice: Pin
  maxIngressPrice: Pin
  maxStoragePrice: Pin
  minCollateral: Pin
}

export type ConnectKey = {
  key: string
  description: string
  quota: string
  remainingUses: number
  dateCreated: string
  lastUpdated: string
  lastUsed: string
  pinnedData: number
  pinnedSize: number
}

export type Quota = {
  key: string
  description: string
  maxPinnedData: number
  totalUses: number
  fundTargetBytes: number
}

export type PutQuotaRequest = {
  description: string
  maxPinnedData: number
  totalUses: number
  fundTargetBytes: number
}

export type AlertSeverity = 'info' | 'warning' | 'error' | 'critical'

export type Alert = {
  id: Hash256
  severity: AlertSeverity
  message: string
  data?: Record<string, unknown>
  timestamp: string
}

export type AppMeta = {
  id: Hash256
  name: string
  description: string
  logoURL: string
  serviceURL: string
}

export type Account = {
  accountKey: PublicKey
  connectKey: string
  maxPinnedData: number
  quotaMaxPinnedData: number
  connectKeyPinnedData: number
  pinnedData: number
  pinnedSize: number
  ready: boolean
  app: AppMeta
  lastUsed: string
}

export type BlockedObject = {
  key: Hash256
  reason: string
  createdAt: string
}

export type ObjectAccount = {
  accountKey: PublicKey
  connectKey: string
  // Set when the object is pinned through a space, accountKey is then the
  // space's owner.
  spaceKey?: PublicKey
}
