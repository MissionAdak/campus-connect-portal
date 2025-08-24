import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, Users, Tag } from 'lucide-react'

interface Event {
  _id: string
  title: string
  date: string
  time: string
  location: string
  description: string
  category: string
  committee: string
  attendees?: string[]
}

interface EventCardProps {
  event: Event
  onClick?: () => void
}

const EventCard = ({ event, onClick }: EventCardProps) => {
  const getCategoryColor = (category: string) => {
    const colors = {
      'academic': 'bg-blue-100 text-blue-800 border-blue-200',
      'social': 'bg-green-100 text-green-800 border-green-200',
      'sports': 'bg-orange-100 text-orange-800 border-orange-200',
      'cultural': 'bg-purple-100 text-purple-800 border-purple-200',
      'technical': 'bg-red-100 text-red-800 border-red-200',
      'default': 'bg-gray-100 text-gray-800 border-gray-200'
    }
    return colors[category as keyof typeof colors] || colors.default
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    })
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
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors duration-200">
            {event.title}
          </h3>
          <p className="text-sm text-gray-600 mt-1 line-clamp-2">
            {event.description}
          </p>
        </div>
        
        {/* Category Badge */}
        <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getCategoryColor(event.category)}`}>
          {event.category}
        </div>
      </div>

      {/* Event Details */}
      <div className="space-y-3">
        <div className="flex items-center space-x-3 text-sm text-gray-600">
          <Calendar className="w-4 h-4 text-primary-500" />
          <span>{formatDate(event.date)}</span>
        </div>
        
        <div className="flex items-center space-x-3 text-sm text-gray-600">
          <Clock className="w-4 h-4 text-primary-500" />
          <span>{event.time}</span>
        </div>
        
        <div className="flex items-center space-x-3 text-sm text-gray-600">
          <MapPin className="w-4 h-4 text-primary-500" />
          <span>{event.location}</span>
        </div>

        {/* Committee */}
        <div className="flex items-center space-x-3 text-sm text-gray-600">
          <Tag className="w-4 h-4 text-primary-500" />
          <span>{event.committee}</span>
        </div>

        {/* Attendees */}
        {event.attendees && event.attendees.length > 0 && (
          <div className="flex items-center space-x-3 text-sm text-gray-600">
            <Users className="w-4 h-4 text-primary-500" />
            <span>{event.attendees.length} attendees</span>
          </div>
        )}
      </div>

      {/* Action Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mt-4 w-full btn-primary"
      >
        View Details
      </motion.button>
    </motion.div>
  )
}

export default EventCard
