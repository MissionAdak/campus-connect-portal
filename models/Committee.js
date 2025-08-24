import mongoose from 'mongoose';

const committeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    unique: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  logo: {
    type: String,
    default: '/default-logo.png'
  },
  contact: {
    email: {
      type: String,
      required: true,
      trim: true
    },
    phone: {
      type: String,
      trim: true
    },
    website: {
      type: String,
      trim: true
    }
  },
  members: [{
    name: String,
    role: String,
    email: String
  }],
  founded: {
    type: Date,
    default: Date.now
  },
  achievements: [{
    title: String,
    description: String,
    date: Date
  }],
  category: {
    type: String,
    enum: ['technical', 'cultural', 'sports', 'academic', 'social'],
    default: 'technical'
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
committeeSchema.index({ name: 1, category: 1 });
committeeSchema.index({ isActive: 1 });

const Committee = mongoose.model('Committee', committeeSchema);

export default Committee;
