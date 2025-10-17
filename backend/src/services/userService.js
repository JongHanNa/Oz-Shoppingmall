const pool = require('../config/db');

// Get user profile
exports.getProfile = async (userId) => {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query(
      'SELECT id, email, name, phone, address, created_at FROM users WHERE id = ?',
      [userId]
    );

    if (rows.length === 0) {
      throw new Error('User not found');
    }

    return rows[0];
  } finally {
    connection.release();
  }
};

// Update user profile
exports.updateProfile = async (userId, updates) => {
  const connection = await pool.getConnection();
  try {
    const { name, phone, address } = updates;

    // Build dynamic update query
    const fields = [];
    const values = [];

    if (name !== undefined) {
      fields.push('name = ?');
      values.push(name);
    }
    if (phone !== undefined) {
      fields.push('phone = ?');
      values.push(phone);
    }
    if (address !== undefined) {
      fields.push('address = ?');
      values.push(address);
    }

    if (fields.length === 0) {
      throw new Error('No fields to update');
    }

    values.push(userId);

    await connection.query(
      `UPDATE users SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    // Return updated profile
    return await exports.getProfile(userId);
  } finally {
    connection.release();
  }
};
