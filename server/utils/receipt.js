const { Order } = require('../models');

exports.generateReceiptNumber = async () => {
  const year = new Date().getFullYear();
  const count = await Order.count();
  const running = String(count + 1).padStart(6, '0');
  return `TB-${year}-${running}`;
};
