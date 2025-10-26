module.exports = (sequelize, DataTypes) => {
  const Message = sequelize.define('Message', {
    chatSessionId: { type: DataTypes.INTEGER, field: 'chat_session_id' },
    senderType: { type: DataTypes.ENUM('user','agent','system'), field: 'sender_type' },
    senderId: { type: DataTypes.INTEGER, field: 'sender_id', allowNull: true },
    content: DataTypes.TEXT,
    metadata: DataTypes.JSON,
    read: { type: DataTypes.BOOLEAN, defaultValue: false }
  }, { tableName: 'messages', timestamps: true });

  Message.associate = (models) => {
    Message.belongsTo(models.ChatSession, { foreignKey: 'chat_session_id' });
  };

  return Message;
};
