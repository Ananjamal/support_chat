const { Message, sequelize } = require("../src/models");

beforeAll(async () => {
  await sequelize.sync({ force: true });
});
afterAll(async () => {
  await sequelize.close();
});

test("Create message", async () => {
  const msg = await Message.create({
    chatSessionId: 1,
    senderType: "user",
    senderId: 1,
    content: "Test",
  });
  expect(msg.content).toBe("Test");
  expect(msg.read).toBe(false);
});
