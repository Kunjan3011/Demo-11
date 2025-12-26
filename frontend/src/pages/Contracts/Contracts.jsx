import { useState } from 'react'
import { motion } from 'framer-motion'
import { Filter, Search } from 'lucide-react'
import { useQuery } from 'react-query'
import api from '../../services/api'
import ContractCard from '../../components/UI/ContractCard'

function Contracts() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const { data: contracts, isLoading } = useQuery('contracts', async () => {
    const response = await api.get('/contracts')
    return response.data
  })

  const filteredContracts = contracts?.filter((contract) => {
    const matchesStatus = statusFilter === 'all' || contract.status === statusFilter
    return matchesStatus
  }) || []

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold gradient-text mb-2">Contracts</h1>
        <p className="text-slate-600">View and manage all your contracts</p>
      </div>

      {/* Filters */}
      <div className="glass-effect rounded-xl p-4 flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Search contracts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={20} className="text-slate-600" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-field"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="accepted">Accepted</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Contracts Grid */}
      {isLoading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent"></div>
        </div>
      ) : filteredContracts.length === 0 ? (
        <div className="glass-effect rounded-xl p-12 text-center">
          <p className="text-slate-600 text-lg">No contracts found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredContracts.map((contract, index) => (
            <motion.div
              key={contract.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <ContractCard contract={contract} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Contracts



