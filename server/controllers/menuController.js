const { MenuItem, Category } = require('../models');

exports.getMenu = async (req, res, next) => {
  try {
    const items = await MenuItem.findAll({ include: Category, order: [['id', 'ASC']] });
    res.json(items);
  } catch (e) { next(e); }
};

exports.createMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.create(req.body);
    res.status(201).json(item);
  } catch (e) { next(e); }
};

exports.updateMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    await item.update(req.body);
    res.json(item);
  } catch (e) { next(e); }
};

exports.deleteMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    await item.destroy();
    res.json({ message: 'Deleted' });
  } catch (e) { next(e); }
};
