const mongoose = require('mongoose');

const adoptionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  pet: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet', required: true },
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  reason: String,
  hasOtherPets: { type: Boolean, default: false },
  documents: [String],
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  adminNote: String,
}, { timestamps: true });

module.exports = mongoose.model('AdoptionRequest', adoptionSchema);
