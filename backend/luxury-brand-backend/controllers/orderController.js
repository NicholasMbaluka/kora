const Order = require('../models/Order');
const Product = require('../models/Product');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/payments';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

const createOrder = async (req, res) => {
  try {
    const { customerName, customerPhone, productId, size } = req.body;
    
    const product = await Product.findById(productId);
    if (!product || product.isDeleted || !product.isActive) {
      return res.status(404).json({ message: 'Product not available' });
    }

    let paymentScreenshot = null;
    if (req.file) {
      paymentScreenshot = `/uploads/payments/${req.file.filename}`;
    }

    const order = new Order({
      customerName,
      customerPhone,
      product: productId,
      size,
      paymentScreenshot,
      totalAmount: product.price
    });

    const savedOrder = await order.save();
    await savedOrder.populate('product');
    
    res.status(201).json({
      message: 'Order placed successfully',
      order: savedOrder,
      deliveryDays: product.deliveryDays
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('product').sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.status = status;
    await order.save();
    await order.populate('product');
    
    res.json({ message: 'Order status updated', order });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const downloadOrdersCSV = async (req, res) => {
  try {
    const orders = await Order.find().populate('product').sort({ createdAt: -1 });
    
    let csv = 'Order ID,Customer Name,Customer Phone,Product,Size,Amount,Status,Created At\n';
    
    orders.forEach(order => {
      csv += `${order._id},${order.customerName},${order.customerPhone},${order.product.name},${order.size},${order.totalAmount},${order.status},${order.createdAt}\n`;
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=orders.csv');
    res.send(csv);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createOrder,
  getOrders,
  updateOrderStatus,
  downloadOrdersCSV,
  upload
};
