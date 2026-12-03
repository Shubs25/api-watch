package com.apiwatch.analytics.service;


import org.springframework.stereotype.Service;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.time.LocalDateTime;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.time.ZonedDateTime;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class SseEmitterService {
    private final ConcurrentHashMap<String, SseEmitter> emitters = new ConcurrentHashMap<>();

    public SseEmitter registerClient() {
        String clientId = UUID.randomUUID().toString();

        SseEmitter emitter = new SseEmitter(10*60*1000L);

        emitters.put(clientId, emitter);

        emitter.onCompletion(() -> emitters.remove(clientId));

        emitter.onTimeout(() -> emitters.remove(clientId));

        emitter.onError((e) -> emitters.remove(clientId));

        return emitter;
    }

    public void broadcast(String eventName, Object data) {
        emitters.forEach((clientId, emitter) -> {
            try {
                emitter.send(
                        SseEmitter.event()
                                .id(UUID.randomUUID().toString())
                                .name(eventName)
                                .data(data)
                );
            } catch (Exception e) {
                emitters.remove(clientId);
                emitter.completeWithError(e);
            }
        });
    }

    public int getConnectedClientCount() {
        return emitters.size();
    }

    public void ping() {
        broadcast("[PING]", "ping@" + OffsetDateTime.now(ZoneOffset.UTC));
    }

}
