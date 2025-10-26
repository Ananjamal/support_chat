const { Message } = require('../models');

class MessageRepository {
  async create(data) { return Message.create(data); }
  async findByChatId(chatId) { 
    return Message.findAll({ where: { chatSessionId: chatId }, order: [['createdAt','ASC']] });
  }
  async findById(messageId) { return Message.findByPk(messageId); }
  async markRead(message) { return message.update({ read: true }); }
}

module.exports = new MessageRepository();
