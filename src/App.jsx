import React, { useState } from 'react'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import LearningModule from './components/LearningModule'
import TradingSimulation from './components/TradingSimulation'
import StrategyBuilder from './components/StrategyBuilder'
import RiskManagementToolkit from './components/RiskManagementToolkit'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [userProgress, setUserProgress] = useState({
    completedCourses: 2,
    totalCourses: 8,
    currentStreak: 7,
    portfolioValue: 15420,
    totalReturn: 4.5
  })

  const handleViewChange = (view) => {
    setCurrentView(view)
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'learning':
        return <LearningModule onBack={() => setCurrentView('dashboard')} />
      case 'simulation':
        return <TradingSimulation onBack={() => setCurrentView('dashboard')} />
      case 'strategy':
        return <StrategyBuilder onBack={() => setCurrentView('dashboard')} />
      case 'risk':
        return <RiskManagementToolkit onBack={() => setCurrentView('dashboard')} />
      default:
        return <Dashboard userProgress={userProgress} onViewChange={handleViewChange} />
    }
  }

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text">
      <Header currentView={currentView} onViewChange={handleViewChange} />
      <main className="pt-16">
        {renderCurrentView()}
      </main>
    </div>
  )
}

export default App
