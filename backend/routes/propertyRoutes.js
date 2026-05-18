const express = require('express');
const router = express.Router();
const propertyController = require('../controllers/propertyController');
const { protect } = require('../middlewares/auth');
const { authorize } = require('../middlewares/roles');

router.get('/', propertyController.getAllProperties);
router.get('/:id', propertyController.getPropertyById);

// Admin only routes
router.post('/', protect, authorize('Admin'), propertyController.createProperty);
router.put('/:id', protect, authorize('Admin'), propertyController.updateProperty);
router.delete('/:id', protect, authorize('Admin'), propertyController.deleteProperty);
router.put('/:id/verify', protect, authorize('Admin'), propertyController.verifyProperty);

module.exports = router;
