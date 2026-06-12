const express = require('express');
const router = express.Router();
const { createAppointment, getMyAppointments, getAllAppointments, updateAppointmentStatus, cancelAppointment } = require('../controllers/appointmentController');
const { protect, admin } = require('../middleware/auth');

router.post('/', protect, createAppointment);
router.get('/my', protect, getMyAppointments);
router.get('/all', protect, admin, getAllAppointments);
router.put('/:id/status', protect, admin, updateAppointmentStatus);
router.put('/:id/cancel', protect, cancelAppointment);

module.exports = router;
