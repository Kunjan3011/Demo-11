import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, User, UserPlus } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'
import api from '../../services/api'

function Register() {
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    full_name: '',
    user_type: 'client',
  })
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuthStore()

  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log('📝 Form submitted with data:', formData)
    setError('')
    setIsLoading(true)

    try {
      console.log('🚀 Sending registration request...')
      console.log('📤 Request URL:', '/api/v1/auth/register')
      console.log('📤 Request Data:', JSON.stringify(formData, null, 2))
      
      const response = await api.post('/auth/register', formData)
      
      console.log('✅ Registration successful!')
      console.log('📥 Response:', response.data)
      
      if (response.data.user && response.data.access_token) {
        login(response.data.user, response.data.access_token)
        console.log('✅ User logged in, navigating to dashboard...')
        navigate('/')
      } else {
        console.error('❌ Invalid response format:', response.data)
        setError('Registration successful but response format is invalid')
      }
    } catch (err) {
      console.error('❌ Registration error:', err)
      console.error('Error details:', {
        message: err.message,
        response: err.response,
        request: err.request,
        config: err.config,
        status: err.response?.status,
        statusText: err.response?.statusText,
        data: err.response?.data
      })
      
      const errorMessage = err.response?.data?.detail || 
                          err.response?.data?.message || 
                          err.message || 
                          'Registration failed. Please try again.'
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="glass-effect rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold gradient-text mb-2">Create Account</h1>
            <p className="text-slate-600">Sign up to get started</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  className="input-field pl-10"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Username *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="input-field pl-10"
                  placeholder="johndoe"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="input-field pl-10"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password *
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="input-field pl-10"
                  placeholder="••••••••"
                  required
                  minLength={8}
                  maxLength={72}
                />
                <p className="text-xs text-slate-500 mt-1">
                  Password must be 8-72 characters (bcrypt limit: 72 bytes)
                </p>
                {formData.password && (
                  <p className={`text-xs mt-1 ${
                    formData.password.length < 8 
                      ? 'text-red-500' 
                      : formData.password.length > 72 
                        ? 'text-red-500' 
                        : 'text-green-600'
                  }`}>
                    {formData.password.length < 8 
                      ? `Too short (minimum 8 characters)` 
                      : formData.password.length > 72 
                        ? `Too long (maximum 72 characters)` 
                        : `✓ ${formData.password.length} characters`
                    }
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                I am a *
              </label>
              <select
                name="user_type"
                value={formData.user_type}
                onChange={handleChange}
                className="input-field"
                required
              >
                <option value="client">Client</option>
                <option value="freelancer">Freelancer</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
              ) : (
                <>
                  <UserPlus size={20} />
                  Sign Up
                </>
              )}
            </button>
          </form>
          
          {/* Debug: Test API Connection */}
          <div className="mt-4 p-3 bg-slate-100 rounded-lg">
            <p className="text-xs text-slate-600 mb-2">Debug: Test API Connection</p>
            <button
              type="button"
              onClick={async () => {
                console.log('🧪 Testing API connection...')
                try {
                  const testResponse = await fetch('/api/v1/health')
                  const testData = await testResponse.json()
                  console.log('✅ API Connection Test:', testData)
                  alert(`API Connection: ✅\n${JSON.stringify(testData, null, 2)}`)
                } catch (err) {
                  console.error('❌ API Connection Test Failed:', err)
                  alert(`API Connection: ❌\n${err.message}`)
                }
              }}
              className="text-xs px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Test Connection
            </button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-slate-600">
              Already have an account?{' '}
              <Link to="/login" className="text-primary-600 hover:text-primary-700 font-semibold">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Register
