const { listMembers } = require("../../services/api");

Page({
  data: {
    members: [],
    currentMemberIndex: 0
  },

  onShow() {
    this.loadMembers();
  },

  async loadMembers() {
    const members = await listMembers();
    const app = getApp();
    const targetId = app.globalData.currentMemberId || (members[0] && members[0].id);
    const index = members.findIndex((item) => item.id === targetId);
    app.globalData.currentMemberId = targetId;
    this.setData({
      members,
      currentMemberIndex: index >= 0 ? index : 0
    });
  },

  onMemberChange(event) {
    const nextIndex = Number(event.detail.value);
    const nextMember = this.data.members[nextIndex];
    getApp().globalData.currentMemberId = nextMember.id;
    this.setData({ currentMemberIndex: nextIndex });
  },

  goVisit() {
    wx.navigateTo({ url: "/miniprogram/pages/visit/index" });
  },

  goDocument() {
    wx.navigateTo({ url: "/miniprogram/pages/document/index" });
  },

  goMember() {
    wx.navigateTo({ url: "/miniprogram/pages/member/index" });
  },

  goReminder() {
    wx.navigateTo({ url: "/miniprogram/pages/reminder/index" });
  },

  goStats() {
    wx.navigateTo({ url: "/miniprogram/pages/stats/index" });
  }
});
