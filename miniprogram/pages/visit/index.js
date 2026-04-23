const { listVisitRecords, createVisitRecord } = require("../../services/api");

Page({
  data: {
    records: []
  },

  onLoad() {
    this.loadRecords();
  },

  async loadRecords() {
    const memberId = getApp().globalData.currentMemberId;
    const records = await listVisitRecords(memberId);
    this.setData({ records });
  },

  async addMockRecord() {
    await createVisitRecord({
      memberId: getApp().globalData.currentMemberId,
      visitDate: "2026-04-23",
      hospital: "本地测试医院",
      department: "内科",
      doctor: "李医生",
      diagnosis: "复查",
      fee: 99,
      notes: "按时服药"
    });
    this.loadRecords();
  }
});
