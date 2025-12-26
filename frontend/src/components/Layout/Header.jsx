import { Bell, Search } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'

function Header() {
  const { user } = useAuthStore()

  return (
    <header className="h-16 glass-effect border-b border-slate-200 flex items-center justify-between px-6">
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Search projects, contracts..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border-2 border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none bg-white/50"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-lg hover:bg-slate-100 transition-colors">
          <Bell size={20} className="text-slate-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-semibold">
            {user?.full_name?.charAt(0) || user?.username?.charAt(0) || 'U'}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header



