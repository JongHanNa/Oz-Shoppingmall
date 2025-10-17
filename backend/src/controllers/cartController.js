const cartService = require('../services/cartService');

// Get cart
exports.getCart = async (req, res) => {
  try {
    const userId = req.user.userId;
    const cart = await cartService.getCart(userId);
    res.json(cart);
  } catch (error) {
    console.error('Get cart error:', error);
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
};

// Add item to cart
exports.addItem = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { productId, quantity } = req.body;

    if (!productId || !quantity) {
      return res.status(400).json({ error: 'Product ID and quantity are required' });
    }

    if (quantity <= 0) {
      return res.status(400).json({ error: 'Quantity must be greater than 0' });
    }

    const result = await cartService.addItem(userId, productId, parseInt(quantity));
    res.json(result);
  } catch (error) {
    if (error.message === 'Product not found' || error.message === 'Insufficient stock') {
      return res.status(400).json({ error: error.message });
    }
    console.error('Add to cart error:', error);
    res.status(500).json({ error: 'Failed to add item to cart' });
  }
};

// Update cart item
exports.updateItem = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { productId, quantity } = req.body;

    if (!productId || !quantity) {
      return res.status(400).json({ error: 'Product ID and quantity are required' });
    }

    const result = await cartService.updateItem(userId, productId, parseInt(quantity));
    res.json(result);
  } catch (error) {
    if (error.message === 'Product not found' ||
        error.message === 'Insufficient stock' ||
        error.message === 'Cart item not found' ||
        error.message === 'Quantity must be greater than 0') {
      return res.status(400).json({ error: error.message });
    }
    console.error('Update cart error:', error);
    res.status(500).json({ error: 'Failed to update cart' });
  }
};

// Remove item from cart
exports.removeItem = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { productId } = req.params;

    const result = await cartService.removeItem(userId, parseInt(productId));
    res.json(result);
  } catch (error) {
    if (error.message === 'Cart item not found') {
      return res.status(404).json({ error: error.message });
    }
    console.error('Remove from cart error:', error);
    res.status(500).json({ error: 'Failed to remove item from cart' });
  }
};

// Clear cart
exports.clearCart = async (req, res) => {
  try {
    const userId = req.user.userId;
    const result = await cartService.clearCart(userId);
    res.json(result);
  } catch (error) {
    console.error('Clear cart error:', error);
    res.status(500).json({ error: 'Failed to clear cart' });
  }
};
