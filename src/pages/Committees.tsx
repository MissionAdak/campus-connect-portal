import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Users, Search, Filter, Star, Loader2, AlertCircle } from 'lucide-react'
import CommitteeCard from '../components/CommitteeCard'
import axios from 'axios'
import { API_ENDPOINTS } from '../config/api'

interface Committee {
  _id: string
  name: string
  description: string
  category: string
  contact: {
    email: string
    phone?: string
    website?: string
  }
  members: Array<{
    name: string
    role: string
    email: string
  }>
  founded: string
  logo?: string
  achievements?: string[]
  isActive: boolean
}

const Committees = () => {
  const [committees, setCommittees] = useState<Committee[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')

  // Fetch committees from API
  useEffect(() => {
    const fetchCommittees = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await axios.get(API_ENDPOINTS.COMMITTEES)
        if (response.data.success) {
          setCommittees(response.data.data)
        } else {
          setError('Failed to fetch committees')
        }
      } catch (error) {
        console.error('Error fetching committees:', error)
        setError('Failed to fetch committees. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchCommittees()
    }, [])

  const categories = ['all', 'technical', 'cultural', 'sports', 'academic', 'social']

  const filteredCommittees = committees.filter(committee => {
    const matchesCategory = selectedCategory === 'all' || committee.category === selectedCategory
    const matchesSearch = committee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         committee.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleCommitteeClick = (committee: Committee) => {
    // Handle committee click - could open modal or navigate to committee details
    console.log('Committee clicked:', committee)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-16 h-16 text-primary-600 animate-spin mx-auto mb-4" />
          <p className="text-lg text-gray-600">Loading committees...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Error Loading Committees</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Campus Committees & Clubs
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover student organizations, professional societies, and cultural clubs. 
            Join communities that match your interests and expand your network.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
                      {[
              { label: 'Total Committees', value: committees.length, icon: Users, color: 'text-blue-600' },
              { label: 'Technical Clubs', value: committees.filter(c => c.category === 'technical').length, icon: Star, color: 'text-green-600' },
              { label: 'Cultural Groups', value: committees.filter(c => c.category === 'cultural').length, icon: Star, color: 'text-purple-600' },
              { label: 'Total Members', value: committees.reduce((sum, c) => sum + c.members.length, 0), icon: Users, color: 'text-orange-600' }
            ].map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="bg-white rounded-xl shadow-sm p-6 text-center"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 mb-3 ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-sm p-6 mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search committees..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="text-gray-500 w-5 h-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Committees Grid */}
        {filteredCommittees.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCommittees.map((committee, index) => (
              <motion.div
                key={committee._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <CommitteeCard committee={committee} onClick={() => handleCommitteeClick(committee)} />
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-center py-12"
          >
            <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No committees found</h3>
            <p className="text-gray-600">
              {searchTerm || selectedCategory !== 'all' 
                ? 'Try adjusting your search or filters'
                : 'No committees are available at the moment'
              }
            </p>
          </motion.div>
        )}

        {/* Join CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Get Involved?</h3>
            <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
              Joining a committee is a great way to develop skills, make friends, and contribute to campus life. 
              Find your perfect fit and start your journey today!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors duration-200"
            >
              Explore All Committees
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Committees
