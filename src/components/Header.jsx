import React from 'react'
import { TrendingUp, User, Bell, Settings } from 'lucide-react'

const Header = ({ currentView, onViewChange }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', active: currentView === 'dashboard' },
    { id: 'learning', label: 'Learn', active: currentView === 'learning' },
    { id: 'simulation', label: 'Practice', active: currentView === 'simulation' },
    { id: 'strategy', label: 'Strategy', active: currentView === 'strategy' },
    { id: 'risk', label: 'Risk Tools', active: currentView === 'risk' }
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-dark-surface border-b border-dark-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold">TradeStart</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                item.active
                  ? 'text-purple-400 bg-purple-500/10'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* User Actions */}
        <div className="flex items-center space-x-4">
          <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg">
            <Settings className="w-5 h-5" />
          </button>
          <button className="flex items-center space-x-2 px-3 py-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all">
            <User className="w-4 h-4" />
            <span className="text-sm font-medium">Pro</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
