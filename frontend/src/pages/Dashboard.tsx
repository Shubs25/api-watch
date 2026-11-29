import { useEffect, useState } from 'react'
import EndpointTable from '../components/EndpointTable'
import { getEndpoints, triggerHealthCheck } from '../services/endpointService'
import { getLatestHealthCheck } from '../services/analyticsService'
import type { EndpointWithHealth } from '../type/endpoint'

// dashboard imports to go here

type DashboardProps = {
  refreshTrigger: number
}

function Dashboard({ refreshTrigger }: DashboardProps) {
  const [endpoints, setEndpoints] = useState<EndpointWithHealth[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [loadingForCheckNow, setloadingForCheckNow] = useState(false);

  async function loadEndpoints() {
    try {
      setLoading(true)
      setError(null)

      const endpointData = await getEndpoints()

      const endpointsWithHealth: EndpointWithHealth[] =
        await Promise.all(
          endpointData.map(async endpoint => {
            const health = await getLatestHealthCheck(endpoint.id)

            return {
              ...endpoint,
              health,
            }
          })
        )

      setEndpoints(endpointsWithHealth)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to load dashboard data.'
      )
    } finally {
      setLoading(false)
    }
  }

  async function handleCheck(endpointId: string) {
    try {
      setloadingForCheckNow(true)
        await triggerHealthCheck(endpointId)
    } catch (err) {
        setError(
            err instanceof Error
                ? err.message
                : 'Failed to trigger health check.'
        )
    } finally {
      setloadingForCheckNow(false);
    }
}

  useEffect(() => {
    loadEndpoints()
  }, [refreshTrigger])

  const totalEndpoints = endpoints.length
  const activeEndpoints = endpoints.filter(e => e.active).length
  const inactiveEndpoints = totalEndpoints - activeEndpoints

  const upEndpoints = endpoints.filter(
    e => e.health?.status === 'STATUS_UP'
  ).length

  const downEndpoints = endpoints.filter(
    e => e.health?.status === 'STATUS_DOWN'
  ).length

  return (
    <div className="p-8 space-y-8">

      {/* Dash heading */}

      {/* SummaryCard layout. - need to use the calculated values above. */}

      {loading ? (
        <p className="text-slate-400">Loading dashboard...</p>
      ) : error ? (
        <p className="text-rose-400">{error}</p>
      ) : (
        <EndpointTable endpoints={endpoints} onCheck={handleCheck} isCheckNowLoading={loadingForCheckNow} />
      )}
    </div>
  )
}

export default Dashboard