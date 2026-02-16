const express = require('express');
const router = express.Router();
const { loginAdmin, createDefaultAdmin } = require('../controllers/adminController');

router.post('/login', loginAdmin);
router.post('/create-default', createDefaultAdmin);

module.exports = router;
