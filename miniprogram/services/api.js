const env = require("../config/env");
const { request, unwrapEnvelope } = require("../utils/request");
const { API_CONTRACT, buildEnvelope } = require("../contracts/api-contract");
const { store } = require("../data/mock-store");

function filterByMember(list, memberId) {
  if (!memberId) {
    return list;
  }
  return list.filter((item) => item.memberId === memberId);
}

function cloudResolve(data) {
  return Promise.resolve(buildEnvelope(data)).then(unwrapEnvelope);
}

function listMembers() {
  if (env.mode === "cloud") {
    return cloudResolve(store.members);
  }
  return request(API_CONTRACT.members.list, { method: "GET" }).then(unwrapEnvelope);
}

function createMember(payload) {
  if (env.mode === "cloud") {
    const next = { id: `m${Date.now()}`, ...payload };
    store.members.unshift(next);
    return cloudResolve(next);
  }
  return request(API_CONTRACT.members.create, { method: "POST", data: payload }).then(
    unwrapEnvelope
  );
}

function listVisitRecords(memberId) {
  if (env.mode === "cloud") {
    return cloudResolve(filterByMember(store.visits, memberId));
  }
  return request(API_CONTRACT.visits.list, { method: "GET", data: { memberId } }).then(
    unwrapEnvelope
  );
}

function createVisitRecord(payload) {
  if (env.mode === "cloud") {
    const next = { id: `v${Date.now()}`, ...payload };
    store.visits.unshift(next);
    return cloudResolve(next);
  }
  return request(API_CONTRACT.visits.create, { method: "POST", data: payload }).then(
    unwrapEnvelope
  );
}

function listDocuments(memberId) {
  if (env.mode === "cloud") {
    return cloudResolve(filterByMember(store.documents, memberId));
  }
  return request(API_CONTRACT.documents.list, { method: "GET", data: { memberId } }).then(
    unwrapEnvelope
  );
}

function createDocument(payload) {
  if (env.mode === "cloud") {
    const next = { id: `d${Date.now()}`, ...payload };
    store.documents.unshift(next);
    return cloudResolve(next);
  }
  return request(API_CONTRACT.documents.create, { method: "POST", data: payload }).then(
    unwrapEnvelope
  );
}

function listReminders(memberId) {
  if (env.mode === "cloud") {
    return cloudResolve(filterByMember(store.reminders, memberId));
  }
  return request(API_CONTRACT.reminders.list, { method: "GET", data: { memberId } }).then(
    unwrapEnvelope
  );
}

function createReminder(payload) {
  if (env.mode === "cloud") {
    const next = { id: `r${Date.now()}`, ...payload };
    store.reminders.unshift(next);
    return cloudResolve(next);
  }
  return request(API_CONTRACT.reminders.create, { method: "POST", data: payload }).then(
    unwrapEnvelope
  );
}

function getStatsOverview(memberId) {
  if (env.mode === "cloud") {
    const visits = filterByMember(store.visits, memberId);
    const docs = filterByMember(store.documents, memberId);
    const reminders = filterByMember(store.reminders, memberId);
    const totalFee = visits.reduce((sum, item) => sum + (Number(item.fee) || 0), 0);
    return cloudResolve({
      visitCount: visits.length,
      documentCount: docs.length,
      pendingReminderCount: reminders.filter((item) => item.status === "pending").length,
      totalFee
    });
  }
  return request(API_CONTRACT.stats.overview, { method: "GET", data: { memberId } }).then(
    unwrapEnvelope
  );
}

module.exports = {
  listMembers,
  createMember,
  listVisitRecords,
  createVisitRecord,
  listDocuments,
  createDocument,
  listReminders,
  createReminder,
  getStatsOverview
};
