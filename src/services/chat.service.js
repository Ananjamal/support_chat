const chatRepo = require('../repositories/chat.repository');

class ChatService {
  async createChat(data) { return chatRepo.create(data); }
  async updateChat(chatId, data) { return chatRepo.update(chatId,data); }
  async getChat(chatId) { return chatRepo.findById(chatId); }
}

module.exports = new ChatService();
