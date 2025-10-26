"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("messages", {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      chat_session_id: {
        type: Sequelize.INTEGER,
        references: { model: "chat_sessions", key: "id" },
      },
      sender_type: { type: Sequelize.ENUM("user", "agent", "system") },
      sender_id: { type: Sequelize.INTEGER, allowNull: true },
      content: { type: Sequelize.TEXT },
      metadata: { type: Sequelize.JSON },
      read: { type: Sequelize.BOOLEAN, defaultValue: false },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("messages");
  },
};


