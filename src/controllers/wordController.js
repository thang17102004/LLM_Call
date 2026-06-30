const exportWord  = require('../services/exportWord');

exports.exportToWord = async (req, res) => {
  try {
    const buffer = await exportWord.generateWord(req.body.content);
    res.set({
      // hiểu đây là 1 file word dạng file word chứ không phải text hay json,..
      "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      // bắt bộc phải tải xuống
      "Content-Disposition": "attachment; filename=ketqua.docx",
    });
    res.send(buffer);
  } catch (err) {
    console.error("Export Word error:", err);
    res.status(500).send("Internal Server Error");
  }
};