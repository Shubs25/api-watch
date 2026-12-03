import type { sseStore as sseStoreType } from "../type/sseStore";


function sseConsumer(sseEndpoint: string, [sseStore, updateSseStore]: [sseStoreType, React.Dispatch<React.SetStateAction<sseStoreType>>]) {
    const sse = new EventSource(sseEndpoint);

    sse.onerror = () => {
        sse.close();
    };

    sse.addEventListener('immediate-health-check', (event: MessageEvent) => {
        try {
            const eventBodyJson = JSON.parse(event.data);

            updateSseStore((prevStore) => ({
                count: prevStore.count + 1,
                events: {
                    ...prevStore.events,
                    [eventBodyJson.endpointId]: eventBodyJson,
                },
            }));
        } catch (error) {
            console.error('Failed to parse immediate-health-check event:', error);
        }
    });

    sse.addEventListener('[PING]', (event) => {
        console.log(JSON.parse(event.data));
    });

    return sse;
};

export default sseConsumer;
