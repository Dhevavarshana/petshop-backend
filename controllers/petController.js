const Pet = require('../models/Pet');

const getPets = async (req, res) => {
  const { species, gender, minPrice, maxPrice, search, adoptable } = req.query;
  const filter = {};
  if (species) filter.species = species;
  if (gender) filter.gender = gender;
  if (adoptable) filter.isAdoptable = adoptable === 'true';
  if (minPrice || maxPrice) filter.price = { ...(minPrice && { $gte: minPrice }), ...(maxPrice && { $lte: maxPrice }) };
  if (search) filter.name = { $regex: search, $options: 'i' };
  const pets = await Pet.find(filter).sort({ createdAt: -1 });
  res.json(pets);
};

const getPetById = async (req, res) => {
  const pet = await Pet.findById(req.params.id);
  if (!pet) return res.status(404).json({ message: 'Pet not found' });
  res.json(pet);
};

const createPet = async (req, res) => {
  const pet = await Pet.create(req.body);
  res.status(201).json(pet);
};

const updatePet = async (req, res) => {
  const pet = await Pet.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!pet) return res.status(404).json({ message: 'Pet not found' });
  res.json(pet);
};

const deletePet = async (req, res) => {
  await Pet.findByIdAndDelete(req.params.id);
  res.json({ message: 'Pet deleted' });
};

module.exports = { getPets, getPetById, createPet, updatePet, deletePet };
