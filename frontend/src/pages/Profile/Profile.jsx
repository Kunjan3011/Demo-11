import { motion } from 'framer-motion'
import { User, Mail, Briefcase, Calendar } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'

function Profile() {
  const { user } = useAuthStore()

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <h1 className="text-3xl font-bold gradient-text">Profile</h1>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-effect rounded-xl p-8"
      >
        <div className="flex items-center gap-6 mb-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white text-3xl font-bold">
            {user?.full_name?.charAt(0) || user?.username?.charAt(0) || 'U'}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{user?.full_name || user?.username}</h2>
            <p className="text-slate-600">{user?.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-center gap-4 p-4 rounded-lg bg-slate-50">
            <Mail className="text-primary-600" size={24} />
            <div>
              <p className="text-sm text-slate-600">Email</p>
              <p className="font-semibold">{user?.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-lg bg-slate-50">
            <Briefcase className="text-primary-600" size={24} />
            <div>
              <p className="text-sm text-slate-600">Account Type</p>
              <p className="font-semibold capitalize">{user?.user_type}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-lg bg-slate-50">
            <User className="text-primary-600" size={24} />
            <div>
              <p className="text-sm text-slate-600">Username</p>
              <p className="font-semibold">{user?.username}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-lg bg-slate-50">
            <Calendar className="text-primary-600" size={24} />
            <div>
              <p className="text-sm text-slate-600">Member Since</p>
              <p className="font-semibold">2024</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Profile



