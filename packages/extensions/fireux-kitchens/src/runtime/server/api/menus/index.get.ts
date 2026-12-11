import { getQuery } from 'h3'
import { defineLiveProjection } from 'fireux-core/runtime/server/utils/live-projection'

import { readMenuDirectoryPage } from '../../../menu/server/index/read'

export default defineLiveProjection({
  access: 'public',
  read: (event, sources) => {
    const query = getQuery(event)
    return readMenuDirectoryPage({
      kitchenSlug: query.kitchenSlug,
      search: query.search,
      itemId: query.itemId,
      cursor: query.cursor,
      limit: query.limit,
      sources,
    })
  },
})
