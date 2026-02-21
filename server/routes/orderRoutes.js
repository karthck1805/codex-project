const router = require('express').Router();
const c = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/authMiddleware');
router.post('/', protect, c.createOrder);
router.get('/my', protect, c.getMyOrders);
router.get('/', protect, authorize('ADMIN', 'SUPER_ADMIN'), c.getAllOrders);
router.patch('/:id/status', protect, authorize('ADMIN', 'SUPER_ADMIN'), c.updateOrderStatus);
router.post('/qr', protect, c.generateQr);
module.exports = router;
