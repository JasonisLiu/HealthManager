package com.healthmanager.api.controller;

import com.healthmanager.api.model.ApiEnvelope;
import com.healthmanager.api.model.MedicalDocument;
import com.healthmanager.api.service.InMemoryHealthStore;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {
    private final InMemoryHealthStore store;

    public DocumentController(InMemoryHealthStore store) {
        this.store = store;
    }

    @GetMapping
    public ApiEnvelope<List<MedicalDocument>> list(@RequestParam(required = false) String memberId) {
        return ApiEnvelope.ok(store.listDocuments(memberId));
    }

    @PostMapping
    public ApiEnvelope<MedicalDocument> create(@RequestBody MedicalDocument document) {
        return ApiEnvelope.ok(store.createDocument(document));
    }
}
