const router = require('express').Router();
const c = require('../controllers/categoryController');
const { protect, authorize } = require('../middleware/authMiddleware');
router.get('/', c.getCategories);
router.post('/', protect, authorize('ADMIN', 'SUPER_ADMIN'), c.createCategory);
router.put('/:id', protect, authorize('ADMIN', 'SUPER_ADMIN'), c.updateCategory);
router.delete('/:id', protect, authorize('ADMIN', 'SUPER_ADMIN'), c.deleteCategory);
module.exports = router;
