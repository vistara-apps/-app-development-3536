import React from 'react'
import CourseCard from './CourseCard'
import ProgressBar from './ProgressBar'
import MarketChart from './MarketChart'
import { TrendingUp, Target, BookOpen, BarChart3 } from 'lucide-react'

const Dashboard = ({ userProgress, onViewChange }) => {
  const courses = [
    {
      id: 1,
      title: 'Market Fundamentals',
      description: 'Learn the basics of financial markets and trading principles',
      progress: 100,
      duration: '2h 30m',
      difficulty: 'Beginner',
      completed: true
    },
    {
      id: 2,
      title: 'Technical Analysis',
      description: 'Master chart patterns and technical indicators',
      progress: 75,
      duration: '3h 15m',
      difficulty: 'Intermediate',
      completed: false
    },
    {
      id: 3,
      title: 'Risk Management',
      description: 'Essential strategies for protecting your capital',
      progress: 45,
      duration: '2h 45m',
      difficulty: 'Intermediate',
      completed: false
    },
    {
      id: 4,
      title: 'Options Trading',
      description: 'Advanced options strategies and techniques',
      progress: 0,
      duration: '4h 20m',
      difficulty: 'Advanced',
      completed: false
    }
  ]

  const stats = [
    {
      title: 'Portfolio Value',
      value: `$${userProgress.portfolioValue.toLocaleString()}`,
      change: `+${userProgress.totalReturn}%`,
      icon: TrendingUp,
      positive: true
    },
    {
      title: 'Courses Completed',
      value: `${userProgress.completedCourses}/${userProgress.totalCourses}`,
      change: `${Math.round((userProgress.completedCourses / userProgress.totalCourses) * 100)}%`,
      icon: BookOpen,
      positive: true
    },
    {
      title: 'Learning Streak',
      value: `${userProgress.currentStreak} days`,
      change: '+2 days',
      icon: Target,
      positive: true
    },
    {
      title: 'Simulations Run',
      value: '24',
      change: '+6 this week',
      icon: BarChart3,
      positive: true
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome back, Trader!</h1>
        <p className="text-gray-400">Continue your journey to confident trading</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-dark-surface border border-dark-border rounded-lg p-6 card-gradient">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <stat.icon className="w-5 h-5 text-purple-400" />
              </div>
              <span className={`text-sm ${stat.positive ? 'text-green-400' : 'text-red-400'}`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
            <p className="text-gray-400 text-sm">{stat.title}</p>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Courses Section */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Learning Path</h2>
            <button 
              onClick={() => onViewChange('learning')}
              className="text-purple-400 hover:text-purple-300 text-sm font-medium"
            >
              View All
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses.map((course) => (
              <CourseCard 
                key={course.id} 
                course={course} 
                onClick={() => onViewChange('learning')}
              />
            ))}
          </div>
        </div>

        {/* Side Panel */}
        <div className="space-y-6">
          {/* Market Overview */}
          <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Market Overview</h3>
            <MarketChart />
          </div>

          {/* Quick Actions */}
          <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button 
                onClick={() => onViewChange('simulation')}
                className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 rounded-lg p-3 text-left transition-all"
              >
                <div className="font-medium">Start Trading Simulation</div>
                <div className="text-sm text-purple-100">Practice with virtual money</div>
              </button>
              <button 
                onClick={() => onViewChange('strategy')}
                className="w-full bg-dark-bg hover:bg-white/5 border border-dark-border rounded-lg p-3 text-left transition-all"
              >
                <div className="font-medium">Build Strategy</div>
                <div className="text-sm text-gray-400">Create and backtest strategies</div>
              </button>
              <button 
                onClick={() => onViewChange('risk')}
                className="w-full bg-dark-bg hover:bg-white/5 border border-dark-border rounded-lg p-3 text-left transition-all"
              >
                <div className="font-medium">Risk Management</div>
                <div className="text-sm text-gray-400">Calculate position sizes & risk</div>
              </button>
            </div>
          </div>

          {/* Progress Overview */}
          <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Learning Progress</h3>
            <ProgressBar 
              current={userProgress.completedCourses} 
              total={userProgress.totalCourses} 
              label="Courses Completed"
            />
            <div className="mt-4 text-sm text-gray-400">
              Keep up the great work! You're {Math.round((userProgress.completedCourses / userProgress.totalCourses) * 100)}% complete.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
