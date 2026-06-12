const express = require('express');
const router = express.Router();
const { getDashboard, getUsers, toggleBlockUser, deleteUser } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/auth');

router.get('/dashboard', protect, admin, getDashboard);
router.get('/users', protect, admin, getUsers);
router.put('/users/:id/block', protect, admin, toggleBlockUser);
router.delete('/users/:id', protect, admin, deleteUser);

module.exports = router;
