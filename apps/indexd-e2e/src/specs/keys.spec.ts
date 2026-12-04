import { test, expect } from '@playwright/test'
import { fillSelectInputByName, fillTextInputByName } from '@siafoundation/e2e'
import { afterTest, beforeTest, getIndexdNode } from '../fixtures/beforeTest'
import { navigateToKeys, navigateToQuotas } from '../fixtures/navigate'
import { createKey } from '../fixtures/keys'
import { createQuota, e2eQuota, setQuota } from '../fixtures/quotas'
import { registerAccount } from '../fixtures/accounts'
import {
  closeSidePanel,
  confirmDialog,
  failSidePanelSave,
  getRow,
  openRow,
  saveSidePanel,
  selectRow,
  setColumnFilter,
} from '../fixtures/table'

test.beforeEach(async ({ page }) => {
  await beforeTest(page)
})

test.afterEach(async () => {
  await afterTest()
})

test('create a connect key', async ({ page }) => {
  await navigateToKeys(page)
  await createKey(page, { description: 'E2E key', quota: 'default' })

  const row = getRow(page, 'E2E key')
  await expect(row.getByRole('cell', { name: 'default' })).toBeVisible()
  // Remaining uses start at the quota's total uses.
  await expect(row.getByRole('cell', { name: '5', exact: true })).toBeVisible()
})

test('edit a connect key', async ({ page }) => {
  await navigateToQuotas(page)
  await createQuota(page, e2eQuota)
  await navigateToKeys(page)
  await createKey(page, { description: 'E2E key', quota: 'default' })

  await openRow(page, 'E2E key')
  await fillSelectInputByName(page, 'quota', 'e2e-quota')
  await fillTextInputByName(page, 'description', 'Edited key')
  await saveSidePanel(page, 'description')
  await expect(page.getByText('Key updated')).toBeVisible()

  // The changes persist across a reload.
  await page.reload()
  const row = getRow(page, 'Edited key')
  await expect(row.getByRole('cell', { name: 'e2e-quota' })).toBeVisible()
})

test('reassign the quota of multiple connect keys', async ({ page }) => {
  await navigateToQuotas(page)
  await createQuota(page, e2eQuota)
  await navigateToKeys(page)
  await createKey(page, { description: 'E2E key 1', quota: 'default' })
  await createKey(page, { description: 'E2E key 2', quota: 'default' })
  await closeSidePanel(page)

  await selectRow(page, 'E2E key 1')
  await selectRow(page, 'E2E key 2')
  await expect(page.getByText('Selected keys (2)')).toBeVisible()
  await page.getByRole('button', { name: 'Reassign quota' }).click()
  const dialog = page.getByRole('dialog', { name: 'Reassign quota' })
  await fillSelectInputByName(page, 'quota', 'e2e-quota')
  await dialog.getByRole('button', { name: 'Reassign quota' }).click()
  await expect(
    page.getByText('Reassigned 2 keys to quota "e2e-quota"'),
  ).toBeVisible()

  for (const description of ['E2E key 1', 'E2E key 2']) {
    await expect(
      getRow(page, description).getByRole('cell', { name: 'e2e-quota' }),
    ).toBeVisible()
  }
})

test('delete a connect key', async ({ page }) => {
  await navigateToKeys(page)
  await createKey(page, { description: 'E2E key', quota: 'default' })
  await closeSidePanel(page)

  await selectRow(page, 'E2E key')
  await page.getByRole('button', { name: 'Delete', exact: true }).click()
  await confirmDialog(page, 'Delete')
  await expect(page.getByText('Deleted 1 key')).toBeVisible()
  await expect(getRow(page, 'E2E key')).toBeHidden()
  await expect(page.getByText('There are no keys yet.')).toBeVisible()
})

test('keep the changes when saving a connect key fails', async ({ page }) => {
  await navigateToKeys(page)
  await createKey(page, { description: 'E2E key', quota: 'default' })
  await openRow(page, 'E2E key')
  await fillTextInputByName(page, 'description', 'Edited key')

  const restore = await failSidePanelSave(page, {
    method: 'PUT',
    path: /^\/api\/apps\/connect\/keys$/,
  })
  await saveSidePanel(page, 'description')
  await expect(page.getByText('Error saving key')).toBeVisible()
  // The edit is still there and still counts as a change to save.
  await expect(page.locator('input[name=description]')).toHaveValue(
    'Edited key',
  )
  await expect(page.getByText('1 change')).toBeVisible()

  // Saving again works once the API does.
  await restore()
  await saveSidePanel(page, 'description')
  await expect(page.getByText('Key updated')).toBeVisible()
  await expect(page.getByText('1 change')).toBeHidden()
  await expect(getRow(page, 'Edited key')).toBeVisible()
})

test('filter the connect keys that exceed their quota', async ({ page }) => {
  const indexdNode = getIndexdNode()
  const quota = {
    description: 'Two apps',
    maxPinnedData: 1e9,
    totalUses: 2,
    fundTargetBytes: 1e9,
  }
  await setQuota(indexdNode, 'two-apps', quota)
  const { connectKey } = await registerAccount({
    indexdNode,
    quota: 'two-apps',
    connectKeyDescription: 'Over key',
  })
  await registerAccount({ indexdNode, connectKey })
  // Lowering the quota leaves the key with more apps than it allows.
  await setQuota(indexdNode, 'two-apps', { ...quota, totalUses: 1 })
  await registerAccount({ indexdNode, connectKeyDescription: 'Under key' })

  await navigateToKeys(page)
  await expect(getRow(page, 'Over key')).toBeVisible()
  await expect(getRow(page, 'Under key')).toBeVisible()

  // The table shows skeleton rows while loading, so wait for the filtered
  // keys before checking which rows are left.
  const filtered = page.waitForResponse(
    /\/api\/apps\/connect\/keys\?.*exceedsquota=true/,
  )
  await setColumnFilter(page, 'Quota', 'Exceeds quota')
  await filtered
  await expect(getRow(page, 'Over key')).toBeVisible()
  await expect(getRow(page, 'Under key')).toBeHidden()

  await setColumnFilter(page, 'Quota', 'All')
  await expect(getRow(page, 'Under key')).toBeVisible()
  await expect(getRow(page, 'Over key')).toBeVisible()
})
