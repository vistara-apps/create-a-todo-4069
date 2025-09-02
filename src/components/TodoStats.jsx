import React from 'react'
import { Trash2 } from 'lucide-react'

const TodoStats = ({ completed, total, onClearCompleted }) => {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <div className="glass-effect border border-white/20 rounded-xl p-4 animate-slide-up">
      <div className="flex items-center justify-between mb-3">
        <div className="text-white text-sm">
          <span className="font-medium">{completed}</span> of <span className="font-medium">{total}</span> completed
        </div>
        {completed > 0 && (
          <button
            onClick={onClearCompleted}
            className="text-white/60 hover:text-red-300 transition-colors duration-200 p-1 rounded"
            title="Clear completed"
          >
            <Trash2 size={14} />
          </button>
        )}
      </div>
      
      <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-green-400 to-blue-500 transition-all duration-500 ease-out rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>
      
      <div className="text-center mt-2">
        <span className="text-white/80 text-xs font-medium">{percentage}% Complete</span>
      </div>
    </div>
  )
}

export default TodoStats