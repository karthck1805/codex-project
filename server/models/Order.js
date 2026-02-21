const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Order = sequelize.define('Order', {
  receiptNumber: { type: DataTypes.STRING, unique: true, allowNull: false },
  totalAmount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  address: { type: DataTypes.TEXT, allowNull: false },
  paymentMethod: { type: DataTypes.ENUM('COD', 'NET_BANKING', 'UPI', 'QR'), allowNull: false },
  paymentStatus: { type: DataTypes.ENUM('PENDING', 'PAID', 'FAILED'), defaultValue: 'PENDING' },
  orderStatus: { type: DataTypes.ENUM('PLACED', 'PREPARING', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED'), defaultValue: 'PLACED' },
  paymentReference: { type: DataTypes.STRING },
});

module.exports = Order;
