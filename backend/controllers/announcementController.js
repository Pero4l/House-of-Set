const { Announcement, User, Notification } = require('../models');

// @desc    Create global announcement (Admin only)
// @route   POST /api/announcements
// @access  Private/Admin
exports.createAnnouncement = async (req, res, next) => {
  try {
    const { title, message, targetGroup } = req.body;

    if (!title || !message) {
      return res.status(400).json({ message: 'Title and message are required.' });
    }

    const announcement = await Announcement.create({
      title,
      message,
      sentBy: req.user.id,
      targetGroup: targetGroup || 'All'
    });

    // Automatically propagate as an in-app Notification for all standard users!
    const users = await User.findAll({ where: { role: 'User' } });
    const notificationPromises = users.map(user => {
      return Notification.create({
        userId: user.id,
        type: 'Announcement',
        title: `Announcement: ${title}`,
        message: message
      });
    });

    await Promise.all(notificationPromises);

    return res.status(201).json({
      message: 'Global announcement published and users notified.',
      announcement
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all announcements
// @route   GET /api/announcements
// @access  Private
exports.getAllAnnouncements = async (req, res, next) => {
  try {
    const announcements = await Announcement.findAll({
      include: [
        {
          model: User,
          as: 'sender',
          attributes: ['id', 'name', 'avatarUrl']
        }
      ],
      order: [['created_at', 'DESC']]
    });

    return res.status(200).json(announcements);
  } catch (error) {
    next(error);
  }
};
