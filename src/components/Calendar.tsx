import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, startOfWeek, endOfWeek, isToday } from 'date-fns'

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

interface CalendarProps {
  events: Event[]
  onDateClick: (date: Date) => void
}

const Calendar = ({ events, onDateClick }: CalendarProps) => {
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const startDate = startOfWeek(monthStart)
  const endDate = endOfWeek(monthEnd)

  const days = useMemo(() => {
    return eachDayOfInterval({ start: startDate, end: endDate })
  }, [startDate, endDate])

  const getEventsForDate = (date: Date) => {
    return events.filter(event => isSameDay(new Date(event.date), date))
  }

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1))
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1))

  const getEventColor = (category: string) => {
    const colors = {
      'academic': 'bg-blue-500',
      'social': 'bg-green-500',
      'sports': 'bg-orange-500',
      'cultural': 'bg-purple-500',
      'technical': 'bg-red-500',
      'default': 'bg-gray-500'
    }
    return colors[category as keyof typeof colors] || colors.default
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={prevMonth}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
        >
          <ChevronLeft className="w-5 h-5" />
        </motion.button>
        
        <motion.h2
          key={currentMonth.toISOString()}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-gray-800"
        >
          {format(currentMonth, 'MMMM yyyy')}
        </motion.h2>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={nextMonth}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
        >
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Day Headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="text-center text-sm font-semibold text-gray-600 py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          const dayEvents = getEventsForDate(day)
          const isCurrentMonth = isSameMonth(day, currentMonth)
          const isCurrentDay = isToday(day)
          
          return (
            <motion.div
              key={day.toISOString()}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.01 }}
              className={`
                min-h-[120px] p-2 border border-gray-200 rounded-lg cursor-pointer
                transition-all duration-200 hover:shadow-md
                ${isCurrentMonth ? 'bg-white' : 'bg-gray-50'}
                ${isCurrentDay ? 'ring-2 ring-primary-500 bg-primary-50' : ''}
              `}
              onClick={() => onDateClick(day)}
            >
              {/* Date Number */}
              <div className={`
                text-sm font-medium mb-1
                ${isCurrentMonth ? 'text-gray-900' : 'text-gray-400'}
                ${isCurrentDay ? 'text-primary-700 font-bold' : ''}
              `}>
                {format(day, 'd')}
              </div>

              {/* Events */}
              <div className="space-y-1">
                <AnimatePresence>
                  {dayEvents.slice(0, 3).map((event, eventIndex) => (
                    <motion.div
                      key={event._id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ delay: eventIndex * 0.1 }}
                      className={`
                        text-xs p-1 rounded text-white truncate
                        ${getEventColor(event.category)}
                      `}
                      title={`${event.title} - ${event.time}`}
                    >
                      {event.title}
                    </motion.div>
                  ))}
                </AnimatePresence>
                
                {dayEvents.length > 3 && (
                  <div className="text-xs text-gray-500 text-center">
                    +{dayEvents.length - 3} more
                  </div>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Event Categories</h4>
        <div className="flex flex-wrap gap-3">
          {[
            { label: 'Academic', color: 'bg-blue-500' },
            { label: 'Social', color: 'bg-green-500' },
            { label: 'Sports', color: 'bg-orange-500' },
            { label: 'Cultural', color: 'bg-purple-500' },
            { label: 'Technical', color: 'bg-red-500' },
          ].map((category) => (
            <div key={category.label} className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
              <span className="text-xs text-gray-600">{category.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Calendar
