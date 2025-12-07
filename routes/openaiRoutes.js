require('dotenv').config();
const express = require("express");
const {
  summaryController,
  paragraphController,
  chatbotController,
  jsconverterController,
  scifiImage,
} = require("../controllers/openaiController");

const router = express.Router();

router.post("/summary", summaryController);
router.post("/paragraph", paragraphController);
router.post("/chatbot", chatbotController);
router.post("/jsconverter", jsconverterController);
router.post("/scifi-image", scifiImage);


module.exports = router;
