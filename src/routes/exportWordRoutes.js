const express = require("express");
const router = express.Router();
const wordController = require("../controllers/wordController");

router.post("/word", wordController.exportToWord);

module.exports = router;