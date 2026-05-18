const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notificationController');
const { protect } = require('../middlewares/auth');

router.get('/', protect, notificationController.getMyNotifications);
router.put('/read-all', protect, notificationController.markAllNotificationsRead);
router.put('/:id/read', protect, notificationController.markNotificationRead);

module.exports = router;
