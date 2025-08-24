import { motion } from 'framer-motion'
import { Users, Calendar, ExternalLink, Star } from 'lucide-react'

interface Committee {
  _id: string
  name: string
  description: string
  category: string
  logo?: string
  contact: {
    email?: string
    phone?: string
    website?: string
  }
  members: Array<{
    name: string
    role: string
    email?: string
  }>
  founded: string
  achievements?: string[]
  isActive: boolean
}

interface CommitteeCardProps {
  committee: Committee
  onClick?: () => void
}

const CommitteeCard = ({ committee, onClick }: CommitteeCardProps) => {
  const getCategoryColor = (category: string) => {
    const colors = {
      'technical': 'bg-blue-100 text-blue-800 border-blue-200',
      'cultural': 'bg-purple-100 text-purple-800 border-purple-200',
      'sports': 'bg-orange-100 text-orange-800 border-orange-200',
      'academic': 'bg-green-100 text-green-800 border-green-200',
      'social': 'bg-pink-100 text-pink-800 border-pink-200',
      'default': 'bg-gray-100 text-gray-800 border-gray-200'
    }
    return colors[category as keyof typeof colors] || colors.default
  }

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6 cursor-pointer group"
      onClick={onClick}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          {/* Logo Placeholder */}
          <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
            {committee.name.charAt(0)}
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors duration-200">
              {committee.name}
            </h3>
            <p className="text-sm text-gray-500">{committee.category}</p>
          </div>
        </div>
        
        {/* Category Badge */}
        <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getCategoryColor(committee.category)}`}>
          {committee.category}
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
        {committee.description}
      </p>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Users className="w-4 h-4 text-primary-500" />
          <span>{committee.members.length} members</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4 text-primary-500" />
          <span>Founded {committee.founded}</span>
        </div>
        
        {committee.contact.website && (
          <div className="flex items-center space-x-2 text-sm text-primary-600">
            <ExternalLink className="w-4 h-4" />
            <span>Website</span>
          </div>
        )}
        
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Star className="w-4 h-4 text-primary-500" />
          <span>{committee.isActive ? 'Active' : 'Inactive'}</span>
        </div>
      </div>

      {/* Achievements */}
      {committee.achievements && committee.achievements.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center space-x-2 mb-2">
            <Star className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium text-gray-700">Recent Achievements</span>
          </div>
          <div className="space-y-1">
            {committee.achievements.slice(0, 2).map((achievement, index) => (
              <div key={index} className="text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded">
                {achievement}
              </div>
            ))}
            {committee.achievements.length > 2 && (
              <div className="text-xs text-gray-500 text-center">
                +{committee.achievements.length - 2} more
              </div>
            )}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex space-x-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex-1 btn-primary"
        >
          Join Committee
        </motion.button>
        
        {committee.contact.website && (
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={committee.contact.website}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary px-4"
          >
            Visit
          </motion.a>
        )}
      </div>
    </motion.div>
  )
}

export default CommitteeCard
