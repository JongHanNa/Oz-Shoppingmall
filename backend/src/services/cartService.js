const pool = require('../config/db');

// Get user's cart
exports.getCart = async (userId) => {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query(`
      SELECT
        c.id as cart_id,
        c.quantity,
        p.id as product_id,
        p.name,
        p.description,
        p.price,
        p.image_url,
        p.stock,
        (p.price * c.quantity) as subtotal
      FROM cart c
      JOIN products p ON c.product_id = p.id
      WHERE c.user_id = ?
      ORDER BY c.created_at DESC
    `, [userId]);

    const total = rows.reduce((sum, item) => sum + parseFloat(item.subtotal), 0);

    return { items: rows, total };
  } finally {
    connection.release();
  }
};

// Add item to cart
exports.addItem = async (userId, productId, quantity) => {
  const connection = await pool.getConnection();
  try {
    // Check if product exists and has enough stock
    const [products] = await connection.query(
      'SELECT stock FROM products WHERE id = ?',
      [productId]
    );

    if (products.length === 0) {
      throw new Error('Product not found');
    }

    if (products[0].stock < quantity) {
      throw new Error('Insufficient stock');
    }

    // Check if item already in cart
    const [existing] = await connection.query(
      'SELECT * FROM cart WHERE user_id = ? AND product_id = ?',
      [userId, productId]
    );

    if (existing.length > 0) {
      // Update quantity
      const newQuantity = existing[0].quantity + quantity;
      if (products[0].stock < newQuantity) {
        throw new Error('Insufficient stock');
      }

      await connection.query(
        'UPDATE cart SET quantity = ? WHERE user_id = ? AND product_id = ?',
        [newQuantity, userId, productId]
      );
    } else {
      // Insert new item
      await connection.query(
        'INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)',
        [userId, productId, quantity]
      );
    }

    return { message: 'Item added to cart' };
  } finally {
    connection.release();
  }
};

// Update cart item quantity
exports.updateItem = async (userId, productId, quantity) => {
  const connection = await pool.getConnection();
  try {
    if (quantity <= 0) {
      throw new Error('Quantity must be greater than 0');
    }

    // Check stock
    const [products] = await connection.query(
      'SELECT stock FROM products WHERE id = ?',
      [productId]
    );

    if (products.length === 0) {
      throw new Error('Product not found');
    }

    if (products[0].stock < quantity) {
      throw new Error('Insufficient stock');
    }

    const [result] = await connection.query(
      'UPDATE cart SET quantity = ? WHERE user_id = ? AND product_id = ?',
      [quantity, userId, productId]
    );

    if (result.affectedRows === 0) {
      throw new Error('Cart item not found');
    }

    return { message: 'Cart updated' };
  } finally {
    connection.release();
  }
};

// Remove item from cart
exports.removeItem = async (userId, productId) => {
  const connection = await pool.getConnection();
  try {
    const [result] = await connection.query(
      'DELETE FROM cart WHERE user_id = ? AND product_id = ?',
      [userId, productId]
    );

    if (result.affectedRows === 0) {
      throw new Error('Cart item not found');
    }

    return { message: 'Item removed from cart' };
  } finally {
    connection.release();
  }
};

// Clear cart
exports.clearCart = async (userId) => {
  const connection = await pool.getConnection();
  try {
    await connection.query('DELETE FROM cart WHERE user_id = ?', [userId]);
    return { message: 'Cart cleared' };
  } finally {
    connection.release();
  }
};
