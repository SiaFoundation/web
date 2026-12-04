import { Admin } from '@siafoundation/indexd-js'
import { ClusterNodeIndexd } from '@siafoundation/clusterd'

// An admin API client for setting up state the UI can't create.
export function getAdmin(indexdNode: ClusterNodeIndexd) {
  return Admin({
    api: `${indexdNode.apiAddress}/api`,
    password: indexdNode.password,
  })
}
