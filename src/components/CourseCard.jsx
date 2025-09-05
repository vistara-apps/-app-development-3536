import React from 'react'
import { CheckCircle, Clock, Star } from 'lucide-react'
import ProgressBar from './ProgressBar'

const CourseCard = ({ course, onClick }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'text-green-400 bg-green-400/20'
      case 'Intermediate': return 'text-yellow-400 bg-yellow-400/20'
      case 'Advanced': return 'text-red-400 bg-red-400/20'
      default: return 'text-gray-400 bg-gray-400/20'
    }
  }

  return (
    <div 
      className="bg-dark-surface border border-dark-border rounded-lg p-6 hover:border-purple-500/50 transition-all cursor-pointer card-gradient"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-2">{course.title}</h3>
          <p className="text-gray-400 text-sm mb-3">{course.description}</p>
        </div>
        {course.completed && (
          <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 ml-2" />
        )}
      </div>

      <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span>{course.duration}</span>
        </div>
        <div className={`px-2 py-1 rounded-md text-xs font-medium ${getDifficultyColor(course.difficulty)}`}>
          {course.difficulty}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Progress</span>
          <span className="font-medium">{course.progress}%</span>
        </div>
        <ProgressBar current={course.progress} total={100} />
      </div>

      {course.progress > 0 && !course.completed && (
        <button className="w-full mt-4 bg-purple-500 hover:bg-purple-600 rounded-lg py-2 text-sm font-medium transition-colors">
          Continue Learning
        </button>
      )}

      {course.progress === 0 && (
        <button className="w-full mt-4 border border-purple-500 text-purple-400 hover:bg-purple-500/10 rounded-lg py-2 text-sm font-medium transition-colors">
          Start Course
        </button>
      )}

      {course.completed && (
        <button className="w-full mt-4 bg-green-500/20 text-green-400 rounded-lg py-2 text-sm font-medium cursor-default">
          Completed
        </button>
      )}
    </div>
  )
}

export default CourseCard