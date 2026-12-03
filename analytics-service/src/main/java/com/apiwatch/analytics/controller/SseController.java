package com.apiwatch.analytics.controller;


import com.apiwatch.analytics.dto.HealthCheckResponseDTO;
import com.apiwatch.analytics.service.SseEmitterService;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.util.Map;

@RestController
@RequestMapping("/api/events")
@CrossOrigin(originPatterns = "http://localhost:*", allowedHeaders = "*")
public class SseController {

    private record SimpleApiMessage(String message) {}

    private final SseEmitterService sseEmitterService;

    public SseController(SseEmitterService sseEmitterService) {
        this.sseEmitterService = sseEmitterService;
    }

    @GetMapping(value = "/health-checks", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public ResponseEntity<SseEmitter> healthChecks() {
        return ResponseEntity.status(HttpStatus.OK).body(sseEmitterService.registerClient());
    }

    @PostMapping("/ping")
    public ResponseEntity<Object> ping() {
        try  {
            sseEmitterService.ping();
            return ResponseEntity.ok(new SimpleApiMessage("PONG"));
        } catch (Exception ex) {
            return  ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(ex);
        }
    }
}
