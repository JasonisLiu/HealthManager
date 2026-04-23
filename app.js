App({
  globalData: {
    currentMemberId: null
  },

  onLaunch() {
    // 初始化云开发（如未开通云环境，可注释本段）
    if (wx.cloud) {
      wx.cloud.init({
        env: "replace-with-your-env-id",
        traceUser: true
      });
    }
  }
});
