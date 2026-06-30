const { Document, Packer, Paragraph, TextRun } = require("docx");

exports.generateWord = async (content) => {
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            children: [new TextRun({ text: content, font: "Times New Roman" })],
          }),
        ],
      },
    ],
  });
  return await Packer.toBuffer(doc);
};