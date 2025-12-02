import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/build-info')({ component: BuildInfo })

function BuildInfo() {
  return (
    <pre>{JSON.stringify({ commit: __COMMIT_SHA__, branch: __BRANCH__, buildTime: __BUILD_TIME__ }, null, 2)}</pre>
  )
}
