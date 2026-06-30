const PDFDocument = require("pdfkit");
const path = require("path");
const fs = require("fs");

exports.generatePDF = (content) => {
  const doc = new PDFDocument();
  const buffers = [];

  return new Promise((resolve, reject) => {
    doc.on("data", chunk => buffers.push(chunk));
    doc.on("end", () => {
      // khi tạo hoàn tất thì nối các chuck lại với nhau
      const pdfBuffer = Buffer.concat(buffers);
      resolve(pdfBuffer);
    });
    doc.on("error", reject);

    // Đường dẫn font Unicode
    const fontPath = path.join(__dirname, "../font/times.ttf");
    if (fs.existsSync(fontPath)) {
      doc.font(fontPath);
    } else {
      doc.font("Times-Roman"); // fallback
    }

    //pdfkit hỗ trợ viết nội dùng ở đây
    doc.fontSize(12).text(content || "Không có nội dung", {
      align: "left",
    });

    doc.end();
  });
};