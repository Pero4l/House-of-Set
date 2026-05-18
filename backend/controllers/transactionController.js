const { Transaction, Property, User, Notification } = require('../models');

// @desc    Create rental / purchase / shortlet transaction request
// @route   POST /api/transactions
// @access  Private
exports.createTransactionRequest = async (req, res, next) => {
  try {
    const { propertyId, type, startDate, endDate, notes } = req.body;

    if (!propertyId || !type) {
      return res.status(400).json({ message: 'Property ID and transaction type are required.' });
    }

    // Verify property exists and is available
    const property = await Property.findByPk(propertyId);
    if (!property) {
      return res.status(404).json({ message: 'Property listing not found.' });
    }

    if (property.status !== 'Available') {
      return res.status(400).json({ message: 'This property is currently unavailable (already rented, sold, or pending).' });
    }

    // Calculate total amount
    let totalAmount = 0.00;
    if (type === 'ShortletBooking') {
      if (!startDate || !endDate) {
        return res.status(400).json({ message: 'Start date and end date are required for shortlet bookings.' });
      }

      const start = new Date(startDate);
      const end = new Date(endDate);
      const daysDiff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

      if (daysDiff <= 0) {
        return res.status(400).json({ message: 'End date must be after the start date.' });
      }
      totalAmount = property.price * daysDiff;
    } else if (type === 'Rent') {
      // Lease rent defaults to 1 period (yearly or monthly)
      totalAmount = property.price;
    } else if (type === 'Purchase') {
      totalAmount = property.price;
    } else {
      return res.status(400).json({ message: 'Invalid transaction type.' });
    }

    // Create transaction request
    const transaction = await Transaction.create({
      userId: req.user.id,
      propertyId,
      type,
      status: 'Pending',
      startDate: startDate || null,
      endDate: endDate || null,
      totalAmount,
      notes
    });

    // Notify User
    await Notification.create({
      userId: req.user.id,
      type: 'Booking',
      title: 'Request Placed Successfully',
      message: `Your request to ${type.toLowerCase()} '${property.title}' has been submitted. House of Set admins will review and contact you shortly.`
    });

    // Notify Admin (create notify records for all admins)
    const admins = await User.findAll({ where: { role: 'Admin' } });
    for (const admin of admins) {
      await Notification.create({
        userId: admin.id,
        type: 'Booking',
        title: 'New Transaction Request',
        message: `User '${req.user.name}' has placed a pending '${type}' request for property '${property.title}' worth ₦${totalAmount.toLocaleString()}.`
      });
    }

    return res.status(201).json({
      message: 'Transaction request placed successfully.',
      transaction
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's transactions history
// @route   GET /api/transactions/my-transactions
// @access  Private
exports.getMyTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.findAll({
      where: { userId: req.user.id },
      include: [
        {
          model: Property,
          as: 'property',
          attributes: ['id', 'title', 'location', 'price', 'images', 'category']
        }
      ],
      order: [['created_at', 'DESC']]
    });

    return res.status(200).json(transactions);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all transactions (Admin only)
// @route   GET /api/transactions
// @access  Private/Admin
exports.getAllTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.findAll({
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email', 'phoneNumber']
        },
        {
          model: Property,
          as: 'property',
          attributes: ['id', 'title', 'location', 'price', 'images', 'category', 'status']
        }
      ],
      order: [['created_at', 'DESC']]
    });

    return res.status(200).json(transactions);
  } catch (error) {
    next(error);
  }
};

// @desc    Update transaction status (Admin only)
// @route   PUT /api/transactions/:id/status
// @access  Private/Admin
exports.updateTransactionStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!status || !['Pending', 'Approved', 'Rejected', 'Cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Please provide a valid transaction status.' });
    }

    const transaction = await Transaction.findByPk(req.params.id, {
      include: [
        { model: Property, as: 'property' },
        { model: User, as: 'user' }
      ]
    });

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction request not found.' });
    }

    transaction.status = status;
    await transaction.save();

    // If approved, update underlying property status
    if (status === 'Approved') {
      const property = transaction.property;
      if (transaction.type === 'Rent') {
        property.status = 'Rented';
      } else if (transaction.type === 'Purchase') {
        property.status = 'Sold';
      }
      // For Shortlets we keep status as 'Available' so others can book other dates, or custom block calendars.
      await property.save();
    }

    // Send notifications to User
    await Notification.create({
      userId: transaction.userId,
      type: 'Booking',
      title: `Transaction Request ${status}`,
      message: `Your request to ${transaction.type.toLowerCase()} '${transaction.property.title}' has been ${status.toLowerCase()} by House of Set.`
    });

    return res.status(200).json({
      message: `Transaction status updated to ${status} successfully.`,
      transaction
    });
  } catch (error) {
    next(error);
  }
};
