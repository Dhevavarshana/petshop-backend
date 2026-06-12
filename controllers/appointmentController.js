const Appointment = require('../models/Appointment');

const createAppointment = async (req, res) => {
  const appointment = await Appointment.create({ ...req.body, user: req.user._id });
  res.status(201).json(appointment);
};

const getMyAppointments = async (req, res) => {
  const appointments = await Appointment.find({ user: req.user._id }).sort({ date: 1 });
  res.json(appointments);
};

const getAllAppointments = async (req, res) => {
  const appointments = await Appointment.find().populate('user', 'name email').sort({ date: 1 });
  res.json(appointments);
};

const updateAppointmentStatus = async (req, res) => {
  const appointment = await Appointment.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
  res.json(appointment);
};

const cancelAppointment = async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) return res.status(404).json({ message: 'Not found' });
  appointment.status = 'Cancelled';
  await appointment.save();
  res.json(appointment);
};

module.exports = { createAppointment, getMyAppointments, getAllAppointments, updateAppointmentStatus, cancelAppointment };
