import { useState } from 'react';
import type { Endpoint, EndpointWithHealth } from '../type/endpoint'

// type Endpoint = {
//     id: string
//     name: string
//     url: string
//     method: string
//     status: 'UP' | 'DOWN'
//     responseTime: number | null
//     lastChecked: string
// }

type EndpointTableProps = {
    endpoints: EndpointWithHealth[],
    onCheck: (endpointId: string) => Promise<void>,
    isCheckNowLoading: boolean
}

// const mockEndpoints: EndpointWithHealth[] = [
//     {
//         id: '1',
//         name: 'Payment API',
//         url: 'https://api.example.com/payments',
//         method: 'GET',
//         status: 'UP',
//         responseTime: 124,
//         lastChecked: 'Just now',
//     },
//     {
//         id: '2',
//         name: 'User Service',
//         url: 'https://users.example.com',
//         method: 'GET',
//         status: 'DOWN',
//         responseTime: null,
//         lastChecked: '30 seconds ago',
//     },
//     {
//         id: '3',
//         name: 'Authentication API',
//         url: 'https://auth.example.com',
//         method: 'GET',
//         status: 'UP',
//         responseTime: 86,
//         lastChecked: 'Just now',
//     },
// ]

function EndpointTable({ endpoints, onCheck, isCheckNowLoading }: EndpointTableProps) {
    return (
        <div className="mt-10 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">

            <div className="p-6 border-b border-slate-800">
                <h3 className="text-lg font-semibold text-white">
                    Monitored Endpoints
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                    Current health of your registered endpoints.
                </p>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-slate-800/40 text-xs uppercase text-slate-500">
                        <tr>
                            <th className="px-6 py-4 font-medium">Endpoint</th>
                            <th className="px-6 py-4 font-medium">Method</th>
                            <th className="px-6 py-4 font-medium">Status</th>
                            <th className="px-6 py-4 font-medium">Response Time</th>
                            <th className="px-6 py-4 font-medium">Last Checked</th>
                            <th className="px-6 py-4 font-medium">Active/Inactive</th>
                            <th className="px-6 py-4 font-medium">Action</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-800">
                        {endpoints.map((endpoint) => {
                            const healthStatus = endpoint.health?.status

                            const statusLabel =
                                healthStatus === 'STATUS_UP'
                                    ? 'UP'
                                    : healthStatus === 'STATUS_DOWN'
                                        ? 'DOWN'
                                        : 'Unknown'

                            return (
                                <tr key={endpoint.id} className="hover:bg-slate-800/30 transition-colors">

                                    <td className="px-6 py-4">
                                        <p className="text-sm font-medium text-white">
                                            {endpoint.name}
                                        </p>
                                        <p className="text-xs text-slate-500 mt-1">
                                            {endpoint.url}
                                        </p>
                                    </td>

                                    <td className="px-6 py-4">
                                        <span className="text-xs font-medium text-slate-300 bg-slate-800 px-2 py-1 rounded">
                                            {endpoint.method}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4">
                                        <span
                                            className={`text-xs font-medium px-2.5 py-1 rounded-full ${healthStatus === 'STATUS_UP'
                                                ? 'text-emerald-400 bg-emerald-500/10'
                                                : healthStatus === 'STATUS_DOWN'
                                                    ? 'text-rose-400 bg-rose-500/10'
                                                    : 'text-slate-400 bg-slate-700/50'
                                                }`}
                                        >
                                            {statusLabel}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4 text-sm text-slate-300">
                                        {endpoint.health
                                            ? `${endpoint.health.responseTimeMs} ms`
                                            : '--'}
                                    </td>

                                    <td className="px-6 py-4 text-sm text-slate-400">
                                        {endpoint.health
                                            ? new Date(endpoint.health.checkedAt).toLocaleString()
                                            : 'Never'}
                                    </td>

                                    <td className="px-6 py-4 text-sm text-slate-400">
                                        <span
                                            className={`px-2.5 py-1 rounded-full text-xs font-medium ${endpoint.active
                                                ? 'bg-emerald-500/10 text-emerald-400'
                                                : 'bg-slate-700/50 text-slate-400'
                                                }`}
                                        >
                                            {endpoint.active ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4 text-sm text-slate-400">
                                        <button
                                            onClick={() => onCheck(endpoint.id)}
                                            disabled={!endpoint.active || isCheckNowLoading}
                                            className={`px-3 py-1.5 rounded-lg text-xs font-medium
                                                    bg-indigo-500/10 text-indigo-400
                                                    hover:bg-indigo-500/20
                                                    disabled:opacity-40 disabled:cursor-not-allowed 
                                                    cursor-pointer 
                                                `}
                                        >
                                            {
                                                isCheckNowLoading?
                                                (<svg className="h-5 w-5 animate-spin text-blue-600" xmlns="http://w3.org" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                    </svg>
                                                ): ("Check")
                                            }
                                            
                                        </button>
                                    </td>

                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default EndpointTable