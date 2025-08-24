import express from 'express';
import Post from '../models/Post.js';

const router = express.Router();

// GET all posts
router.get('/', async (req, res) => {
  try {
    const { category, author, isActive, sortBy = 'createdAt', order = 'desc' } = req.query;
    let filter = {};

    // Apply filters if provided
    if (category) filter.category = category;
    if (author) filter.author = author;
    if (isActive !== undefined) filter.isActive = isActive === 'true';

    // Build sort object
    const sortOrder = order === 'asc' ? 1 : -1;
    const sortObj = {};
    sortObj[sortBy] = sortOrder;

    const posts = await Post.find(filter).sort(sortObj);
    
    res.json({
      success: true,
      count: posts.length,
      data: posts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching posts',
      error: error.message
    });
  }
});

// GET single post by ID
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    res.json({
      success: true,
      data: post
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching post',
      error: error.message
    });
  }
});

// POST new post
router.post('/', async (req, res) => {
  try {
    const { 
      title, 
      content, 
      author, 
      category, 
      tags, 
      isPinned 
    } = req.body;

    // Validate required fields
    if (!title || !content || !author) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: title, content, and author'
      });
    }

    const post = new Post({
      title,
      content,
      author,
      category: category || 'discussion',
      tags: tags || [],
      isPinned: isPinned || false
    });

    const savedPost = await post.save();

    res.status(201).json({
      success: true,
      message: 'Post created successfully',
      data: savedPost
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating post',
      error: error.message
    });
  }
});

// PUT update post
router.put('/:id', async (req, res) => {
  try {
    const { 
      title, 
      content, 
      category, 
      tags, 
      isPinned, 
      isActive 
    } = req.body;

    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Update fields if provided
    if (title) post.title = title;
    if (content) post.content = content;
    if (category) post.category = category;
    if (tags) post.tags = tags;
    if (isPinned !== undefined) post.isPinned = isPinned;
    if (isActive !== undefined) post.isActive = isActive;

    post.updatedAt = new Date();
    const updatedPost = await post.save();

    res.json({
      success: true,
      message: 'Post updated successfully',
      data: updatedPost
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating post',
      error: error.message
    });
  }
});

// DELETE post (soft delete by setting isActive to false)
router.delete('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    post.isActive = false;
    post.updatedAt = new Date();
    await post.save();

    res.json({
      success: true,
      message: 'Post deleted successfully',
      data: post
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting post',
      error: error.message
    });
  }
});

// POST like/unlike a post
router.post('/:id/like', async (req, res) => {
  try {
    const { userId } = req.body;
    
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: 'User ID is required'
      });
    }

    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    const likeIndex = post.likes.indexOf(userId);
    
    if (likeIndex > -1) {
      // Unlike
      post.likes.splice(likeIndex, 1);
    } else {
      // Like
      post.likes.push(userId);
    }

    await post.save();

    res.json({
      success: true,
      message: likeIndex > -1 ? 'Post unliked' : 'Post liked',
      data: { likes: post.likes }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating like',
      error: error.message
    });
  }
});

// POST add comment to a post
router.post('/:id/comment', async (req, res) => {
  try {
    const { author, content } = req.body;
    
    if (!author || !content) {
      return res.status(400).json({
        success: false,
        message: 'Author and content are required'
      });
    }

    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    post.comments.push({
      author,
      content,
      date: new Date()
    });

    await post.save();

    res.json({
      success: true,
      message: 'Comment added successfully',
      data: { comments: post.comments }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error adding comment',
      error: error.message
    });
  }
});

export default router;
