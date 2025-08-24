import { motion } from 'framer-motion'
import { MessageSquare, Heart, Share, Clock } from 'lucide-react'

interface Post {
  _id: string
  title: string
  content: string
  author: string
  date: string
  category: string
  tags: string[]
  likes: string[]
  comments: Array<{
    author: string
    content: string
    date: string
  }>
  shares: number
  isPinned: boolean
  isActive: boolean
}

interface PostCardProps {
  post: Post
  onClick?: () => void
}

const PostCard = ({ post, onClick }: PostCardProps) => {
  const getCategoryColor = (category: string) => {
    const colors = {
      'question': 'bg-blue-100 text-blue-800 border-blue-200',
      'announcement': 'bg-green-100 text-green-800 border-green-200',
      'discussion': 'bg-purple-100 text-purple-800 border-purple-200',
      'event': 'bg-orange-100 text-orange-800 border-orange-200',
      'general': 'bg-gray-100 text-gray-800 border-gray-200',
      'default': 'bg-gray-100 text-gray-800 border-gray-200'
    }
    return colors[category as keyof typeof colors] || colors.default
  }

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`
    return date.toLocaleDateString()
  }

  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6 cursor-pointer group"
      onClick={onClick}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          {/* Avatar */}
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white font-semibold">
            {post.author.charAt(0).toUpperCase()}
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900">{post.author}</h4>
            <p className="text-sm text-gray-500">Student</p>
          </div>
        </div>
        
        {/* Category Badge */}
        <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getCategoryColor(post.category)}`}>
          {post.category}
        </div>
      </div>

      {/* Content */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors duration-200">
          {post.title}
        </h3>
        <p className="text-gray-600 text-sm line-clamp-3">
          {post.content}
        </p>
      </div>

      {/* Tags */}
      {post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full hover:bg-gray-200 transition-colors duration-200"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Stats and Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{formatTimeAgo(post.date)}</span>
          </div>
          
          <div className="flex items-center space-x-1">
            <MessageSquare className="w-4 h-4" />
            <span>{post.comments.length}</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center space-x-1 px-3 py-1 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors duration-200"
          >
            <Heart className="w-4 h-4" />
            <span>{post.likes.length}</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center space-x-1 px-3 py-1 text-gray-500 hover:text-blue-500 hover:bg-blue-50 rounded-full transition-colors duration-200"
          >
            <Share className="w-4 h-4" />
            <span>{post.shares}</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export default PostCard
