package com.apiwatch.analytics.consumer;


import com.apiwatch.analytics.constants.RabbitMQConstants;
import com.apiwatch.analytics.entity.HealthCheckEntity;
import com.apiwatch.analytics.service.HealthCheckService;
import com.apiwatch.analytics.service.SseEmitterService;
import com.apiwatch.contracts.events.HealthCheckCompleted;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@Component
public class HealthCheckCompletedConsumer {

    private static final Logger log =
            LoggerFactory.getLogger(HealthCheckCompletedConsumer.class);

    private final HealthCheckService healthCheckService;

    private final SseEmitterService emitterService;

    public HealthCheckCompletedConsumer(
            HealthCheckService healthCheckService,
            SseEmitterService emitterService) {
        this.healthCheckService = healthCheckService;
        this.emitterService = emitterService;
    }

    @RabbitListener(
            queues = RabbitMQConstants.APIWATCH_CHECK_COMPLETED_QUEUE_NAME
    )
    public void consume(HealthCheckCompleted event) {

        log.info("Received completed health check event: {}",
                event.getMetadata().getEventId());

        HealthCheckEntity entity = healthCheckService.recordHealthCheck(event);

        // if there are no clients registered to the SSE registry, then nothing is broadcasted as per broadcast()
        emitterService.broadcast("immediate-health-check", healthCheckService.entityToDto(entity));
    }
}
