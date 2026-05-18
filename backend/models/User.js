module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
        notEmpty: true
      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    phoneNumber: {
      type: DataTypes.STRING,
      allowNull: true
    },
    role: {
      type: DataTypes.ENUM('Admin', 'User'),
      defaultValue: 'User',
      allowNull: false
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      allowNull: false
    },
    verificationToken: {
      type: DataTypes.STRING,
      allowNull: true
    },
    resetToken: {
      type: DataTypes.STRING,
      allowNull: true
    },
    resetTokenExpiry: {
      type: DataTypes.DATE,
      allowNull: true
    },
    avatarUrl: {
      type: DataTypes.STRING,
      allowNull: true
    }
  }, {
    tableName: 'users',
    underscored: true
  });

  User.associate = (models) => {
    User.hasMany(models.Transaction, { foreignKey: 'userId', as: 'transactions', onDelete: 'CASCADE' });
    User.hasMany(models.Message, { foreignKey: 'senderId', as: 'sentMessages', onDelete: 'CASCADE' });
    User.hasMany(models.Message, { foreignKey: 'receiverId', as: 'receivedMessages', onDelete: 'CASCADE' });
    User.hasMany(models.Notification, { foreignKey: 'userId', as: 'notifications', onDelete: 'CASCADE' });
    User.hasMany(models.Favorite, { foreignKey: 'userId', as: 'favorites', onDelete: 'CASCADE' });
    User.hasMany(models.Announcement, { foreignKey: 'sentBy', as: 'announcementsSent', onDelete: 'SET NULL' });
  };

  return User;
};
