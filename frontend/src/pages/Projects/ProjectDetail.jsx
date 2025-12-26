import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, DollarSign, Users, Edit, Trash2 } from 'lucide-react'
import { useQuery } from 'react-query'
import { format } from 'date-fns'
import api from '../../services/api'

function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { data: project, isLoading } = useQuery(
    ['project', id],
    async () => {
      const response = await api.get(`/projects/${id}`)
      return response.data
    }
  )

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent"></div>
      </div>
    )
  }

  if (!project) {
    return <div>Project not found</div>
  }

  const statusColors = {
    draft: 'bg-slate-100 text-slate-700',
    posted: 'bg-blue-100 text-blue-700',
    in_progress: 'bg-yellow-100 text-yellow-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/projects')}
          className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold gradient-text">{project.title}</h1>
          <p className="text-slate-600 mt-1">Project Details</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary flex items-center gap-2">
            <Edit size={18} />
            Edit
          </button>
          <button className="px-4 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors">
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-effect rounded-xl p-6"
          >
            <h2 className="text-xl font-bold text-slate-900 mb-4">Description</h2>
            <p className="text-slate-700 leading-relaxed">{project.description || 'No description provided.'}</p>
          </motion.div>

          {/* Contracts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-effect rounded-xl p-6"
          >
            <h2 className="text-xl font-bold text-slate-900 mb-4">Contracts</h2>
            {project.contracts?.length > 0 ? (
              <div className="space-y-3">
                {project.contracts.map((contract) => (
                  <div
                    key={contract.id}
                    className="p-4 rounded-lg border-2 border-slate-200 hover:border-primary-300 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">Contract #{contract.id}</p>
                        <p className="text-sm text-slate-600">Freelancer ID: {contract.freelancer_id}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${contract.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {contract.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-600">No contracts yet.</p>
            )}
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Project Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-effect rounded-xl p-6"
          >
            <h2 className="text-xl font-bold text-slate-900 mb-4">Project Info</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-slate-600 mb-1">Status</p>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${statusColors[project.status] || statusColors.draft}`}>
                  {project.status.replace('_', ' ')}
                </span>
              </div>
              {project.deadline && (
                <div>
                  <p className="text-sm text-slate-600 mb-1 flex items-center gap-2">
                    <Calendar size={16} />
                    Deadline
                  </p>
                  <p className="font-semibold">{format(new Date(project.deadline), 'MMMM dd, yyyy')}</p>
                </div>
              )}
              {project.suggested_price && (
                <div>
                  <p className="text-sm text-slate-600 mb-1 flex items-center gap-2">
                    <DollarSign size={16} />
                    Suggested Price
                  </p>
                  <p className="font-semibold text-lg">${project.suggested_price.toLocaleString()}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-slate-600 mb-1">Created</p>
                <p className="font-semibold">{format(new Date(project.created_at), 'MMMM dd, yyyy')}</p>
              </div>
            </div>
          </motion.div>

          {/* Suggested Resources */}
          {project.suggested_resources && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-effect rounded-xl p-6"
            >
              <h2 className="text-xl font-bold text-slate-900 mb-4">Suggested Resources</h2>
              <p className="text-slate-700">{project.suggested_resources}</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProjectDetail



