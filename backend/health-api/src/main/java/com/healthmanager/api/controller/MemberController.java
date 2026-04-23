package com.healthmanager.api.controller;

import com.healthmanager.api.model.ApiEnvelope;
import com.healthmanager.api.model.FamilyMember;
import com.healthmanager.api.service.InMemoryHealthStore;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/members")
public class MemberController {
    private final InMemoryHealthStore store;

    public MemberController(InMemoryHealthStore store) {
        this.store = store;
    }

    @GetMapping
    public ApiEnvelope<List<FamilyMember>> list() {
        return ApiEnvelope.ok(store.listMembers());
    }

    @PostMapping
    public ApiEnvelope<FamilyMember> create(@RequestBody FamilyMember member) {
        return ApiEnvelope.ok(store.createMember(member));
    }
}
