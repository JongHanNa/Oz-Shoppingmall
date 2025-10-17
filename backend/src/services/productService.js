const pool = require('../config/db');

// Get all products
exports.getAllProducts = async () => {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query(
      'SELECT id, name, description, price, image_url, stock, category FROM products ORDER BY created_at DESC'
    );
    return rows;
  } finally {
    connection.release();
  }
};

// Get product by ID
exports.getProductById = async (id) => {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query(
      'SELECT id, name, description, price, image_url, stock, category FROM products WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      throw new Error('Product not found');
    }

    return rows[0];
  } finally {
    connection.release();
  }
};

// Get products by category
exports.getProductsByCategory = async (category) => {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query(
      'SELECT id, name, description, price, image_url, stock, category FROM products WHERE category = ? ORDER BY created_at DESC',
      [category]
    );
    return rows;
  } finally {
    connection.release();
  }
};
