const userService = require('../services/userService');

// Get user profile
exports.getProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const profile = await userService.getProfile(userId);
    res.json({ user: profile });
  } catch (error) {
    if (error.message === 'User not found') {
      return res.status(404).json({ error: error.message });
    }
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
};

// Update user profile
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { name, phone, address } = req.body;

    const updatedProfile = await userService.updateProfile(userId, {
      name,
      phone,
      address
    });

    res.json({
      message: 'Profile updated successfully',
      user: updatedProfile
    });
  } catch (error) {
    if (error.message === 'No fields to update') {
      return res.status(400).json({ error: error.message });
    }
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
};
