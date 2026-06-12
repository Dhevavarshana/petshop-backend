const mongoose = require('mongoose');

const petSchema = new mongoose.Schema({
  name: { type: String, required: true },
  species: { type: String, required: true, enum: ['Dog', 'Cat', 'Bird', 'Fish', 'Rabbit', 'Other'] },
  breed: String,
  age: Number,
  gender: { type: String, enum: ['Male', 'Female'] },
  price: { type: Number, default: 0 },
  description: String,
  images: [String],
  isAdoptable: { type: Boolean, default: false },
  isAvailable: { type: Boolean, default: true },
  vaccinated: { type: Boolean, default: false },
  weight: Number,
  color: String,
}, { timestamps: true });

module.exports = mongoose.model('Pet', petSchema);
