const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  toggleProductStatus,
  softDeleteProduct,
  upload
} = require('../controllers/productController');
const auth = require('../middleware/auth');

router.get('/', getProducts);
router.get('/:id', getProductById);

router.post('/', auth, upload.array('images', 5), createProduct);
router.put('/:id', auth, upload.array('images', 5), updateProduct);
router.patch('/:id/toggle', auth, toggleProductStatus);
router.delete('/:id', auth, softDeleteProduct);

module.exports = router;
