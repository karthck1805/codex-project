const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const MenuItem = sequelize.define('MenuItem', {
  name: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
  price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  image_url: { type: DataTypes.STRING, allowNull: false },
  stock_quantity: { type: DataTypes.INTEGER, defaultValue: 50 },
  is_available: { type: DataTypes.BOOLEAN, defaultValue: true },
});

module.exports = MenuItem;
