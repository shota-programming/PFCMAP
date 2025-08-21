const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Favorite = sequelize.define('Favorite', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  restaurantId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'restaurants',
      key: 'id'
    }
  },
  menuId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'menus',
      key: 'id'
    }
  },
  type: {
    type: DataTypes.ENUM('restaurant', 'menu'),
    allowNull: false
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'favorites',
  timestamps: true,
  indexes: [
    {
      fields: ['userId']
    },
    {
      fields: ['restaurantId']
    },
    {
      fields: ['menuId']
    },
    {
      fields: ['type']
    }
  ],
  // レストランまたはメニューのどちらか一方は必須
  validate: {
    eitherRestaurantOrMenu() {
      if (!this.restaurantId && !this.menuId) {
        throw new Error('レストランまたはメニューのどちらか一方は必須です');
      }
      if (this.restaurantId && this.menuId) {
        throw new Error('レストランとメニューの両方を同時にお気に入りに登録することはできません');
      }
    }
  }
});

module.exports = Favorite;
