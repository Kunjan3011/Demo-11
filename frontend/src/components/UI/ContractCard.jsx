import { Link } from 'react-router-dom'
import { Calendar, DollarSign, User } from 'lucide-react'
import { format } from 'date-fns'

function ContractCard({ contract }) {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700',
    accepted: 'bg-blue-100 text-blue-700',
    in_progress: 'bg-purple-100 text-purple-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
  }

  return (
    <Link
      to={`/contracts/${contract.id}`}
      className="block p-4 rounded-lg border-2 border-slate-200 hover:border-primary-300 hover:shadow-md transition-all duration-200 bg-white"
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-slate-900 flex-1">
          Contract #{contract.id}
        </h3>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[contract.status] || statusColors.pending}`}>
          {contract.status.replace('_', ' ')}
        </span>
      </div>
      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2 text-slate-600">
          <DollarSign size={14} />
          <span className="font-semibold text-slate-900">${contract.agreed_price?.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-600">
          <Calendar size={14} />
          <span>Due: {format(new Date(contract.agreed_deadline), 'MMM dd, yyyy')}</span>
        </div>
      </div>
    </Link>
  )
}

export default ContractCard



