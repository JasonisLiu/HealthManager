package com.healthmanager.api.controller;

import com.healthmanager.api.model.ApiEnvelope;
import com.healthmanager.api.model.VisitRecord;
import com.healthmanager.api.service.InMemoryHealthStore;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/visits")
public class VisitController {
    private final InMemoryHealthStore store;

    public VisitController(InMemoryHealthStore store) {
        this.store = store;
    }

    @GetMapping
    public ApiEnvelope<List<VisitRecord>> list(@RequestParam(required = false) String memberId) {
        return ApiEnvelope.ok(store.listVisits(memberId));
    }

    @PostMapping
    public ApiEnvelope<VisitRecord> create(@RequestBody VisitRecord visitRecord) {
        return ApiEnvelope.ok(store.createVisit(visitRecord));
    }
}
