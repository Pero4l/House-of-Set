const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect } = require('../middlewares/auth');
const { authorize } = require('../middlewares/roles');

// Dashboard Overview
router.get('/admin/overview-stats', protect, authorize('Admin'), userController.getAdminOverviewStats);

// User lists and role modifiers
router.get('/', protect, authorize('Admin'), userController.getAllUsers);
router.put('/:id/role', protect, authorize('Admin'), userController.updateUserRole);
router.delete('/:id', protect, authorize('Admin'), userController.deleteUser);

module.exports = router;
