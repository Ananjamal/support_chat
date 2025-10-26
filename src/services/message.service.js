const msgRepo = require('../repositories/message.repository');

class MessageService {
  async createMessage(data) { return msgRepo.create(data); }
  async getMessages(chatId) { return msgRepo.findByChatId(chatId); }
  async markRead(messageId) {
    const msg = await msgRepo.findById(messageId);
    if(!msg) return null;
    return msgRepo.markRead(msg);
  }
}

module.exports = new MessageService();
