import React, { useState } from 'react'
import { ArrowLeft, Plus, TrendingUp, Settings, Play } from 'lucide-react'

const StrategyBuilder = ({ onBack }) => {
  const [selectedStrategy, setSelectedStrategy] = useState(null)
  const [backtestResults, setBacktestResults] = useState(null)
  const [isRunningBacktest, setIsRunningBacktest] = useState(false)

  const strategyTemplates = [
    {
      id: 1,
      name: 'Moving Average Crossover',
      description: 'Buy when short MA crosses above long MA, sell when it crosses below',
      parameters: {
        shortMA: 10,
        longMA: 20,
        stopLoss: 5,
        takeProfit: 10
      },
      difficulty: 'Beginner'
    },
    {
      id: 2,
      name: 'RSI Overbought/Oversold',
      description: 'Buy when RSI is oversold (below 30), sell when overbought (above 70)',
      parameters: {
        rsiPeriod: 14,
        oversoldLevel: 30,
        overboughtLevel: 70,
        stopLoss: 5
      },
      difficulty: 'Intermediate'
    },
    {
      id: 3,
      name: 'Bollinger Band Bounce',
      description: 'Buy at lower band, sell at upper band',
      parameters: {
        period: 20,
        standardDeviations: 2,
        stopLoss: 3,
        takeProfit: 8
      },
      difficulty: 'Advanced'
    }
  ]

  const handleRunBacktest = async () => {
    setIsRunningBacktest(true)
    
    // Simulate backtest running
    setTimeout(() => {
      setBacktestResults({
        totalReturn: 12.5,
        winRate: 68,
        totalTrades: 45,
        winningTrades: 31,
        losingTrades: 14,
        maxDrawdown: 8.2,
        sharpeRatio: 1.34,
        profitFactor: 1.8
      })
      setIsRunningBacktest(false)
    }, 3000)
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center mb-8">
        <button 
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-400 hover:text-white mr-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Dashboard</span>
        </button>
        <div>
          <h1 className="text-2xl font-bold">Strategy Builder</h1>
          <p className="text-gray-400">Create and backtest your trading strategies</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Strategy Templates */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Strategy Templates</h2>
            <button className="flex items-center space-x-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg transition-colors">
              <Plus className="w-4 h-4" />
              <span>Create Custom</span>
            </button>
          </div>
          
          <div className="space-y-4">
            {strategyTemplates.map((strategy) => (
              <div
                key={strategy.id}
                className={`bg-dark-surface border rounded-lg p-6 cursor-pointer transition-all ${
                  selectedStrategy?.id === strategy.id
                    ? 'border-purple-500 bg-purple-500/10'
                    : 'border-dark-border hover:border-gray-600'
                }`}
                onClick={() => setSelectedStrategy(strategy)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold mb-1">{strategy.name}</h3>
                    <p className="text-gray-400 text-sm">{strategy.description}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    strategy.difficulty === 'Beginner' ? 'bg-green-500/20 text-green-400' :
                    strategy.difficulty === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {strategy.difficulty}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                  {Object.entries(strategy.parameters).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-sm text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
                      <div className="font-semibold">{value}{key.includes('Level') || key.includes('Loss') || key.includes('Profit') ? '%' : ''}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strategy Details & Backtest */}
        <div className="space-y-6">
          {selectedStrategy ? (
            <>
              {/* Strategy Configuration */}
              <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Settings className="w-5 h-5 text-purple-400" />
                  <h3 className="font-semibold">Strategy Parameters</h3>
                </div>
                
                <div className="space-y-4">
                  {Object.entries(selectedStrategy.parameters).map(([key, value]) => (
                    <div key={key}>
                      <label className="block text-sm text-gray-400 mb-1 capitalize">
                        {key.replace(/([A-Z])/g, ' $1')}
                      </label>
                      <input
                        type="number"
                        defaultValue={value}
                        className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-white"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Backtest Controls */}
              <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
                <h3 className="font-semibold mb-4">Backtest Settings</h3>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Time Period</label>
                    <select className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-white">
                      <option>Last 1 Year</option>
                      <option>Last 2 Years</option>
                      <option>Last 5 Years</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Initial Capital</label>
                    <input
                      type="number"
                      defaultValue={10000}
                      className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-white"
                    />
                  </div>
                </div>

                <button
                  onClick={handleRunBacktest}
                  disabled={isRunningBacktest}
                  className="w-full flex items-center justify-center space-x-2 py-3 bg-purple-500 hover:bg-purple-600 disabled:bg-purple-500/50 rounded-lg transition-colors"
                >
                  <Play className="w-4 h-4" />
                  <span>{isRunningBacktest ? 'Running Backtest...' : 'Run Backtest'}</span>
                </button>
              </div>

              {/* Backtest Results */}
              {backtestResults && (
                <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <TrendingUp className="w-5 h-5 text-green-400" />
                    <h3 className="font-semibold">Backtest Results</h3>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">+{backtestResults.totalReturn}%</div>
                      <div className="text-sm text-gray-400">Total Return</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{backtestResults.winRate}%</div>
                      <div className="text-sm text-gray-400">Win Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold">{backtestResults.totalTrades}</div>
                      <div className="text-sm text-gray-400">Total Trades</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-red-400">-{backtestResults.maxDrawdown}%</div>
                      <div className="text-sm text-gray-400">Max Drawdown</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold">{backtestResults.sharpeRatio}</div>
                      <div className="text-sm text-gray-400">Sharpe Ratio</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold">{backtestResults.profitFactor}</div>
                      <div className="text-sm text-gray-400">Profit Factor</div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-dark-border">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Winning Trades</span>
                      <span className="text-green-400">{backtestResults.winningTrades}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Losing Trades</span>
                      <span className="text-red-400">{backtestResults.losingTrades}</span>
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="bg-dark-surface border border-dark-border rounded-lg p-6 text-center">
              <div className="text-gray-400 mb-2">
                <Settings className="w-12 h-12 mx-auto mb-3 opacity-50" />
              </div>
              <h3 className="font-semibold mb-2">Select a Strategy</h3>
              <p className="text-gray-400 text-sm">Choose a strategy template to configure and backtest</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default StrategyBuilder