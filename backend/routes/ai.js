const express = require("express");
const router = express.Router();
const { aiReading } = require("../controllers/aiController");

router.post("/", aiReading);
module.exports = router;