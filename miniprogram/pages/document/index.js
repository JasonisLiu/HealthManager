const { createDocument, listDocuments } = require("../../services/api");
const { DocumentType } = require("../../contracts/entities");

Page({
  data: {
    documents: []
  },

  onLoad() {
    this.loadDocuments();
  },

  async loadDocuments() {
    const memberId = getApp().globalData.currentMemberId;
    const documents = await listDocuments(memberId);
    this.setData({ documents });
  },

  async uploadMock() {
    await createDocument({
      memberId: getApp().globalData.currentMemberId,
      type: DocumentType.MEDICAL_RECORD,
      fileName: "门诊病历.jpg",
      uploadAt: "刚刚",
      visitId: ""
    });
    this.loadDocuments();
  }
});
