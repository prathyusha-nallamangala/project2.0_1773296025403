const express = require('express');
const { registerUser, loginUser, getUserProfile } = require('../controllers/authController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

// For initial admin setup, you might make this temporarily public or handle it via a seed script
// For production, restrict this to 'admin' or 'manager' roles
router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', protect, getUserProfile);

module.exports = router;
