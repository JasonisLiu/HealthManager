package com.healthmanager.api.controller;

import com.healthmanager.api.model.ApiEnvelope;
import com.healthmanager.api.model.ReminderTask;
import com.healthmanager.api.service.InMemoryHealthStore;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/reminders")
public class ReminderController {
    private final InMemoryHealthStore store;

    public ReminderController(InMemoryHealthStore store) {
        this.store = store;
    }

    @GetMapping
    public ApiEnvelope<List<ReminderTask>> list(@RequestParam(required = false) String memberId) {
        return ApiEnvelope.ok(store.listReminders(memberId));
    }

    @PostMapping
    public ApiEnvelope<ReminderTask> create(@RequestBody ReminderTask reminderTask) {
        return ApiEnvelope.ok(store.createReminder(reminderTask));
    }
}
