const fs = require("fs");
const { OpenAI } = require("openai");
const mammoth = require("mammoth");
require("dotenv").config();

console.log("🔑 API KEY:", process.env.OPENAI_API_KEY);
console.log("🌐 BASE URL:", process.env.OPENAI_API_BASE);

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_API_BASE,
});

function streamToBuffer(stream) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    stream.on("data", chunk => chunks.push(chunk));
    stream.on("end", () => resolve(Buffer.concat(chunks)));
    stream.on("error", reject);
  });
}

module.exports = async function fixSpell(pathToFile) {
  try {
    const stream = fs.createReadStream(pathToFile);
    const buffer = await streamToBuffer(stream);

    // Dùng mammoth để trích xuất nội dung từ buffer của file .docx
    const result = await mammoth.extractRawText({ buffer });
    const content = result.value;

    const response = await openai.chat.completions.create({
      model: "qwen/qwen2.5-vl-32b-instruct:free",
      messages: [{ role: "user", content: `Bằng tiếng việt. Hãy tìm và sửa tất cả các lỗi chính tả trong đoạn văn dưới đây giữ nguyên phong cách viết, không thay đổi nội dung. Hiển thị kết quả theo Form Lỗi sai -> sữa thành từ đúng \n${content}` }],
    });

    
    console.log("Tóm tắt kết quả:", result);
    return response.choices[0].message.content;
  } catch (error) {
    console.error("Lỗi khi xử lý tóm tắt:", error);
    return "Đã xảy ra lỗi khi tóm tắt nội dung.";
  }
};
