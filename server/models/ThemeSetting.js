const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ThemeSetting = sequelize.define('ThemeSetting', {
  season: { type: DataTypes.ENUM('summer', 'winter', 'monsoon'), defaultValue: 'summer' },
  festival: { type: DataTypes.ENUM('deepavali', 'pongal', 'ramzan', 'christmas'), allowNull: true },
});

module.exports = ThemeSetting;
