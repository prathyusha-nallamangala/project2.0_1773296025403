const express = require('express');
const { getMenuItems, getMenuItemById, addMenuItem, updateMenuItem, toggleMenuItemAvailability } = require('../controllers/menuController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

// Public access for browsing menu items
router.get('/', getMenuItems);
router.get('/:id', getMenuItemById);

// Manager-only access for adding, updating, deactivating menu items
router.post('/', protect, authorizeRoles('manager', 'admin'), addMenuItem);
router.put('/:id', protect, authorizeRoles('manager', 'admin'), updateMenuItem);
router.patch('/:id/status', protect, authorizeRoles('manager', 'admin'), toggleMenuItemAvailability);

module.exports = router;
