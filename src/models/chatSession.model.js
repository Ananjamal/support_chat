module.exports = (sequelize, DataTypes) => {
  const ChatSession = sequelize.define('ChatSession', {
    userId: { type: DataTypes.INTEGER, field: 'user_id', allowNull: true },
    guestToken: { type: DataTypes.STRING, field: 'guest_token', allowNull: true },
    subject: DataTypes.STRING,
    status: { type: DataTypes.ENUM('open','closed'), defaultValue: 'open' }
  }, { tableName: 'chat_sessions', timestamps: true });

  ChatSession.associate = (models) => {
    ChatSession.belongsTo(models.User, { foreignKey: 'user_id' });
    ChatSession.hasMany(models.Message, { foreignKey: 'chat_session_id' });
  };

  return ChatSession;
};
