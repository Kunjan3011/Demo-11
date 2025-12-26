import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, DollarSign, CheckCircle, Clock } from 'lucide-react'
import { useQuery } from 'react-query'
import { format } from 'date-fns'
import api from '../../services/api'

function ContractDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { data: contract, isLoading } = useQuery(
    ['contract', id],
    async () => {
      const response = await api.get(`/contracts/${id}`)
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

  if (!contract) {
    return <div>Contract not found</div>
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/contracts')}
          className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold gradient-text">Contract #{contract.id}</h1>
          <p className="text-slate-600 mt-1">Contract Details</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Milestones */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-effect rounded-xl p-6"
          >
            <h2 className="text-xl font-bold text-slate-900 mb-4">Milestones</h2>
            {contract.milestones?.length > 0 ? (
              <div className="space-y-4">
                {contract.milestones.map((milestone, index) => (
                  <div
                    key={milestone.id}
                    className="p-4 rounded-lg border-2 border-slate-200 bg-white"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-start gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          milestone.status === 'completed' ? 'bg-green-100' : 'bg-slate-100'
                        }`}>
                          {milestone.status === 'completed' ? (
                            <CheckCircle className="text-green-600" size={20} />
                          ) : (
                            <Clock className="text-slate-600" size={20} />
                          )}
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900">{milestone.title}</h3>
                          <p className="text-sm text-slate-600">{milestone.description}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        milestone.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {milestone.status}
                      </span>
                    </div>
                    {milestone.due_date && (
                      <p className="text-xs text-slate-500 ml-11">
                        Due: {format(new Date(milestone.due_date), 'MMM dd, yyyy')}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-600">No milestones yet.</p>
            )}
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contract Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-effect rounded-xl p-6"
          >
            <h2 className="text-xl font-bold text-slate-900 mb-4">Contract Info</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-slate-600 mb-1">Status</p>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  contract.status === 'completed' ? 'bg-green-100 text-green-700' :
                  contract.status === 'in_progress' ? 'bg-purple-100 text-purple-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {contract.status.replace('_', ' ')}
                </span>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1 flex items-center gap-2">
                  <DollarSign size={16} />
                  Agreed Price
                </p>
                <p className="font-semibold text-lg">${contract.agreed_price?.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1 flex items-center gap-2">
                  <Calendar size={16} />
                  Deadline
                </p>
                <p className="font-semibold">{format(new Date(contract.agreed_deadline), 'MMMM dd, yyyy')}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Created</p>
                <p className="font-semibold">{format(new Date(contract.created_at), 'MMMM dd, yyyy')}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default ContractDetail



