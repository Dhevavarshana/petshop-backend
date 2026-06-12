const express = require('express');
const router = express.Router();
const { getPets, getPetById, createPet, updatePet, deletePet } = require('../controllers/petController');
const { protect, admin } = require('../middleware/auth');

router.get('/', getPets);
router.get('/:id', getPetById);
router.post('/', protect, admin, createPet);
router.put('/:id', protect, admin, updatePet);
router.delete('/:id', protect, admin, deletePet);

module.exports = router;
