const { Message } = require("../models");

exports.store = async (req, res) => {
  try {
    const { chatId } = req.params;
    const { senderType, senderId, content, metadata } = req.body;
    const message = await Message.create({
      chatSessionId: chatId,
      senderType,
      senderId,
      content,
      metadata,
    });
    res.json(message);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.index = async (req, res) => {
  try {
    const { chatId } = req.params;
    const messages = await Message.findAll({
      where: { chatSessionId: chatId },
    });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
