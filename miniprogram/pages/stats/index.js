const { getStatsOverview } = require("../../services/api");

Page({
  data: {
    overview: {
      visitCount: 0,
      documentCount: 0,
      pendingReminderCount: 0,
      totalFee: 0
    }
  },

  onShow() {
    this.loadStats();
  },

  async loadStats() {
    const memberId = getApp().globalData.currentMemberId;
    const overview = await getStatsOverview(memberId);
    this.setData({ overview });
  }
});
