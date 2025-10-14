const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

// GET /api/posts - Get all posts
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching posts', error: error.message });
  }
});

// GET /api/posts/:id - Get a single post by ID
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching post', error: error.message });
  }
});

// POST /api/posts - Create a new post
router.post('/', async (req, res) => {
  try {
    const { title, content, author, tags } = req.body;
    
    // Validation
    if (!title || !content || !author) {
      return res.status(400).json({ 
        message: 'Title, content, and author are required' 
      });
    }

    const post = new Post({
      title,
      content,
      author,
      tags: tags || []
    });

    const savedPost = await post.save();
    res.status(201).json(savedPost);
  } catch (error) {
    res.status(500).json({ message: 'Error creating post', error: error.message });
  }
});

// PUT /api/posts/:id - Update a post
router.put('/:id', async (req, res) => {
  try {
    const { title, content, author, tags } = req.body;
    
    // Validation
    if (!title || !content || !author) {
      return res.status(400).json({ 
        message: 'Title, content, and author are required' 
      });
    }

    const post = await Post.findByIdAndUpdate(
      req.params.id,
      {
        title,
        content,
        author,
        tags: tags || [],
        updatedAt: Date.now()
      },
      { new: true, runValidators: true }
    );

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Error updating post', error: error.message });
  }
});

// DELETE /api/posts/:id - Delete a post
router.delete('/:id', async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting post', error: error.message });
  }
});

module.exports = router;
