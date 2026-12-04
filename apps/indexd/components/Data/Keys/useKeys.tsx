import { useAdminConnectKeys } from '@siafoundation/indexd-react'
import { useKeysParams } from './useKeysParams'
import { transformDownData } from '../../../lib/connectKey'
import { useRemoteDataset } from '@siafoundation/design-system'
import { useMemo } from 'react'
import { AdminConnectKeysParams } from '@siafoundation/indexd-types'

export function useKeys() {
  const { limit, offset, columnFilters } = useKeysParams()
  const params = useMemo(() => {
    const params: AdminConnectKeysParams = { limit, offset }
    if (columnFilters.find((f) => f.id === 'quota')?.value === true) {
      params.exceedsquota = true
    }
    return params
  }, [columnFilters, limit, offset])
  const keys = useAdminConnectKeys({ params })
  return useRemoteDataset(
    {
      keys,
    },
    ({ keys }) => keys.map(transformDownData),
    {
      offset,
      filters: columnFilters,
    },
  )
}
