const { DocumentType, ReminderType } = require("../contracts/entities");

const store = {
  members: [
    { id: "m1", name: "我", relation: "self", gender: "male", birthday: "1992-05-12" },
    { id: "m2", name: "家人A", relation: "spouse", gender: "female", birthday: "1993-08-21" }
  ],
  visits: [
    {
      id: "v1",
      memberId: "m1",
      visitDate: "2026-04-18",
      hospital: "市人民医院",
      department: "消化内科",
      doctor: "张医生",
      diagnosis: "胃炎复查",
      fee: 198,
      notes: "遵医嘱清淡饮食"
    }
  ],
  documents: [
    {
      id: "d1",
      memberId: "m1",
      type: DocumentType.HEALTH_CHECK,
      fileName: "2026年体检报告.pdf",
      uploadAt: "2026-04-20",
      visitId: ""
    }
  ],
  reminders: [
    {
      id: "r1",
      memberId: "m1",
      type: ReminderType.REVISIT,
      title: "胃炎复诊",
      remindAt: "2026-05-18 09:00",
      status: "pending"
    }
  ]
};

module.exports = {
  store
};
