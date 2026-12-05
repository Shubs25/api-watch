import { useEffect, useState } from 'react'
import EndpointTable from '../components/EndpointTable'
import { getEndpoints } from '../services/endpointService'
import { getLatestHealthCheck } from '../services/analyticsService'
import type { EndpointWithHealth } from '../type/endpoint'
import SummaryCard from '../components/SummaryCard'

// dashboard imports to go here

type DashboardProps = {
  refreshTrigger: number
}

function Dashboard({ refreshTrigger }: DashboardProps) {
  const [endpoints, setEndpoints] = useState<EndpointWithHealth[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)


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

      <h2>At a glance</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <SummaryCard title={"Total Endpoints"} value={totalEndpoints} description={"Total Registered Endpoints"} accent={"emerald"}/>
        <SummaryCard title={"Up Endpoints"} value={upEndpoints} description={"Endpoints that are enabled for monitoring and responding"} accent={"emerald"}/>
        <SummaryCard title={"Down Endpoints"} value={downEndpoints} description={"Endpoints that are not responding/down"} accent={"rose"}/>
        <SummaryCard title={"Inactive"} value={inactiveEndpoints} description={"Endpoints that are not enabled for monitoring"} accent={"slate"}/>
      </div>

      {loading ? (
        <p className="text-slate-400">Loading dashboard...</p>
      ) : error ? (
        <p className="text-rose-400">{error}</p>
      ) : (
        <EndpointTable endpoints={endpoints} />
      )}
    </div>
  )
}

export default Dashboard