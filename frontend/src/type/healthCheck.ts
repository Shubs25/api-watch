export type HealthCheck = {
  endpointId: string
  checkedAt: string
  responseTimeMs: number
  status: 'STATUS_UP' | 'STATUS_DOWN'
}
