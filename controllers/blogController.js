const Blog = require('../models/Blog');

const getBlogs = async (req, res) => {
  const { category, search } = req.query;
  const filter = {};
  if (category) filter.category = category;
  if (search) filter.title = { $regex: search, $options: 'i' };
  const blogs = await Blog.find(filter).populate('author', 'name').sort({ createdAt: -1 });
  res.json(blogs);
};

const getBlogById = async (req, res) => {
  const blog = await Blog.findById(req.params.id).populate('author', 'name').populate('comments.user', 'name');
  if (!blog) return res.status(404).json({ message: 'Blog not found' });
  res.json(blog);
};

const createBlog = async (req, res) => {
  const blog = await Blog.create({ ...req.body, author: req.user._id });
  res.status(201).json(blog);
};

const updateBlog = async (req, res) => {
  const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!blog) return res.status(404).json({ message: 'Blog not found' });
  res.json(blog);
};

const deleteBlog = async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ message: 'Blog deleted' });
};

const addComment = async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) return res.status(404).json({ message: 'Blog not found' });
  blog.comments.push({ user: req.user._id, name: req.user.name, text: req.body.text });
  await blog.save();
  res.status(201).json({ message: 'Comment added' });
};

module.exports = { getBlogs, getBlogById, createBlog, updateBlog, deleteBlog, addComment };
