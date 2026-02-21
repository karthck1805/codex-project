const { Category } = require('../models');

exports.getCategories = async (req, res, next) => {
  try { res.json(await Category.findAll()); } catch (e) { next(e); }
};
exports.createCategory = async (req, res, next) => { try { res.status(201).json(await Category.create(req.body)); } catch (e) { next(e); } };
exports.updateCategory = async (req, res, next) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) return res.status(404).json({ message: 'Not found' });
    await category.update(req.body);
    res.json(category);
  } catch (e) { next(e); }
};
exports.deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) return res.status(404).json({ message: 'Not found' });
    await category.destroy();
    res.json({ message: 'Deleted' });
  } catch (e) { next(e); }
};
