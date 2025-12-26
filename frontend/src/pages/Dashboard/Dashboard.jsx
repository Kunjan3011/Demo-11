import { motion } from 'framer-motion'
import { useQuery } from 'react-query'
import { Briefcase, FileText, TrendingUp, Clock, DollarSign, CheckCircle } from 'lucide-react'
import api from '../../services/api'
import { useAuthStore } from '../../store/authStore'
import StatCard from '../../components/UI/StatCard'
import ProjectCard from '../../components/UI/ProjectCard'
import ContractCard from '../../components/UI/ContractCard'

function Dashboard() {
  const { userType } = useAuthStore()

  const { data: stats } = useQuery('dashboard-stats', async () => {
    const response = await api.get('/dashboard/stats')
    return response.data
  })

  const { data: recentProjects } = useQuery('recent-projects', async () => {
    const response = await api.get('/projects?limit=5')
    return response.data
  })

  const { data: recentContracts } = useQuery('recent-contracts', async () => {
    const response = await api.get('/contracts?limit=5')
    return response.data
  })

  const statCards = [
    {
      title: 'Active Projects',
      value: stats?.active_projects || 0,
      icon: Briefcase,
      color: 'from-blue-500 to-blue-600',
      change: '+12%',
    },
    {
      title: 'Contracts',
      value: stats?.total_contracts || 0,
      icon: FileText,
      color: 'from-purple-500 to-purple-600',
      change: '+8%',
    },
    {
      title: 'Completion Rate',
      value: `${stats?.completion_rate || 0}%`,
      icon: TrendingUp,
      color: 'from-green-500 to-green-600',
      change: '+5%',
    },
    {
      title: 'Pending Tasks',
      value: stats?.pending_tasks || 0,
      icon: Clock,
      color: 'from-orange-500 to-orange-600',
      change: '-3%',
    },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-effect rounded-2xl p-6"
      >
        <h1 className="text-3xl font-bold gradient-text mb-2">
          Welcome back! 👋
        </h1>
        <p className="text-slate-600">
          Here's what's happening with your {userType === 'client' ? 'projects' : 'contracts'} today.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </div>

      {/* Recent Projects and Contracts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Projects */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="glass-effect rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-900">Recent Projects</h2>
            <a href="/projects" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View all →
            </a>
          </div>
          <div className="space-y-3">
            {recentProjects?.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </motion.div>

        {/* Recent Contracts */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="glass-effect rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-900">Recent Contracts</h2>
            <a href="/contracts" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View all →
            </a>
          </div>
          <div className="space-y-3">
            {recentContracts?.map((contract) => (
              <ContractCard key={contract.id} contract={contract} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard



