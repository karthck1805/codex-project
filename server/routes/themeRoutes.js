const router = require('express').Router();
const { getTheme } = require('../controllers/adminController');
router.get('/', getTheme);
module.exports = router;
