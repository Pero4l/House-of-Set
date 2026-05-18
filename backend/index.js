require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const path = require('path');
const socketIo = require('socket.io');
const { sequelize } = require('./models');

// Import Middlewares
const errorHandler = require('./middlewares/errorHandler');
const { apiLimiter } = require('./middlewares/rateLimiter');

// Import Routes
const authRoutes = require('./routes/authRoutes');
const propertyRoutes = require('./routes/propertyRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const chatRoutes = require('./routes/chatRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const announcementRoutes = require('./routes/announcementRoutes');
const userRoutes = require('./routes/userRoutes');
const uploadRoutes = require('./routes/uploadRoutes');

// Initialize App
const app = express();
const server = http.createServer(app);

// Initialize Socket.io
const io = socketIo(server, {
  cors: {
    origin: '*', // Restrict this in production to Next.js domains
    methods: ['GET', 'POST', 'PUT', 'DELETE']
  }
});

// Expose Socket.io to Express App Context
app.set('io', io);

// Mount Global Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api', apiLimiter);

// Health check endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Welcome to House of Set Real-Estate Platform REST API.',
    version: '1.0.0',
    timestamp: new Date()
  });
});

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/chats', chatRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/users', userRoutes);
app.use('/api/upload', uploadRoutes);

// Centralized Error Handling Middleware
app.use(errorHandler);

// Socket.io Real-Time Connection Router
io.on('connection', (socket) => {
  console.log(`[SOCKET] User connected: ${socket.id}`);

  // Join private channel based on user UUID (for safe single targeted alerts)
  socket.on('joinChannel', (userId) => {
    if (userId) {
      socket.join(userId);
      console.log(`[SOCKET] Socket ${socket.id} joined private channel: ${userId}`);
    }
  });

  socket.on('disconnect', () => {
    console.log(`[SOCKET] User disconnected: ${socket.id}`);
  });
});

// Database Synchronization and Server Start
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Authenticate database connection
    console.log('[DB] Authenticating connection to PostgreSQL...');
    await sequelize.authenticate();
    console.log('[DB] PostgreSQL database connection established successfully.');

    // Start listening
    server.listen(PORT, () => {
      console.log(`[SERVER] House of Set running in '${process.env.NODE_ENV || 'development'}' mode on port ${PORT}`);
    });
  } catch (error) {
    console.error('[CRITICAL] Failed to initiate server startup:', error.message);
    
    // In local development we want the server to start even if PostgreSQL is not running
    // so the user can see frontend pages and error codes instantly. We fall back to starting the server:
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[WARNING] Starting Express server in offline database mode for development testing...');
      server.listen(PORT, () => {
        console.log(`[SERVER] House of Set (OFFLINE-DB-FALLBACK) running on port ${PORT}`);
      });
    } else {
      process.exit(1);
    }
  }
};

startServer();
