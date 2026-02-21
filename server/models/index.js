const sequelize = require('../config/database');
const User = require('./User');
const Category = require('./Category');
const MenuItem = require('./MenuItem');
const Order = require('./Order');
const OrderItem = require('./OrderItem');
const ThemeSetting = require('./ThemeSetting');
const News = require('./News');
const Expense = require('./Expense');

Category.hasMany(MenuItem, { foreignKey: 'category_id' });
MenuItem.belongsTo(Category, { foreignKey: 'category_id' });

User.hasMany(Order, { foreignKey: 'user_id' });
Order.belongsTo(User, { foreignKey: 'user_id' });

Order.hasMany(OrderItem, { foreignKey: 'order_id' });
OrderItem.belongsTo(Order, { foreignKey: 'order_id' });

MenuItem.hasMany(OrderItem, { foreignKey: 'menu_item_id' });
OrderItem.belongsTo(MenuItem, { foreignKey: 'menu_item_id' });

module.exports = {
  sequelize,
  User,
  Category,
  MenuItem,
  Order,
  OrderItem,
  ThemeSetting,
  News,
  Expense,
};
