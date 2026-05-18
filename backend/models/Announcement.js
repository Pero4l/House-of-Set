module.exports = (sequelize, DataTypes) => {
  const Announcement = sequelize.define('Announcement', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    sentBy: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    targetGroup: {
      type: DataTypes.ENUM('All', 'Users'),
      defaultValue: 'All',
      allowNull: false
    }
  }, {
    tableName: 'announcements',
    underscored: true
  });

  Announcement.associate = (models) => {
    Announcement.belongsTo(models.User, { foreignKey: 'sentBy', as: 'sender' });
  };

  return Announcement;
};
