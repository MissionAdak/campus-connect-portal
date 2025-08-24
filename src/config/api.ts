// API Configuration for different environments
const getApiBaseUrl = () => {
  // Check if we're in production (Vercel)
  if (import.meta.env?.PROD) {
    // Use environment variable from Vercel, fallback to production URL
    return import.meta.env?.VITE_API_BASE_URL || 'https://your-backend-name.onrender.com'
  }
  
  // Development - use localhost
  return 'http://localhost:5000'
}

export const API_BASE_URL = getApiBaseUrl()

// API endpoints
export const API_ENDPOINTS = {
  EVENTS: `${API_BASE_URL}/api/events`,
  COMMITTEES: `${API_BASE_URL}/api/committees`,
  POSTS: `${API_BASE_URL}/api/posts`,
  HEALTH: `${API_BASE_URL}/health`
}

// Log API configuration in development
if (import.meta.env?.DEV) {
  console.log('API Configuration:', {
    baseUrl: API_BASE_URL,
    endpoints: API_ENDPOINTS,
    environment: import.meta.env?.MODE
  })
}
