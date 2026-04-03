package com.example.deploycontrol.service;

import com.example.deploycontrol.model.EndpointStatus;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class PipelineService {

    @Value("${spring.application.name:deployment-control-room}")
    private String applicationName;

    @Value("${app.environment:local}")
    private String environment;

    @Value("${server.port:8080}")
    private String serverPort;

    public Map<String, Object> getHealth() {
        Map<String, Object> payload = new LinkedHashMap<>();
        payload.put("application", applicationName);
        payload.put("status", "UP");
        payload.put("environment", environment.toUpperCase());
        payload.put("serverTime", Instant.now().toString());
        payload.put("port", serverPort);
        return payload;
    }

    public Map<String, Object> getPipelineSummary() {
        Map<String, Object> payload = new LinkedHashMap<>();
        payload.put("name", "Deployment verification API");
        payload.put("frontendHostingOptions", List.of("Nginx", "Apache", "Spring Boot static folder"));
        payload.put("endpoints", List.of(
                new EndpointStatus("/api/health", "GET", 200, "Application health and environment"),
                new EndpointStatus("/api/pipeline", "GET", 200, "Deployment checklist and endpoint summary"),
                new EndpointStatus("/actuator/health", "GET", 200, "Spring Boot actuator health")
        ));
        payload.put("checklist", List.of(
                "Generate frontend build",
                "Package backend JAR",
                "Inject environment variables",
                "Start backend JAR",
                "Serve frontend assets",
                "Open browser and verify integration"
        ));
        return payload;
    }
}
