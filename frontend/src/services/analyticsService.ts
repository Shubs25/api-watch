import type { HealthCheck } from '../type/healthCheck'

const ANALYTICS_API_URL =
  import.meta.env.VITE_ANALYTICS_API_BASE_URL

export async function getLatestHealthCheck(
  endpointId: string
): Promise<HealthCheck | null> {
  console.log('Fetching health for:', endpointId)
  const response = await fetch(
    `${ANALYTICS_API_URL}/api/endpoints/${endpointId}/health`
  )

  if (response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw new Error(
      `Failed to fetch health check (${response.status})`
    )
  }

  // return response.json()
  const body = await response.text()

console.log('Endpoint:', endpointId)
console.log('Body length:', body.length)
console.log('Raw body:', JSON.stringify(body))

return body ? JSON.parse(body) as HealthCheck : null
}
