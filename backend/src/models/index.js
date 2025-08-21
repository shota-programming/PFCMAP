const { sequelize } = require('../config/database');

// モデルのインポート
const User = require('./User');
const Restaurant = require('./Restaurant');
const Menu = require('./Menu');
const Favorite = require('./Favorite');
const Admin = require('./Admin');

// モデル間の関連付け
Restaurant.hasMany(Menu, { foreignKey: 'restaurantId', as: 'menus' });
Menu.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

User.hasMany(Favorite, { foreignKey: 'userId', as: 'favorites' });
Favorite.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Restaurant.hasMany(Favorite, { foreignKey: 'restaurantId', as: 'favorites' });
Favorite.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

Menu.hasMany(Favorite, { foreignKey: 'menuId', as: 'favorites' });
Favorite.belongsTo(Menu, { foreignKey: 'menuId', as: 'menu' });

// データベースの同期
const syncDatabase = async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log('✅ データベースの同期が完了しました');
  } catch (error) {
    console.error('❌ データベースの同期に失敗しました:', error);
  }
};

module.exports = {
  sequelize,
  User,
  Restaurant,
  Menu,
  Favorite,
  Admin,
  syncDatabase
};
