const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');
const { protect } = require('../middlewares/auth');
const { authorize } = require('../middlewares/roles');

router.post('/', protect, transactionController.createTransactionRequest);
router.get('/my-transactions', protect, transactionController.getMyTransactions);

// Admin operations
router.get('/', protect, authorize('Admin'), transactionController.getAllTransactions);
router.put('/:id/status', protect, authorize('Admin'), transactionController.updateTransactionStatus);

module.exports = router;
