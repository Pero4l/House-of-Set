const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const { protect } = require('../middlewares/auth');
const { authorize } = require('../middlewares/roles');

router.post('/messages', protect, chatController.sendMessage);
router.get('/messages', protect, chatController.getUserMessages);

// Admin chat center
router.get('/admin/conversations', protect, authorize('Admin'), chatController.getAdminConversations);
router.get('/admin/conversations/:userId', protect, authorize('Admin'), chatController.getAdminUserConversation);

module.exports = router;
