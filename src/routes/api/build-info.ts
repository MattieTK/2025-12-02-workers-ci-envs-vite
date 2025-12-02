import { json } from '@tanstack/react-start'
import { createAPIFileRoute } from '@tanstack/react-start/api'

export const APIRoute = createAPIFileRoute('/api/build-info')({
  GET: () => {
    return json({
      commit: __COMMIT_SHA__,
      branch: __BRANCH__,
      buildTime: __BUILD_TIME__,
    })
  },
})
