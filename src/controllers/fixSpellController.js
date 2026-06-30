const fixSpell = require('../services/fixSpell');

exports.fixSpellController = async (req, res) => {
  try {
    console.log("File upload info:", req.file);
    const pathToFile = req.file.path; // lấy đường dẫn được multer lưu khi file đó được up lên từ người dùng để phân tích cái file đó từ dường dẫn đó(vd: path: 'uploads/abc1234567890xyz')

    const result = await fixSpell(pathToFile);
    res.json({ result });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lỗi khi tóm tắt file" });
  }
};
