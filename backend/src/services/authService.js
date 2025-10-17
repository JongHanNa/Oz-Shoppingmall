const pool = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Signup function
exports.signup = async (email, password, name) => {
  const connection = await pool.getConnection();
  try {
    // Check if user already exists
    const [rows] = await connection.query('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length > 0) {
      throw new Error('User with this email already exists');
    }

    // Hash password with 10 salt rounds
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user into database
    const [result] = await connection.query(
      'INSERT INTO users (email, password, name) VALUES (?, ?, ?)',
      [email, hashedPassword, name]
    );

    return result.insertId;
  } finally {
    connection.release();
  }
};

// Login function
exports.login = async (email, password) => {
  const connection = await pool.getConnection();
  try {
    // Find user by email
    const [rows] = await connection.query('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length === 0) {
      throw new Error('Invalid email or password');
    }

    const user = rows[0];

    // Verify password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error('Invalid email or password');
    }

    // Generate JWT token
    const payload = {
      userId: user.id,
      email: user.email,
      name: user.name
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: '1h'
    });

    return { token, user: { id: user.id, email: user.email, name: user.name } };
  } finally {
    connection.release();
  }
};
