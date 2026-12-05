import { useEffect, useState } from "react";
import type { EndpointWithHealth } from "../type/endpoint"
import { triggerHealthCheck } from '../services/endpointService'
import { toast } from 'sonner';


type TableRowProps = {
    endpoint: EndpointWithHealth,
    key_: String,
    sseHandlers: any[]
}

function TableRow({ endpoint, key_, sseHandlers }: TableRowProps) {
    const healthStatus = endpoint.health?.status

    const [loadingForCheckNow, setloadingForCheckNow] = useState(false);
    const [status, setStatus] = useState(healthStatus === 'STATUS_UP'
        ? 'UP'
        : healthStatus === 'STATUS_DOWN'
            ? 'DOWN'
            : 'Unknown'
    );
    const [responseTime, setResponseTime] = useState(
        endpoint.health
            ? `${endpoint.health.responseTimeMs} ms`
            : '--'
    );
    const [lastChecked, setLastChecked] = useState(
        endpoint.health
            ? new Date(endpoint.health.checkedAt).toLocaleString()
            : 'Never'
    );
    const [error, setError] = useState<string | null>(null);
    const [sseStore, updateSseStore] = sseHandlers;

    useEffect(() => {
        const latestEvent = sseStore.events?.[endpoint.id];
        if (!latestEvent) return;
        setStatus(
            latestEvent.status === 'STATUS_UP'
                ? 'UP'
                : latestEvent.status === 'STATUS_DOWN'
                    ? 'DOWN'
                    : 'Unknown'
        );

        setResponseTime(
            latestEvent.responseTimeMs ? latestEvent.status === 'STATUS_DOWN'? '--': `${latestEvent.responseTimeMs} ms` : '--'
        );

        setLastChecked(
            latestEvent.checkedAt
                ? new Date(latestEvent.checkedAt).toLocaleString()
                : 'Never'
        );
        setloadingForCheckNow(false);
        toast.success('Checked Successfully!')
    }, [sseStore.events?.[endpoint.id]]);

    // function handleImmediateCheck() {
    //     const latestStatus = sseStore.events?.[endpoint.id]?.status;
    //     const latestResponseTime = sseStore.events?.[endpoint.id]?.responseTimeMs;
    //     const latestLastChecked = sseStore.events?.[endpoint.id]?.checkedAt;

    //     setStatus(latestStatus === 'STATUS_UP'
    //         ? 'UP'
    //         : latestStatus === 'STATUS_DOWN'
    //             ? 'DOWN'
    //             : 'Unknown'
    //     );

    //     setResponseTime(latestResponseTime
    //         ? `${latestResponseTime} ms`
    //         : '--');

    //     setLastChecked(latestLastChecked
    //         ? new Date(latestLastChecked).toLocaleString()
    //         : 'Never');
    // }


    async function handleCheck(endpointId: string, immediate: boolean = false) {
        try {
            setloadingForCheckNow(true);
            await triggerHealthCheck(endpointId);
            // if (immediate)
            //     handleImmediateCheck();

        } catch (err) {
            // setError(
            //     err instanceof Error
            //         ? err.message
            //         : 'Failed to trigger health check.'
            // );
            toast.error('Something went wrong!')
            setloadingForCheckNow(false);
        } finally {
            // setloadingForCheckNow(false);
        }
    }


    if (error)
        return (
            <p className="text-rose-400">{error}</p>
        )

    return (
        <tr className="hover:bg-slate-800/30 transition-colors">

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
                    {status}
                </span>
            </td>

            <td className="px-6 py-4 text-sm text-slate-300">
                {responseTime}
            </td>

            <td className="px-6 py-4 text-sm text-slate-400">
                {lastChecked}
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
                    onClick={() => handleCheck(endpoint.id, true)}
                    disabled={!endpoint.active || loadingForCheckNow}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium
                                                    bg-indigo-500/10 text-indigo-400
                                                    hover:bg-indigo-500/20
                                                    disabled:opacity-40 disabled:cursor-not-allowed 
                                                    cursor-pointer 
                                                `}
                >
                    {
                        loadingForCheckNow ?
                            (<svg className="h-5 w-5 animate-spin text-blue-600" xmlns="http://w3.org" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            ) : ("Check")
                    }

                </button>
            </td>

        </tr>
    )
}

export default TableRow;
