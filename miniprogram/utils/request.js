const env = require("../config/env");
const { ApiCode } = require("../contracts/entities");

function request(url, options = {}) {
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${env.apiBaseUrl}${url}`,
      method: options.method || "GET",
      data: options.data || {},
      header: options.header || {},
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data);
          return;
        }
        reject(new Error(`Request failed: ${res.statusCode}`));
      },
      fail: reject
    });
  });
}

function unwrapEnvelope(res) {
  if (res && typeof res.code !== "undefined") {
    if (res.code !== ApiCode.SUCCESS) {
      throw new Error(res.message || "业务请求失败");
    }
    return res.data;
  }
  return res;
}

module.exports = { request, unwrapEnvelope };
