const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { authenticateToken } = require('../middlewares/authMiddleware');

// All cart routes require authentication
router.use(authenticateToken);

// GET /api/cart - Get user's cart
router.get('/', cartController.getCart);

// POST /api/cart - Add item to cart
router.post('/', cartController.addItem);

// PUT /api/cart - Update cart item quantity
router.put('/', cartController.updateItem);

// DELETE /api/cart/:productId - Remove item from cart
router.delete('/:productId', cartController.removeItem);

// DELETE /api/cart - Clear cart
router.delete('/', cartController.clearCart);

module.exports = router;
