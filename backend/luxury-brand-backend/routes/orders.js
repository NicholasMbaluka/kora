const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrders,
  updateOrderStatus,
  downloadOrdersCSV,
  upload
} = require('../controllers/orderController');
const auth = require('../middleware/auth');

router.post('/', upload.single('paymentScreenshot'), createOrder);
router.get('/', auth, getOrders);
router.patch('/:id/status', auth, updateOrderStatus);
router.get('/download/csv', auth, downloadOrdersCSV);

module.exports = router;
