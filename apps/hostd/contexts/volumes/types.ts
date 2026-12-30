import { VolumeStatus } from '@siafoundation/hostd-types'
import BigNumber from 'bignumber.js'

export type VolumeData = {
  id: string
  // numeric copy of id used for sorting, so that 2 sorts before 10
  sortId: number
  localPath: string
  usedSectors: number
  totalSectors: number
  usedBytes: number
  totalBytes: number
  readOnly: boolean
  available: boolean
  status: VolumeStatus
  failedReads: BigNumber
  failedWrites: BigNumber
  successfulReads: BigNumber
  successfulWrites: BigNumber
  errors: string[]
}

export type TableColumnId =
  | 'actions'
  | 'id'
  | 'path'
  | 'storage'
  | 'available'
  | 'readOnly'
  | 'successfulReads'
  | 'successfulWrites'
  | 'failedReads'
  | 'failedWrites'

export const columnsDefaultVisible: TableColumnId[] = [
  'actions',
  'id',
  'path',
  'storage',
  'available',
  'readOnly',
  'successfulReads',
  'successfulWrites',
  'failedReads',
  'failedWrites',
]
