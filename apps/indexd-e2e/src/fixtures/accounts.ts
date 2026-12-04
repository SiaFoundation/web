import { randomBytes } from 'crypto'
import { ClusterNodeIndexd } from '@siafoundation/clusterd'
import { step } from '@siafoundation/e2e'
import { AppMeta } from '@siafoundation/indexd-types'
import { getAdmin } from './admin'

// Accounts cannot be created from the UI, they are registered by apps. This
// registers an app account through the admin API the same way an app would,
// creating a connect key for it on the given quota unless one is passed.
export const registerAccount = step(
  'register account',
  async ({
    indexdNode,
    quota = 'default',
    connectKey,
    connectKeyDescription = 'e2e key',
    app = {
      name: 'E2E App',
      description: 'E2E app description',
      logoURL: 'https://example.com/logo.png',
      serviceURL: 'https://example.com',
    },
  }: {
    indexdNode: ClusterNodeIndexd
    quota?: string
    connectKey?: string
    connectKeyDescription?: string
    app?: Omit<AppMeta, 'id'>
  }) => {
    const admin = getAdmin(indexdNode)
    if (!connectKey) {
      const response = await admin.connectKeyAdd({
        data: { description: connectKeyDescription, quota },
      })
      connectKey = response.data.key
    }
    const accountKey = `ed25519:${randomBytes(32).toString('hex')}`
    // The register route is not yet part of the indexd-js admin client.
    await admin.axios.post('/apps/register', {
      connectKey,
      appKey: accountKey,
      meta: { id: randomBytes(32).toString('hex'), ...app },
    })
    return { accountKey, connectKey }
  },
)
