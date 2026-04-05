const express = require("express");
const router = express.Router();
const { generateKundali } = require("../controllers/kundaliController");

router.post("/", generateKundali);

module.exports = router;