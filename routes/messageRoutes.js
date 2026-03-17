const express = require("express");
const router = express.Router();
const { createMessage, getMessages } = require("../controllers/messageController");
const authMiddleware = require("../middlewares/authMiddleware");

router.post("/", authMiddleware, createMessage);

router.post("/", authMiddleware, createMessage);
router.get("/", authMiddleware, getMessages);
module.exports = router;

