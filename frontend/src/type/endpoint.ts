import type { HealthCheck } from './healthCheck'

export type Endpoint = {
  id: string
  name: string
  url: string
  method: string
  interval: number
  timeout: number
  active: boolean
  createdAt: string
  updatedAt: string
}


export type EndpointWithHealth = Endpoint & {
  health: HealthCheck | null
}
