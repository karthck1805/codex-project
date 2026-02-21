const { Op, fn, col } = require('sequelize');
const { User, MenuItem, Order, Expense, News, ThemeSetting } = require('../models');

exports.getUsers = async (req, res, next) => { try { res.json(await User.findAll({ attributes: { exclude: ['password'] } })); } catch (e) { next(e); } };
exports.toggleUserBlock = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'Not found' });
    await user.update({ isBlocked: !user.isBlocked });
    res.json(user);
  } catch (e) { next(e); }
};

exports.updateStock = async (req, res, next) => {
  try {
    const item = await MenuItem.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    await item.update({ stock_quantity: req.body.stock_quantity });
    res.json(item);
  } catch (e) { next(e); }
};

exports.dailyBilling = async (req, res, next) => {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const total = await Order.sum('totalAmount', { where: { createdAt: { [Op.gte]: `${today} 00:00:00` } } });
    const gst = (Number(total || 0) * 0.05).toFixed(2);
    res.json({ date: today, totalSales: Number(total || 0), gst });
  } catch (e) { next(e); }
};

exports.financeReport = async (req, res, next) => {
  try {
    const monthlyExpenses = await Expense.findAll();
    const monthlySales = await Order.findAll({ attributes: [[fn('sum', col('totalAmount')), 'sales']] });
    res.json({ monthlyExpenses, monthlySales: monthlySales[0].dataValues.sales || 0 });
  } catch (e) { next(e); }
};

exports.addExpense = async (req, res, next) => { try { res.status(201).json(await Expense.create(req.body)); } catch (e) { next(e); } };
exports.getNews = async (req, res, next) => { try { res.json(await News.findAll({ order: [['createdAt', 'DESC']] })); } catch (e) { next(e); } };
exports.createNews = async (req, res, next) => { try { res.status(201).json(await News.create(req.body)); } catch (e) { next(e); } };
exports.updateNews = async (req, res, next) => { try { const n = await News.findByPk(req.params.id); if (!n) return res.status(404).json({ message: 'Not found' }); await n.update(req.body); res.json(n); } catch (e) { next(e); } };
exports.deleteNews = async (req, res, next) => { try { const n = await News.findByPk(req.params.id); if (!n) return res.status(404).json({ message: 'Not found' }); await n.destroy(); res.json({ message: 'Deleted' }); } catch (e) { next(e); } };

exports.getTheme = async (req, res, next) => {
  try {
    let theme = await ThemeSetting.findOne();
    if (!theme) theme = await ThemeSetting.create({});
    res.json(theme);
  } catch (e) { next(e); }
};
exports.updateTheme = async (req, res, next) => {
  try {
    let theme = await ThemeSetting.findOne();
    if (!theme) theme = await ThemeSetting.create({});
    await theme.update(req.body);
    res.json(theme);
  } catch (e) { next(e); }
};
