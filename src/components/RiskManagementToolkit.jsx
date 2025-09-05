import React, { useState, useEffect } from 'react'
import { Calculator, TrendingUp, Shield, AlertTriangle, Target, PieChart } from 'lucide-react'
import { 
  calculatePositionSize, 
  calculateRiskReward, 
  calculateDiversification,
  generateRiskAssessment 
} from '../utils/riskCalculations'
import { useProgressStore } from '../store'

const RiskManagementToolkit = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('position-sizing')
  const [calculations, setCalculations] = useState({})
  const { portfolioData } = useProgressStore()

  const tabs = [
    { id: 'position-sizing', label: 'Position Sizing', icon: Calculator },
    { id: 'risk-reward', label: 'Risk/Reward', icon: Target },
    { id: 'diversification', label: 'Diversification', icon: PieChart },
    { id: 'assessment', label: 'Risk Assessment', icon: Shield }
  ]

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Risk Management Toolkit</h1>
          <p className="text-gray-400">Essential tools for protecting your capital</p>
        </div>
        <button
          onClick={onBack}
          className="px-4 py-2 bg-dark-surface border border-dark-border rounded-lg hover:bg-white/5 transition-colors"
        >
          Back to Dashboard
        </button>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-8 bg-dark-surface rounded-lg p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
              activeTab === tab.id
                ? 'bg-purple-500 text-white'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
        {activeTab === 'position-sizing' && <PositionSizingCalculator />}
        {activeTab === 'risk-reward' && <RiskRewardCalculator />}
        {activeTab === 'diversification' && <DiversificationAnalyzer portfolioData={portfolioData} />}
        {activeTab === 'assessment' && <RiskAssessment portfolioData={portfolioData} />}
      </div>
    </div>
  )
}

