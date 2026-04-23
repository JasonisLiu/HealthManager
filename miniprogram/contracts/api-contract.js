const API_CONTRACT = {
  members: {
    list: "/api/members",
    create: "/api/members"
  },
  visits: {
    list: "/api/visits",
    create: "/api/visits"
  },
  documents: {
    list: "/api/documents",
    create: "/api/documents"
  },
  reminders: {
    list: "/api/reminders",
    create: "/api/reminders"
  },
  stats: {
    overview: "/api/stats/overview"
  }
};

function buildEnvelope(data, requestId) {
  return {
    code: 0,
    message: "ok",
    data,
    requestId: requestId || `mock-${Date.now()}`
  };
}

module.exports = {
  API_CONTRACT,
  buildEnvelope
};
