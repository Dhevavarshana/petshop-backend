const express = require('express');
const router = express.Router();
const { getBlogs, getBlogById, createBlog, updateBlog, deleteBlog, addComment } = require('../controllers/blogController');
const { protect, admin } = require('../middleware/auth');

router.get('/', getBlogs);
router.get('/:id', getBlogById);
router.post('/', protect, admin, createBlog);
router.put('/:id', protect, admin, updateBlog);
router.delete('/:id', protect, admin, deleteBlog);
router.post('/:id/comments', protect, addComment);

module.exports = router;
