import {
  Button,
  Skeleton,
  Text,
  ValueCopyable,
} from '@siafoundation/design-system'
import { type useAdminObjectAccounts } from '@siafoundation/indexd-react'
import { CaretLeft16, CaretRight16 } from '@siafoundation/react-icons'
import { routes } from '../../../config/routes'
import { InfoRow } from '../PanelInfoRow'

export const objectAccountsLimit = 20

// The accounts that pinned the object. The panel owns the request, since it
// also uses the 404 to tell whether the object exists. It requests one more
// than the page size to tell whether there is a next page.
//
// An account can appear more than once, once for a direct pin and once for
// each space it owns that holds the object.
export function ObjectAccounts({
  accounts,
  offset,
  setOffset,
}: {
  accounts: ReturnType<typeof useAdminObjectAccounts>
  offset: number
  setOffset: (offset: number) => void
}) {
  if (accounts.error) {
    return <Text color="subtle">Error loading accounts.</Text>
  }
  if (!accounts.data) {
    return <Skeleton className="h-5 w-full" />
  }
  if (accounts.data.length === 0 && offset === 0) {
    return <Text color="subtle">No accounts have pinned this object.</Text>
  }
  const page = accounts.data.slice(0, objectAccountsLimit)
  const hasNext = accounts.data.length > objectAccountsLimit
  return (
    <div className="flex flex-col gap-2">
      {page.map((account) => (
        <div
          key={`${account.accountKey}:${account.spaceKey ?? ''}`}
          className="flex flex-col gap-1"
          data-testid="objectAccount"
        >
          <ValueCopyable
            value={account.accountKey}
            label="account"
            maxLength={30}
            href={`${routes.accounts.index}?${new URLSearchParams({
              accountsPanelId: account.accountKey,
            }).toString()}`}
          />
          <InfoRow
            label="Connect key"
            value={
              <ValueCopyable
                value={account.connectKey}
                label="connect key"
                maxLength={20}
              />
            }
          />
          {account.spaceKey ? (
            <InfoRow
              label="Space key"
              value={
                <ValueCopyable
                  value={account.spaceKey}
                  label="space key"
                  maxLength={20}
                />
              }
            />
          ) : null}
        </div>
      ))}
      {offset > 0 || hasNext ? (
        <div className="flex items-center justify-between">
          <Button
            aria-label="previous accounts"
            size="small"
            disabled={offset === 0}
            onClick={() => setOffset(Math.max(offset - objectAccountsLimit, 0))}
          >
            <CaretLeft16 />
          </Button>
          <Text size="12" color="subtle">
            {offset + 1} - {offset + page.length}
          </Text>
          <Button
            aria-label="next accounts"
            size="small"
            disabled={!hasNext}
            onClick={() => setOffset(offset + objectAccountsLimit)}
          >
            <CaretRight16 />
          </Button>
        </div>
      ) : null}
    </div>
  )
}
