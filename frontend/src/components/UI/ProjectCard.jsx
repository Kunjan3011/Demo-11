import { Link } from 'react-router-dom'
import { Calendar, DollarSign } from 'lucide-react'
import { format } from 'date-fns'

function ProjectCard({ project }) {
  const statusColors = {
    draft: 'bg-slate-100 text-slate-700',
    posted: 'bg-blue-100 text-blue-700',
    in_progress: 'bg-yellow-100 text-yellow-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
  }

  return (
    <Link
      to={`/projects/${project.id}`}
      className="block p-4 rounded-lg border-2 border-slate-200 hover:border-primary-300 hover:shadow-md transition-all duration-200 bg-white"
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-slate-900 flex-1">{project.title}</h3>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[project.status] || statusColors.draft}`}>
          {project.status.replace('_', ' ')}
        </span>
      </div>
      <p className="text-sm text-slate-600 mb-3 line-clamp-2">{project.description}</p>
      <div className="flex items-center gap-4 text-xs text-slate-500">
        {project.deadline && (
          <div className="flex items-center gap-1">
            <Calendar size={14} />
            <span>{format(new Date(project.deadline), 'MMM dd, yyyy')}</span>
          </div>
        )}
        {project.suggested_price && (
          <div className="flex items-center gap-1">
            <DollarSign size={14} />
            <span>${project.suggested_price.toLocaleString()}</span>
          </div>
        )}
      </div>
    </Link>
  )
}

export default ProjectCard



