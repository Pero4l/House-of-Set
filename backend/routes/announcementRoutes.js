const express = require('express');
const router = express.Router();
const announcementController = require('../controllers/announcementController');
const { protect } = require('../middlewares/auth');
const { authorize } = require('../middlewares/roles');

router.get('/', protect, announcementController.getAllAnnouncements);
router.post('/', protect, authorize('Admin'), announcementController.createAnnouncement);

module.exports = router;
