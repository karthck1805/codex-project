const QRCode = require('qrcode');
const { sequelize, Order, OrderItem, MenuItem } = require('../models');
const { generateReceiptNumber } = require('../utils/receipt');
const { sendOrderConfirmation } = require('../utils/mailer');

exports.createOrder = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const { items, address, paymentMethod, paymentReference } = req.body;
    if (!items?.length || !address || !paymentMethod) return res.status(400).json({ message: 'Invalid order payload' });

    const menuIds = items.map((it) => it.menu_item_id);
    const menuItems = await MenuItem.findAll({ where: { id: menuIds }, transaction: t });
    const priceMap = new Map(menuItems.map((m) => [m.id, m]));

    let totalAmount = 0;
    for (const item of items) {
      const found = priceMap.get(item.menu_item_id);
      if (!found || found.stock_quantity < item.quantity || !found.is_available) {
        throw new Error(`Stock unavailable for item ${item.menu_item_id}`);
      }
      totalAmount += Number(found.price) * item.quantity;
    }

    const receiptNumber = await generateReceiptNumber();
    const order = await Order.create({
      user_id: req.user.id,
      receiptNumber,
      totalAmount,
      address,
      paymentMethod,
      paymentReference,
      paymentStatus: paymentMethod === 'COD' ? 'PENDING' : 'PAID',
    }, { transaction: t });

    for (const item of items) {
      const m = priceMap.get(item.menu_item_id);
      await OrderItem.create({
        order_id: order.id,
        menu_item_id: m.id,
        quantity: item.quantity,
        unitPrice: m.price,
        totalPrice: Number(m.price) * item.quantity,
      }, { transaction: t });
      await m.update({ stock_quantity: m.stock_quantity - item.quantity }, { transaction: t });
    }

    await t.commit();
    await sendOrderConfirmation(req.user.email, { receiptNumber, totalAmount });
    res.status(201).json({ receiptNumber, orderId: order.id, totalAmount });
  } catch (e) {
    await t.rollback();
    next(e);
  }
};

exports.getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.findAll({
      where: { user_id: req.user.id },
      include: [{ model: OrderItem, include: [MenuItem] }],
      order: [['createdAt', 'DESC']],
    });
    res.json(orders);
  } catch (e) { next(e); }
};

exports.getAllOrders = async (req, res, next) => {
  try {
    res.json(await Order.findAll({ include: [OrderItem], order: [['createdAt', 'DESC']] }));
  } catch (e) { next(e); }
};

exports.updateOrderStatus = async (req, res, next) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ message: 'Not found' });
    await order.update({ orderStatus: req.body.orderStatus });
    res.json(order);
  } catch (e) { next(e); }
};

exports.generateQr = async (req, res, next) => {
  try {
    const { amount } = req.body;
    const upiId = process.env.UPI_ID || 'thalapathy@upi';
    const qrText = `upi://pay?pa=${upiId}&pn=Thalapathy%20Biriyani&am=${amount}&cu=INR`;
    const qrCode = await QRCode.toDataURL(qrText);
    res.json({ qrCode, upiId, amount });
  } catch (e) { next(e); }
};
