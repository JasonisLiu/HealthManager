const { createReminder, listReminders } = require("../../services/api");
const { ReminderType } = require("../../contracts/entities");

Page({
  data: {
    reminders: []
  },

  onShow() {
    this.loadReminders();
  },

  async loadReminders() {
    const memberId = getApp().globalData.currentMemberId;
    const reminders = await listReminders(memberId);
    this.setData({ reminders });
  },

  async addMockReminder() {
    await createReminder({
      memberId: getApp().globalData.currentMemberId,
      type: ReminderType.MEDICINE,
      title: "晚间服药",
      remindAt: "2026-04-23 20:00",
      status: "pending"
    });
    this.loadReminders();
  }
});
