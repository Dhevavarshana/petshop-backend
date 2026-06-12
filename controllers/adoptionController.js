const AdoptionRequest = require('../models/AdoptionRequest');

const createAdoption = async (req, res) => {
  const exists = await AdoptionRequest.findOne({ user: req.user._id, pet: req.body.pet, status: 'Pending' });
  if (exists) return res.status(400).json({ message: 'Request already submitted' });
  const request = await AdoptionRequest.create({ ...req.body, user: req.user._id });
  res.status(201).json(request);
};

const getMyAdoptions = async (req, res) => {
  const requests = await AdoptionRequest.find({ user: req.user._id }).populate('pet', 'name species images');
  res.json(requests);
};

const getAllAdoptions = async (req, res) => {
  const requests = await AdoptionRequest.find().populate('user', 'name email').populate('pet', 'name species');
  res.json(requests);
};

const updateAdoptionStatus = async (req, res) => {
  const request = await AdoptionRequest.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status, adminNote: req.body.adminNote },
    { new: true }
  );
  if (!request) return res.status(404).json({ message: 'Request not found' });
  res.json(request);
};

module.exports = { createAdoption, getMyAdoptions, getAllAdoptions, updateAdoptionStatus };
