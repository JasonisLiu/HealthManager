package com.healthmanager.api.service;

import com.healthmanager.api.model.FamilyMember;
import com.healthmanager.api.model.HealthStatOverview;
import com.healthmanager.api.model.MedicalDocument;
import com.healthmanager.api.model.ReminderTask;
import com.healthmanager.api.model.VisitRecord;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class InMemoryHealthStore {
    private final List<FamilyMember> members = new ArrayList<>();
    private final List<VisitRecord> visits = new ArrayList<>();
    private final List<MedicalDocument> documents = new ArrayList<>();
    private final List<ReminderTask> reminders = new ArrayList<>();

    public InMemoryHealthStore() {
        FamilyMember self = new FamilyMember();
        self.setId("m1");
        self.setName("我");
        self.setRelation("self");
        self.setGender("male");
        self.setBirthday("1992-05-12");
        members.add(self);
    }

    public List<FamilyMember> listMembers() {
        return members;
    }

    public FamilyMember createMember(FamilyMember member) {
        member.setId("m-" + UUID.randomUUID());
        members.add(0, member);
        return member;
    }

    public List<VisitRecord> listVisits(String memberId) {
        return visits.stream().filter(item -> memberId == null || memberId.equals(item.getMemberId()))
                .collect(Collectors.toList());
    }

    public VisitRecord createVisit(VisitRecord visitRecord) {
        visitRecord.setId("v-" + UUID.randomUUID());
        visits.add(0, visitRecord);
        return visitRecord;
    }

    public List<MedicalDocument> listDocuments(String memberId) {
        return documents.stream().filter(item -> memberId == null || memberId.equals(item.getMemberId()))
                .collect(Collectors.toList());
    }

    public MedicalDocument createDocument(MedicalDocument document) {
        document.setId("d-" + UUID.randomUUID());
        documents.add(0, document);
        return document;
    }

    public List<ReminderTask> listReminders(String memberId) {
        return reminders.stream().filter(item -> memberId == null || memberId.equals(item.getMemberId()))
                .collect(Collectors.toList());
    }

    public ReminderTask createReminder(ReminderTask reminderTask) {
        reminderTask.setId("r-" + UUID.randomUUID());
        reminders.add(0, reminderTask);
        return reminderTask;
    }

    public HealthStatOverview overview(String memberId) {
        List<VisitRecord> memberVisits = listVisits(memberId);
        List<MedicalDocument> memberDocs = listDocuments(memberId);
        List<ReminderTask> memberReminders = listReminders(memberId);
        HealthStatOverview overview = new HealthStatOverview();
        overview.setVisitCount(memberVisits.size());
        overview.setDocumentCount(memberDocs.size());
        overview.setPendingReminderCount(
                (int) memberReminders.stream().filter(item -> "pending".equals(item.getStatus())).count()
        );
        overview.setTotalFee(
                memberVisits.stream().map(VisitRecord::getFee).filter(item -> item != null)
                        .mapToDouble(Double::doubleValue).sum()
        );
        return overview;
    }
}
