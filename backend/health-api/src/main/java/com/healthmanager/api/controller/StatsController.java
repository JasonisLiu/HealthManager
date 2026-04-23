package com.healthmanager.api.controller;

import com.healthmanager.api.model.ApiEnvelope;
import com.healthmanager.api.model.HealthStatOverview;
import com.healthmanager.api.service.InMemoryHealthStore;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/stats")
public class StatsController {
    private final InMemoryHealthStore store;

    public StatsController(InMemoryHealthStore store) {
        this.store = store;
    }

    @GetMapping("/overview")
    public ApiEnvelope<HealthStatOverview> overview(@RequestParam(required = false) String memberId) {
        return ApiEnvelope.ok(store.overview(memberId));
    }
}
