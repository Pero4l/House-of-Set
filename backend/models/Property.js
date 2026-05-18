module.exports = (sequelize, DataTypes) => {
  const Property = sequelize.define('Property', {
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
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    category: {
      type: DataTypes.ENUM('Apartment', 'Shortlet', 'Vacation', 'Farmland', 'Land', 'House', 'Estate'),
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('Available', 'Rented', 'Sold', 'Pending'),
      defaultValue: 'Available',
      allowNull: false
    },
    price: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
      validate: {
        min: 0
      }
    },
    period: {
      type: DataTypes.ENUM('Daily', 'Monthly', 'Yearly', 'Outright'),
      allowNull: false
    },
    location: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    images: {
      type: DataTypes.JSON,
      defaultValue: [],
      allowNull: false
    },
    videos: {
      type: DataTypes.JSON,
      defaultValue: [],
      allowNull: false
    },
    features: {
      type: DataTypes.JSON,
      defaultValue: [],
      allowNull: false
    },
    verified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      allowNull: false
    }
  }, {
    tableName: 'properties',
    underscored: true
  });

  Property.associate = (models) => {
    Property.hasMany(models.Transaction, { foreignKey: 'propertyId', as: 'transactions', onDelete: 'CASCADE' });
    Property.hasMany(models.Favorite, { foreignKey: 'propertyId', as: 'favorites', onDelete: 'CASCADE' });
  };

  return Property;
};
