package com.example.deploycontrol.controller;

import com.example.deploycontrol.service.PipelineService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class DeploymentController {

    private final PipelineService pipelineService;

    public DeploymentController(PipelineService pipelineService) {
        this.pipelineService = pipelineService;
    }

    @GetMapping("/health")
    public Map<String, Object> health() {
        return pipelineService.getHealth();
    }

    @GetMapping("/pipeline")
    public Map<String, Object> pipeline() {
        return pipelineService.getPipelineSummary();
    }
}