// Position Sizing Calculator Component
const PositionSizingCalculator = () => {
  const [inputs, setInputs] = useState({
    accountBalance: 10000,
    riskPercentage: 2,
    entryPrice: 100,
    stopLossPrice: 95
  })
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const calculate = () => {
    try {
      setError('')
      const calculation = calculatePositionSize(
        inputs.accountBalance,
        inputs.riskPercentage,
        inputs.entryPrice,
        inputs.stopLossPrice
      )
      setResult(calculation)
    } catch (err) {
      setError(err.message)
      setResult(null)
    }
  }

  useEffect(() => {
    if (Object.values(inputs).every(val => val > 0)) {
      calculate()
    }
  }, [inputs])

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Position Size Calculator</h3>
        <p className="text-gray-400 mb-6">
          Calculate the optimal position size based on your risk tolerance and stop loss level.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Account Balance ($)</label>
            <input
              type="number"
              value={inputs.accountBalance}
              onChange={(e) => setInputs(prev => ({ ...prev, accountBalance: Number(e.target.value) }))}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="10000"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Risk Percentage (%)</label>
            <input
              type="number"
              step="0.1"
              value={inputs.riskPercentage}
              onChange={(e) => setInputs(prev => ({ ...prev, riskPercentage: Number(e.target.value) }))}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="2"
            />
            <p className="text-xs text-gray-500 mt-1">Recommended: 1-2% per trade</p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Entry Price ($)</label>
            <input
              type="number"
              step="0.01"
              value={inputs.entryPrice}
              onChange={(e) => setInputs(prev => ({ ...prev, entryPrice: Number(e.target.value) }))}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Stop Loss Price ($)</label>
            <input
              type="number"
              step="0.01"
              value={inputs.stopLossPrice}
              onChange={(e) => setInputs(prev => ({ ...prev, stopLossPrice: Number(e.target.value) }))}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="95"
            />
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                <span className="text-red-400">{error}</span>
              </div>
            </div>
          )}

          {result && (
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Calculation Results</h4>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-dark-bg rounded-lg">
                  <div className="text-2xl font-bold text-purple-400">{result.positionSize}</div>
                  <div className="text-sm text-gray-400">Shares to Buy</div>
                </div>
                
                <div className="p-4 bg-dark-bg rounded-lg">
                  <div className="text-2xl font-bold text-blue-400">${result.positionValue.toLocaleString()}</div>
                  <div className="text-sm text-gray-400">Position Value</div>
                </div>
                
                <div className="p-4 bg-dark-bg rounded-lg">
                  <div className="text-2xl font-bold text-red-400">${result.riskAmount}</div>
                  <div className="text-sm text-gray-400">Risk Amount</div>
                </div>
                
                <div className="p-4 bg-dark-bg rounded-lg">
                  <div className="text-2xl font-bold text-orange-400">${result.riskPerShare}</div>
                  <div className="text-sm text-gray-400">Risk per Share</div>
                </div>
              </div>

              <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <h5 className="font-medium mb-2">Key Insights</h5>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• Maximum loss if stop loss is hit: ${result.maxLoss}</li>
                  <li>• This represents {inputs.riskPercentage}% of your account</li>
                  <li>• Position size: {((result.positionValue / inputs.accountBalance) * 100).toFixed(1)}% of account</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Risk/Reward Calculator Component
const RiskRewardCalculator = () => {
  const [inputs, setInputs] = useState({
    entryPrice: 100,
    stopLossPrice: 95,
    targetPrice: 110
  })
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const calculate = () => {
    try {
      setError('')
      const calculation = calculateRiskReward(
        inputs.entryPrice,
        inputs.stopLossPrice,
        inputs.targetPrice
      )
      setResult(calculation)
    } catch (err) {
      setError(err.message)
      setResult(null)
    }
  }

  useEffect(() => {
    if (Object.values(inputs).every(val => val > 0)) {
      calculate()
    }
  }, [inputs])

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Risk/Reward Calculator</h3>
        <p className="text-gray-400 mb-6">
          Analyze the risk-reward ratio of your trades to ensure favorable odds.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Entry Price ($)</label>
            <input
              type="number"
              step="0.01"
              value={inputs.entryPrice}
              onChange={(e) => setInputs(prev => ({ ...prev, entryPrice: Number(e.target.value) }))}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Stop Loss Price ($)</label>
            <input
              type="number"
              step="0.01"
              value={inputs.stopLossPrice}
              onChange={(e) => setInputs(prev => ({ ...prev, stopLossPrice: Number(e.target.value) }))}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Target Price ($)</label>
            <input
              type="number"
              step="0.01"
              value={inputs.targetPrice}
              onChange={(e) => setInputs(prev => ({ ...prev, targetPrice: Number(e.target.value) }))}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                <span className="text-red-400">{error}</span>
              </div>
            </div>
          )}

          {result && (
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Risk/Reward Analysis</h4>
              
              <div className="grid grid-cols-1 gap-4">
                <div className="p-4 bg-dark-bg rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-400">Risk per Share</span>
                    <span className="text-red-400 font-semibold">${result.risk}</span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-400">Reward per Share</span>
                    <span className="text-green-400 font-semibold">${result.reward}</span>
                  </div>
                  <div className="border-t border-dark-border pt-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Risk/Reward Ratio</span>
                      <span className={`text-2xl font-bold ${result.isGoodRatio ? 'text-green-400' : 'text-red-400'}`}>
                        1:{result.ratio}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`p-4 rounded-lg border ${
                result.isGoodRatio 
                  ? 'bg-green-500/10 border-green-500/20' 
                  : 'bg-red-500/10 border-red-500/20'
              }`}>
                <h5 className="font-medium mb-2">Assessment</h5>
                <p className="text-sm">
                  {result.isGoodRatio 
                    ? '✅ Good risk/reward ratio! This trade offers favorable odds.'
                    : '⚠️ Poor risk/reward ratio. Consider adjusting your targets or avoiding this trade.'
                  }
                </p>
                <p className="text-xs text-gray-400 mt-2">
                  Generally, aim for a minimum 2:1 reward-to-risk ratio.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Diversification Analyzer Component
const DiversificationAnalyzer = ({ portfolioData }) => {
  const [mockPositions] = useState([
    { symbol: 'AAPL', value: 5000, sector: 'Technology' },
    { symbol: 'GOOGL', value: 3000, sector: 'Technology' },
    { symbol: 'JPM', value: 2000, sector: 'Financial' },
    { symbol: 'JNJ', value: 1500, sector: 'Healthcare' },
    { symbol: 'XOM', value: 1000, sector: 'Energy' }
  ])

  const totalValue = mockPositions.reduce((sum, pos) => sum + pos.value, 0)
  const diversification = calculateDiversification(mockPositions, totalValue)

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Portfolio Diversification Analysis</h3>
        <p className="text-gray-400 mb-6">
          Analyze your portfolio's diversification to manage concentration risk.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Portfolio Overview */}
        <div className="space-y-4">
          <h4 className="font-semibold">Current Holdings</h4>
          <div className="space-y-2">
            {mockPositions.map((position, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-dark-bg rounded-lg">
                <div>
                  <div className="font-medium">{position.symbol}</div>
                  <div className="text-sm text-gray-400">{position.sector}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold">${position.value.toLocaleString()}</div>
                  <div className="text-sm text-gray-400">
                    {((position.value / totalValue) * 100).toFixed(1)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Analysis Results */}
        <div className="space-y-4">
          <h4 className="font-semibold">Diversification Metrics</h4>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-dark-bg rounded-lg">
              <div className="text-2xl font-bold text-purple-400">{diversification.diversificationScore}</div>
              <div className="text-sm text-gray-400">Diversification Score</div>
            </div>
            
            <div className="p-4 bg-dark-bg rounded-lg">
              <div className="text-2xl font-bold text-orange-400">{diversification.concentration}%</div>
              <div className="text-sm text-gray-400">Largest Position</div>
            </div>
            
            <div className="p-4 bg-dark-bg rounded-lg">
              <div className="text-2xl font-bold text-blue-400">{diversification.numSectors}</div>
              <div className="text-sm text-gray-400">Sectors</div>
            </div>
            
            <div className="p-4 bg-dark-bg rounded-lg">
              <div className="text-2xl font-bold text-green-400">{diversification.numPositions}</div>
              <div className="text-sm text-gray-400">Positions</div>
            </div>
          </div>

          {/* Sector Allocation */}
          <div>
            <h5 className="font-medium mb-3">Sector Allocation</h5>
            <div className="space-y-2">
              {Object.entries(diversification.sectors).map(([sector, allocation]) => (
                <div key={sector} className="flex justify-between items-center">
                  <span className="text-sm">{sector}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 h-2 bg-dark-border rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-purple-500 rounded-full"
                        style={{ width: `${allocation}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium w-12 text-right">
                      {allocation.toFixed(1)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h5 className="font-medium mb-2">Recommendations</h5>
            <ul className="text-sm space-y-1">
              {diversification.recommendations.map((rec, index) => (
                <li key={index} className="text-gray-300">• {rec}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

// Risk Assessment Component
const RiskAssessment = ({ portfolioData }) => {
  const assessment = generateRiskAssessment({
    positions: [
      { symbol: 'AAPL', value: 5000, sector: 'Technology' },
      { symbol: 'GOOGL', value: 3000, sector: 'Technology' },
      { symbol: 'JPM', value: 2000, sector: 'Financial' }
    ],
    totalValue: 10000,
    trades: []
  })

  const getRiskColor = (level) => {
    switch (level) {
      case 'Low': return 'text-green-400'
      case 'Medium': return 'text-yellow-400'
      case 'High': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Comprehensive Risk Assessment</h3>
        <p className="text-gray-400 mb-6">
          Overall evaluation of your portfolio's risk profile and recommendations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Risk Score */}
        <div className="space-y-6">
          <div className="text-center p-8 bg-dark-bg rounded-lg">
            <div className="text-6xl font-bold mb-2" style={{ color: assessment.score >= 70 ? '#10b981' : assessment.score >= 40 ? '#f59e0b' : '#ef4444' }}>
              {assessment.score}
            </div>
            <div className="text-lg font-medium mb-2">Risk Score</div>
            <div className={`text-xl font-semibold ${getRiskColor(assessment.overall)}`}>
              {assessment.overall} Risk
            </div>
          </div>

          <div className="p-4 bg-dark-bg rounded-lg">
            <h5 className="font-medium mb-3">Risk Factors</h5>
            {assessment.factors.length > 0 ? (
              <ul className="space-y-2">
                {assessment.factors.map((factor, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm">{factor}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-green-400">No significant risk factors identified</p>
            )}
          </div>
        </div>

        {/* Recommendations */}
        <div className="space-y-6">
          <div className="p-4 bg-dark-bg rounded-lg">
            <h5 className="font-medium mb-3">Recommendations</h5>
            {assessment.recommendations.length > 0 ? (
              <ul className="space-y-2">
                {assessment.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <Shield className="w-4 h-4 text-blue-400 mt-0.5" />
                    <span className="text-sm">{rec}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-green-400">Your risk management looks good!</p>
            )}
          </div>

          <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-lg">
            <h5 className="font-medium mb-2">Risk Management Best Practices</h5>
            <ul className="text-sm space-y-1 text-gray-300">
              <li>• Never risk more than 1-2% per trade</li>
              <li>• Diversify across sectors and asset classes</li>
              <li>• Always use stop losses</li>
              <li>• Maintain a risk/reward ratio of at least 2:1</li>
              <li>• Review and adjust position sizes regularly</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RiskManagementToolkit
