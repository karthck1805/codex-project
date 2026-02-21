const router = require('express').Router();
const c = require('../controllers/menuController');
const { protect, authorize } = require('../middleware/authMiddleware');
router.get('/', c.getMenu);
router.post('/', protect, authorize('ADMIN', 'SUPER_ADMIN'), c.createMenuItem);
router.put('/:id', protect, authorize('ADMIN', 'SUPER_ADMIN'), c.updateMenuItem);
router.delete('/:id', protect, authorize('ADMIN', 'SUPER_ADMIN'), c.deleteMenuItem);
module.exports = router;
