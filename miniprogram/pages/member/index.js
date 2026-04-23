const { createMember, listMembers } = require("../../services/api");

Page({
  data: {
    members: []
  },

  onShow() {
    this.loadMembers();
  },

  async loadMembers() {
    const members = await listMembers();
    this.setData({ members });
  },

  async addMockMember() {
    await createMember({
      name: `家人${this.data.members.length + 1}`,
      relation: "other",
      gender: "unknown",
      birthday: "2000-01-01"
    });
    this.loadMembers();
  },

  switchMember(event) {
    const memberId = event.currentTarget.dataset.id;
    getApp().globalData.currentMemberId = memberId;
    wx.showToast({
      title: "已切换成员",
      icon: "success"
    });
  }
});
