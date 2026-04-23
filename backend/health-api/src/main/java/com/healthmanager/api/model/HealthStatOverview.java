package com.healthmanager.api.model;

public class HealthStatOverview {
    private int visitCount;
    private int documentCount;
    private int pendingReminderCount;
    private double totalFee;

    public int getVisitCount() {
        return visitCount;
    }

    public void setVisitCount(int visitCount) {
        this.visitCount = visitCount;
    }

    public int getDocumentCount() {
        return documentCount;
    }

    public void setDocumentCount(int documentCount) {
        this.documentCount = documentCount;
    }

    public int getPendingReminderCount() {
        return pendingReminderCount;
    }

    public void setPendingReminderCount(int pendingReminderCount) {
        this.pendingReminderCount = pendingReminderCount;
    }

    public double getTotalFee() {
        return totalFee;
    }

    public void setTotalFee(double totalFee) {
        this.totalFee = totalFee;
    }
}
