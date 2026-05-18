const { User, Property, Transaction, Message, sequelize } = require('../models');
const { Op } = require('sequelize');

// @desc    Get all users list (Admin only)
// @route   GET /api/users
// @access  Private/Admin
exports.getAllUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    const whereClause = {};

    if (search) {
      whereClause[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } }
      ];
    }

    const offset = (parseInt(page, 10) - 1) * parseInt(limit, 10);
    const parsedLimit = parseInt(limit, 10);

    const { count, rows } = await User.findAndCountAll({
      where: whereClause,
      attributes: { exclude: ['password'] },
      limit: parsedLimit,
      offset,
      order: [['created_at', 'DESC']]
    });

    return res.status(200).json({
      success: true,
      count,
      totalPages: Math.ceil(count / parsedLimit),
      currentPage: parseInt(page, 10),
      users: rows
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user role (Admin only)
// @route   PUT /api/users/:id/role
// @access  Private/Admin
exports.updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;

    if (!role || !['Admin', 'User'].includes(role)) {
      return res.status(400).json({ message: 'Please provide a valid role (Admin or User).' });
    }

    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    // Prevent Admin self-demotion
    if (user.id === req.user.id) {
      return res.status(400).json({ message: 'Demoting yourself is not permitted. Keep your status.' });
    }

    user.role = role;
    await user.save();

    return res.status(200).json({
      message: `User role successfully updated to ${role}.`,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete user account (Admin only)
// @route   DELETE /api/users/:id
// @access  Private/Admin
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    // Prevent Admin self-deletion
    if (user.id === req.user.id) {
      return res.status(400).json({ message: 'Self-deletion is blocked.' });
    }

    await user.destroy();

    return res.status(200).json({ message: 'User account successfully deleted.' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard metrics & analytics overview (Admin only)
// @route   GET /api/users/admin/overview-stats
// @access  Private/Admin
exports.getAdminOverviewStats = async (req, res, next) => {
  try {
    // 1. Gather Core Counts
    const totalUsers = await User.count({ where: { role: 'User' } });
    const totalProperties = await Property.count();
    const totalTransactions = await Transaction.count();

    // 2. Calculate Revenue Metrics (Approved transactions)
    const approvedTransactions = await Transaction.findAll({
      where: { status: 'Approved' }
    });
    const totalRevenue = approvedTransactions.reduce((acc, t) => acc + parseFloat(t.totalAmount || 0), 0);

    // 3. Properties grouped by Category
    const propertiesByCategory = await Property.findAll({
      attributes: ['category', [sequelize.fn('COUNT', sequelize.col('id')), 'count']],
      group: ['category']
    });

    // 4. Properties grouped by Status
    const propertiesByStatus = await Property.findAll({
      attributes: ['status', [sequelize.fn('COUNT', sequelize.col('id')), 'count']],
      group: ['status']
    });

    // 5. Transactions grouped by Status
    const transactionsByStatus = await Transaction.findAll({
      attributes: ['status', [sequelize.fn('COUNT', sequelize.col('id')), 'count']],
      group: ['status']
    });

    // 6. Recent transactions
    const recentTransactions = await Transaction.findAll({
      limit: 5,
      include: [
        { model: User, as: 'user', attributes: ['name', 'email'] },
        { model: Property, as: 'property', attributes: ['title', 'price'] }
      ],
      order: [['created_at', 'DESC']]
    });

    // 7. Recent user signups
    const recentUsers = await User.findAll({
      where: { role: 'User' },
      limit: 5,
      attributes: ['id', 'name', 'email', 'createdAt'],
      order: [['created_at', 'DESC']]
    });

    return res.status(200).json({
      metrics: {
        totalUsers,
        totalProperties,
        totalTransactions,
        totalRevenue
      },
      distributions: {
        propertiesByCategory,
        propertiesByStatus,
        transactionsByStatus
      },
      recentTransactions,
      recentUsers
    });
  } catch (error) {
    next(error);
  }
};
