const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Menu = sequelize.define('Menu', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  restaurantId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'restaurants',
      key: 'id'
    }
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: 0
    }
  },
  // PFC値（タンパク質・脂質・炭水化物）
  protein: {
    type: DataTypes.DECIMAL(6, 2), // 最大9999.99g
    allowNull: false,
    validate: {
      min: 0
    }
  },
  fat: {
    type: DataTypes.DECIMAL(6, 2), // 最大9999.99g
    allowNull: false,
    validate: {
      min: 0
    }
  },
  carbohydrate: {
    type: DataTypes.DECIMAL(6, 2), // 最大9999.99g
    allowNull: false,
    validate: {
      min: 0
    }
  },
  calories: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 0
    }
  },
  imageUrl: {
    type: DataTypes.STRING,
    allowNull: true
  },
  isAvailable: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  category: {
    type: DataTypes.STRING,
    allowNull: true
  },
  allergens: {
    type: DataTypes.JSONB,
    allowNull: true
  },
  createdBy: {
    type: DataTypes.UUID,
    allowNull: false
  }
}, {
  tableName: 'menus',
  timestamps: true,
  indexes: [
    {
      fields: ['restaurantId']
    },
    {
      fields: ['category']
    },
    {
      fields: ['isAvailable']
    }
  ]
});

module.exports = Menu;
