import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  content: {
    type: String,
    required: true,
    trim: true
  },
  author: {
    type: String,
    required: true,
    trim: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  category: {
    type: String,
    enum: ['question', 'notice', 'discussion', 'announcement'],
    default: 'discussion'
  },
  tags: [{
    type: String,
    trim: true
  }],
  likes: [{
    type: String,
    trim: true
  }],
  comments: [{
    author: String,
    content: String,
    date: {
      type: Date,
      default: Date.now
    }
  }],
  shares: {
    type: Number,
    default: 0
  },
  isPinned: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for efficient queries
postSchema.index({ createdAt: -1 });
postSchema.index({ category: 1, isActive: 1 });
postSchema.index({ author: 1 });

const Post = mongoose.model('Post', postSchema);

export default Post;
