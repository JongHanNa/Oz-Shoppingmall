const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticateToken } = require('../middlewares/authMiddleware');

// All user routes require authentication
router.use(authenticateToken);

// GET /api/users/me - Get current user profile
router.get('/me', userController.getProfile);

// PUT /api/users/me - Update current user profile
router.put('/me', userController.updateProfile);

module.exports = router;
