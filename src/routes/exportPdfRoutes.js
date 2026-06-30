const express = require("express");
const router = express.Router();
const exportToPdf = require("../controllers/pdfController");

router.post("/pdf", exportToPdf.exportToPDF);

module.exports = router;