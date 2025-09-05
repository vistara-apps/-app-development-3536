// Risk Management Utility Functions

/**
 * Calculate position size based on risk percentage and stop loss
 * @param {number} accountBalance - Total account balance
 * @param {number} riskPercentage - Risk percentage (e.g., 2 for 2%)
 * @param {number} entryPrice - Entry price of the position
 * @param {number} stopLossPrice - Stop loss price
 * @returns {object} Position size calculation results
 */
export const calculatePositionSize = (accountBalance, riskPercentage, entryPrice, stopLossPrice) => {
  if (!accountBalance || !riskPercentage || !entryPrice || !stopLossPrice) {
    throw new Error('All parameters are required for position size calculation')
  }

  const riskAmount = (accountBalance * riskPercentage) / 100
  const priceRisk = Math.abs(entryPrice - stopLossPrice)
  const positionSize = riskAmount / priceRisk
  const positionValue = positionSize * entryPrice
  const maxLoss = positionSize * priceRisk

  return {
    positionSize: Math.floor(positionSize),
    positionValue: Math.round(positionValue * 100) / 100,
    riskAmount: Math.round(riskAmount * 100) / 100,
    maxLoss: Math.round(maxLoss * 100) / 100,
    riskPerShare: Math.round(priceRisk * 100) / 100
  }
}

/**
 * Calculate risk-reward ratio
 * @param {number} entryPrice - Entry price
 * @param {number} stopLossPrice - Stop loss price
 * @param {number} targetPrice - Target/take profit price
 * @returns {object} Risk-reward calculation results
 */
export const calculateRiskReward = (entryPrice, stopLossPrice, targetPrice) => {
  if (!entryPrice || !stopLossPrice || !targetPrice) {
    throw new Error('All prices are required for risk-reward calculation')
  }

  const risk = Math.abs(entryPrice - stopLossPrice)
  const reward = Math.abs(targetPrice - entryPrice)
  const ratio = reward / risk

  return {
    risk: Math.round(risk * 100) / 100,
    reward: Math.round(reward * 100) / 100,
    ratio: Math.round(ratio * 100) / 100,
    isGoodRatio: ratio >= 2 // Generally 2:1 or better is considered good
  }
}

/**
 * Calculate portfolio diversification metrics
 * @param {Array} positions - Array of position objects with {symbol, value, sector}
 * @param {number} totalValue - Total portfolio value
 * @returns {object} Diversification analysis
 */
export const calculateDiversification = (positions, totalValue) => {
  if (!positions || !Array.isArray(positions) || !totalValue) {
    return { sectors: {}, concentration: 0, diversificationScore: 0 }
  }

  // Calculate sector allocation
  const sectorAllocation = positions.reduce((acc, position) => {
    const sector = position.sector || 'Unknown'
    const percentage = (position.value / totalValue) * 100
    
    acc[sector] = (acc[sector] || 0) + percentage
    return acc
  }, {})

  // Calculate concentration (largest single position)
  const maxPosition = Math.max(...positions.map(p => (p.value / totalValue) * 100))
  
  // Calculate diversification score (0-100, higher is better)
  const numPositions = positions.length
  const numSectors = Object.keys(sectorAllocation).length
  const avgSectorAllocation = 100 / numSectors
  const sectorVariance = Object.values(sectorAllocation)
    .reduce((sum, allocation) => sum + Math.pow(allocation - avgSectorAllocation, 2), 0) / numSectors

  const diversificationScore = Math.max(0, 100 - (sectorVariance / 10) - (maxPosition / 2))

  return {
    sectors: sectorAllocation,
    concentration: Math.round(maxPosition * 100) / 100,
    diversificationScore: Math.round(diversificationScore),
    numPositions,
    numSectors,
    recommendations: generateDiversificationRecommendations(sectorAllocation, maxPosition, numPositions)
  }
}

/**
 * Generate diversification recommendations
 */
const generateDiversificationRecommendations = (sectors, maxPosition, numPositions) => {
  const recommendations = []

  if (maxPosition > 20) {
    recommendations.push('Consider reducing your largest position to below 20% of portfolio')
  }

  if (numPositions < 5) {
    recommendations.push('Consider adding more positions to improve diversification')
  }

  const dominantSector = Object.entries(sectors).find(([_, allocation]) => allocation > 40)
  if (dominantSector) {
    recommendations.push(`Consider reducing exposure to ${dominantSector[0]} sector (currently ${Math.round(dominantSector[1])}%)`)
  }

  if (recommendations.length === 0) {
    recommendations.push('Your portfolio shows good diversification!')
  }

  return recommendations
}

/**
 * Calculate Kelly Criterion for optimal position sizing
 * @param {number} winRate - Win rate as decimal (e.g., 0.6 for 60%)
 * @param {number} avgWin - Average winning trade amount
 * @param {number} avgLoss - Average losing trade amount
 * @returns {object} Kelly criterion results
 */
export const calculateKellyCriterion = (winRate, avgWin, avgLoss) => {
  if (winRate <= 0 || winRate >= 1 || avgWin <= 0 || avgLoss <= 0) {
    throw new Error('Invalid parameters for Kelly Criterion calculation')
  }

  const lossRate = 1 - winRate
  const winLossRatio = avgWin / avgLoss
  const kellyPercentage = winRate - (lossRate / winLossRatio)
  
  // Cap at 25% for safety (Kelly can suggest very high percentages)
  const safeKellyPercentage = Math.min(kellyPercentage, 0.25)

  return {
    kellyPercentage: Math.round(kellyPercentage * 10000) / 100, // Convert to percentage
    safeKellyPercentage: Math.round(safeKellyPercentage * 10000) / 100,
    winLossRatio: Math.round(winLossRatio * 100) / 100,
    recommendation: kellyPercentage > 0 ? 'Positive edge detected' : 'Negative edge - avoid this strategy'
  }
}

