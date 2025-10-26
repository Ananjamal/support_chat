const router = require("express").Router();
const chatController = require("../controllers/chat.controller");
const messageController = require("../controllers/message.controller");
const userController = require('../controllers/user.controller');

router.post('/users', userController.store);
router.get('/users', userController.index);

router.post("/chats", chatController.store);
router.patch("/chats/:chatId", chatController.update);

router.post("/chats/:chatId/messages", messageController.store);
router.get("/chats/:chatId/messages", messageController.index);

module.exports = router;
