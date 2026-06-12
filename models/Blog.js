const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: String,
  text: String,
}, { timestamps: true });

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  excerpt: String,
  image: String,
  category: { type: String, enum: ['Dog Care', 'Cat Care', 'Bird Care', 'Nutrition', 'Health', 'Training', 'General'] },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  comments: [commentSchema],
  tags: [String],
}, { timestamps: true });

module.exports = mongoose.model('Blog', blogSchema);