/**
 * Calculate Value at Risk (VaR) for a portfolio
 * @param {Array} returns - Array of historical returns
 * @param {number} confidenceLevel - Confidence level (e.g., 0.95 for 95%)
 * @param {number} portfolioValue - Current portfolio value
 * @returns {object} VaR calculation results
 */
export const calculateVaR = (returns, confidenceLevel = 0.95, portfolioValue = 100000) => {
  if (!returns || returns.length < 30) {
    throw new Error('Need at least 30 historical returns for VaR calculation')
  }

  const sortedReturns = [...returns].sort((a, b) => a - b)
  const index = Math.floor((1 - confidenceLevel) * sortedReturns.length)
  const varReturn = sortedReturns[index]
  const varAmount = Math.abs(varReturn * portfolioValue)

  // Calculate Expected Shortfall (Conditional VaR)
  const tailReturns = sortedReturns.slice(0, index + 1)
  const expectedShortfall = tailReturns.reduce((sum, ret) => sum + ret, 0) / tailReturns.length
  const esAmount = Math.abs(expectedShortfall * portfolioValue)

  return {
    varPercentage: Math.round(Math.abs(varReturn) * 10000) / 100,
    varAmount: Math.round(varAmount),
    expectedShortfall: Math.round(Math.abs(expectedShortfall) * 10000) / 100,
    esAmount: Math.round(esAmount),
    confidenceLevel: confidenceLevel * 100
  }
}

/**
 * Calculate maximum drawdown from equity curve
 * @param {Array} equityCurve - Array of portfolio values over time
 * @returns {object} Drawdown analysis
 */
export const calculateMaxDrawdown = (equityCurve) => {
  if (!equityCurve || equityCurve.length < 2) {
    return { maxDrawdown: 0, maxDrawdownPercent: 0, drawdownPeriods: [] }
  }

  let maxDrawdown = 0
  let maxDrawdownPercent = 0
  let peak = equityCurve[0]
  let peakIndex = 0
  let drawdownPeriods = []
  let currentDrawdownStart = null

  equityCurve.forEach((value, index) => {
    if (value > peak) {
      // New peak reached
      if (currentDrawdownStart !== null) {
        // End of drawdown period
        drawdownPeriods.push({
          start: currentDrawdownStart,
          end: index - 1,
          duration: index - currentDrawdownStart,
          recovery: true
        })
        currentDrawdownStart = null
      }
      peak = value
      peakIndex = index
    } else {
      // In drawdown
      if (currentDrawdownStart === null) {
        currentDrawdownStart = peakIndex
      }
      
      const drawdown = peak - value
      const drawdownPercent = (drawdown / peak) * 100
      
      if (drawdown > maxDrawdown) {
        maxDrawdown = drawdown
        maxDrawdownPercent = drawdownPercent
      }
    }
  })

  // Handle ongoing drawdown
  if (currentDrawdownStart !== null) {
    drawdownPeriods.push({
      start: currentDrawdownStart,
      end: equityCurve.length - 1,
      duration: equityCurve.length - currentDrawdownStart,
      recovery: false
    })
  }

  return {
    maxDrawdown: Math.round(maxDrawdown),
    maxDrawdownPercent: Math.round(maxDrawdownPercent * 100) / 100,
    drawdownPeriods,
    currentlyInDrawdown: currentDrawdownStart !== null
  }
}

/**
 * Generate comprehensive risk assessment
 * @param {object} portfolioData - Portfolio data including positions, history, etc.
 * @returns {object} Complete risk assessment
 */
export const generateRiskAssessment = (portfolioData) => {
  const {
    positions = [],
    totalValue = 100000,
    historicalReturns = [],
    trades = []
  } = portfolioData

  const assessment = {
    overall: 'Medium', // Low, Medium, High
    score: 50, // 0-100
    factors: [],
    recommendations: []
  }

  // Analyze diversification
  if (positions.length > 0) {
    const diversification = calculateDiversification(positions, totalValue)
    if (diversification.concentration > 25) {
      assessment.factors.push('High concentration risk')
      assessment.score -= 15
    }
    if (diversification.numSectors < 3) {
      assessment.factors.push('Limited sector diversification')
      assessment.score -= 10
    }
  }

  // Analyze trading performance if available
  if (trades.length > 10) {
    const winningTrades = trades.filter(t => t.pnl > 0)
    const winRate = winningTrades.length / trades.length
    
    if (winRate < 0.4) {
      assessment.factors.push('Low win rate')
      assessment.score -= 20
    }
    
    const avgWin = winningTrades.reduce((sum, t) => sum + t.pnl, 0) / winningTrades.length
    const losingTrades = trades.filter(t => t.pnl < 0)
    const avgLoss = Math.abs(losingTrades.reduce((sum, t) => sum + t.pnl, 0) / losingTrades.length)
    
    if (avgWin / avgLoss < 1.5) {
      assessment.factors.push('Poor risk-reward ratio')
      assessment.score -= 15
    }
  }

  // Determine overall risk level
  if (assessment.score >= 70) {
    assessment.overall = 'Low'
  } else if (assessment.score <= 30) {
    assessment.overall = 'High'
  }

  // Generate recommendations
  if (assessment.score < 50) {
    assessment.recommendations.push('Review and improve risk management practices')
    assessment.recommendations.push('Consider reducing position sizes')
    assessment.recommendations.push('Implement stricter stop-loss rules')
  }

  return assessment
}
