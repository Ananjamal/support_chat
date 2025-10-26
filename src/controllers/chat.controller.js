const { ChatSession } = require("../models");

exports.store = async (req, res) => {
  try {
    const { userId, guestToken, subject } = req.body;
    const chat = await ChatSession.create({ userId, guestToken, subject });
    res.json(chat);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { chatId } = req.params;
    const { status } = req.body;
    const chat = await ChatSession.findByPk(chatId);
    if (!chat) return res.status(404).json({ error: "Chat not found" });
    chat.status = status;
    await chat.save();
    res.json(chat);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
