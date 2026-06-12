const express = require('express');
const router = express.Router();
const { createAdoption, getMyAdoptions, getAllAdoptions, updateAdoptionStatus } = require('../controllers/adoptionController');
const { protect, admin } = require('../middleware/auth');

router.post('/', protect, createAdoption);
router.get('/my', protect, getMyAdoptions);
router.get('/all', protect, admin, getAllAdoptions);
router.put('/:id/status', protect, admin, updateAdoptionStatus);

module.exports = router;
