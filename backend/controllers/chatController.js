const { Message, User } = require('../models');
const { Op } = require('sequelize');

// Helper to get active admin ID or a fallback
const getAdminId = async () => {
  const admin = await User.findOne({ where: { role: 'Admin' } });
  return admin ? admin.id : null;
};

// @desc    Send a message (User to Admin, or Admin to User)
// @route   POST /api/chats/messages
// @access  Private
exports.sendMessage = async (req, res, next) => {
  try {
    const { content, attachmentUrl, receiverId } = req.body;

    if (!content) {
      return res.status(400).json({ message: 'Message content cannot be blank.' });
    }

    let targetReceiverId = receiverId;

    // If the sender is a standard User, they automatically send to the platform Admin
    if (req.user.role === 'User') {
      const adminId = await getAdminId();
      if (!adminId) {
        return res.status(500).json({ message: 'No administrators are currently active to receive messages.' });
      }
      targetReceiverId = adminId;
    } else {
      // If the sender is an Admin, they must specify which user they are responding to
      if (!targetReceiverId) {
        return res.status(400).json({ message: 'Receiver User ID is required when sending an admin response.' });
      }
    }

    const message = await Message.create({
      senderId: req.user.id,
      receiverId: targetReceiverId,
      content,
      attachmentUrl,
      isRead: false
    });

    // Handle real-time push via Socket.io
    const io = req.app.get('io');
    if (io) {
      // Broadcast to room identified by senderId or receiverId
      io.to(targetReceiverId).emit('newMessage', message);
      io.to(req.user.id).emit('newMessage', message);
    }

    return res.status(201).json(message);
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's messages (Chatting with Admins)
// @route   GET /api/chats/messages
// @access  Private
exports.getUserMessages = async (req, res, next) => {
  try {
    const adminId = await getAdminId();
    if (!adminId) {
      return res.status(200).json([]); // Return empty if no admin exists yet
    }

    // Load messages where user is sender and admin is receiver OR vice-versa
    const messages = await Message.findAll({
      where: {
        [Op.or]: [
          { senderId: req.user.id, receiverId: adminId },
          { senderId: adminId, receiverId: req.user.id }
        ]
      },
      order: [['created_at', 'ASC']]
    });

    // Mark received admin messages as read
    await Message.update(
      { isRead: true },
      {
        where: {
          senderId: adminId,
          receiverId: req.user.id,
          isRead: false
        }
      }
    );

    return res.status(200).json(messages);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all conversations list (Admin only)
// @route   GET /api/chats/admin/conversations
// @access  Private/Admin
exports.getAdminConversations = async (req, res, next) => {
  try {
    // Subquery or custom raw query to fetch users who have interacted with this admin
    const messages = await Message.findAll({
      where: {
        [Op.or]: [
          { senderId: req.user.id },
          { receiverId: req.user.id }
        ]
      },
      order: [['created_at', 'DESC']]
    });

    // Aggregate latest conversation per user
    const conversationMap = {};
    for (const msg of messages) {
      const otherUserId = msg.senderId === req.user.id ? msg.receiverId : msg.senderId;
      if (!conversationMap[otherUserId]) {
        conversationMap[otherUserId] = msg;
      }
    }

    const userIds = Object.keys(conversationMap);
    const users = await User.findAll({
      where: { id: userIds },
      attributes: ['id', 'name', 'email', 'avatarUrl', 'role']
    });

    const activeConversations = users.map(user => {
      const lastMessage = conversationMap[user.id];
      return {
        user,
        lastMessage: {
          content: lastMessage.content,
          createdAt: lastMessage.createdAt,
          isRead: lastMessage.senderId === user.id ? lastMessage.isRead : true, // Unread only if sender was user
          senderId: lastMessage.senderId
        }
      };
    }).sort((a, b) => new Date(b.lastMessage.createdAt) - new Date(a.lastMessage.createdAt));

    return res.status(200).json(activeConversations);
  } catch (error) {
    next(error);
  }
};

// @desc    Get conversation history with a specific user (Admin only)
// @route   GET /api/chats/admin/conversations/:userId
// @access  Private/Admin
exports.getAdminUserConversation = async (req, res, next) => {
  try {
    const { userId } = req.params;

    const messages = await Message.findAll({
      where: {
        [Op.or]: [
          { senderId: req.user.id, receiverId: userId },
          { senderId: userId, receiverId: req.user.id }
        ]
      },
      order: [['created_at', 'ASC']]
    });

    // Mark all user messages in this thread as read by Admin
    await Message.update(
      { isRead: true },
      {
        where: {
          senderId: userId,
          receiverId: req.user.id,
          isRead: false
        }
      }
    );

    return res.status(200).json(messages);
  } catch (error) {
    next(error);
  }
};
