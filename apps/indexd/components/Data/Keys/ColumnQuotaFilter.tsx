import { Select } from '@siafoundation/design-system'
import { useKeysParams } from './useKeysParams'

// indexd can only filter to the keys that exceed their quota, so the filter
// is either on or off.
export function ColumnQuotaFilter() {
  const { columnFilters, setColumnFilters } = useKeysParams()
  const exceedsQuota =
    columnFilters.find((f) => f.id === 'quota')?.value === true

  return (
    <Select
      aria-label="quota filter"
      value={exceedsQuota ? 'exceeds' : ''}
      onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
        const exceeds = e.target.value === 'exceeds'
        setColumnFilters((filters) => [
          ...filters.filter((f) => f.id !== 'quota'),
          ...(exceeds ? [{ id: 'quota', value: true }] : []),
        ])
      }}
    >
      <option value="">All</option>
      <option value="exceeds">Exceeds quota</option>
    </Select>
  )
}
