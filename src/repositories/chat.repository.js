const { ChatSession } = require("../models");

class ChatRepository {
  async create(data) {
    return ChatSession.create(data);
  }
  async update(chatId, data) {
    const chat = await ChatSession.findByPk(chatId);
    if (!chat) return null;
    return chat.update(data);
  }
  async findById(chatId) {
    return ChatSession.findByPk(chatId);
  }
}

module.exports = new ChatRepository();
