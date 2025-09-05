import React from 'react'

const ProgressBar = ({ current, total, label, variant = 'default' }) => {
  const percentage = Math.min(Math.max((current / total) * 100, 0), 100)
  
  const getBarColor = () => {
    switch (variant) {
      case 'success': return 'bg-green-500'
      case 'warning': return 'bg-yellow-500'
      case 'danger': return 'bg-red-500'
      default: return 'bg-gradient-to-r from-purple-500 to-blue-500'
    }
  }

  return (
    <div className="w-full">
      {label && (
        <div className="flex items-center justify-between mb-2 text-sm">
          <span className="text-gray-400">{label}</span>
          <span className="font-medium">{Math.round(percentage)}%</span>
        </div>
      )}
      <div className="w-full bg-dark-bg rounded-full h-2">
        <div 
          className={`h-2 rounded-full transition-all duration-300 ${getBarColor()}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

export default ProgressBar