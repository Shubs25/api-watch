import { useEffect, useState } from 'react';
import type { Endpoint, EndpointWithHealth } from '../type/endpoint';
import TableRow from './TableRow'
import sseConsumer from '../services/SseConsumerService';
import type { sseStore as sseStoreType } from "../type/sseStore";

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

const ANALYTICS_API_BASE_URL = import.meta.env.VITE_ANALYTICS_API_BASE_URL

function EndpointTable({ endpoints }: EndpointTableProps) {

    useEffect(() => {
        const sse = sseConsumer(ANALYTICS_API_BASE_URL + '/api/events/health-checks', [sseStore, updateSseStore]);
        return () => sse.close();
    }, []);

    const [sseStore, updateSseStore] = useState<sseStoreType>(
    {
        count: 0,
        events: {}
    }
);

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
                            return <TableRow endpoint={endpoint} key={endpoint.id} key_={endpoint.id} sseHandlers={[sseStore, updateSseStore]}/>
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default EndpointTable