const exportPDF = require('../services/exportPDF');

exports.exportToPDF = async (req, res) => {
  try {
    const buffer = await exportPDF.generatePDF(req.body.content);
    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=ketqua.pdf",
    });
    res.send(buffer);
  } catch (err) {
    console.error("Export PDF error:", err);
    res.status(500).send("Internal Server Error");
  }
};
