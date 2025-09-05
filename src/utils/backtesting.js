// Backtesting Engine for Trading Strategies

/**
 * Generate mock historical market data for backtesting
 * @param {number} days - Number of days of data to generate
 * @param {number} startPrice - Starting price
 * @param {number} volatility - Daily volatility (0.01 = 1%)
 * @returns {Array} Array of OHLCV data
 */
export const generateMockMarketData = (days = 252, startPrice = 100, volatility = 0.02) => {
  const data = []
  let currentPrice = startPrice
  
  for (let i = 0; i < days; i++) {
    const date = new Date()
    date.setDate(date.getDate() - (days - i))
    
    // Generate random price movement
    const randomChange = (Math.random() - 0.5) * 2 * volatility
    const trend = Math.sin(i / 50) * 0.001 // Add some trend component
    const priceChange = randomChange + trend
    
    const open = currentPrice
    const change = open * priceChange
    const close = open + change
    
    // Generate high and low based on volatility
    const dayRange = Math.abs(change) * (1 + Math.random())
    const high = Math.max(open, close) + dayRange * Math.random()
    const low = Math.min(open, close) - dayRange * Math.random()
    
    // Generate volume (higher volume on bigger moves)
    const volume = Math.floor(1000000 * (1 + Math.abs(priceChange) * 10) * (0.5 + Math.random()))
    
    data.push({
      date: date.toISOString().split('T')[0],
      timestamp: date.getTime(),
      open: Math.round(open * 100) / 100,
      high: Math.round(high * 100) / 100,
      low: Math.round(low * 100) / 100,
      close: Math.round(close * 100) / 100,
      volume
    })
    
    currentPrice = close
  }
  
  return data
}

/**
 * Calculate technical indicators
 */
export const calculateIndicators = {
  // Simple Moving Average
  sma: (data, period) => {
    const result = []
    for (let i = period - 1; i < data.length; i++) {
      const sum = data.slice(i - period + 1, i + 1)
        .reduce((acc, candle) => acc + candle.close, 0)
      result.push({
        date: data[i].date,
        value: sum / period
      })
    }
    return result
  },

  // Exponential Moving Average
  ema: (data, period) => {
    const multiplier = 2 / (period + 1)
    const result = []
    let ema = data[0].close
    
    for (let i = 0; i < data.length; i++) {
      if (i === 0) {
        ema = data[i].close
      } else {
        ema = (data[i].close * multiplier) + (ema * (1 - multiplier))
      }
      result.push({
        date: data[i].date,
        value: ema
      })
    }
    return result
  },

  // Relative Strength Index
  rsi: (data, period = 14) => {
    const result = []
    const gains = []
    const losses = []
    
    for (let i = 1; i < data.length; i++) {
      const change = data[i].close - data[i - 1].close
      gains.push(change > 0 ? change : 0)
      losses.push(change < 0 ? Math.abs(change) : 0)
    }
    
    for (let i = period - 1; i < gains.length; i++) {
      const avgGain = gains.slice(i - period + 1, i + 1)
        .reduce((sum, gain) => sum + gain, 0) / period
      const avgLoss = losses.slice(i - period + 1, i + 1)
        .reduce((sum, loss) => sum + loss, 0) / period
      
      const rs = avgGain / (avgLoss || 0.01) // Avoid division by zero
      const rsi = 100 - (100 / (1 + rs))
      
      result.push({
        date: data[i + 1].date,
        value: rsi
      })
    }
    
    return result
  },

  // MACD
  macd: (data, fastPeriod = 12, slowPeriod = 26, signalPeriod = 9) => {
    const fastEMA = calculateIndicators.ema(data, fastPeriod)
    const slowEMA = calculateIndicators.ema(data, slowPeriod)
    const macdLine = []
    
    // Calculate MACD line
    for (let i = 0; i < Math.min(fastEMA.length, slowEMA.length); i++) {
      macdLine.push({
        date: fastEMA[i].date,
        value: fastEMA[i].value - slowEMA[i].value
      })
    }
    
    // Calculate signal line (EMA of MACD)
    const signalLine = calculateIndicators.ema(
      macdLine.map(m => ({ close: m.value, date: m.date })), 
      signalPeriod
    )
    
    // Calculate histogram
    const histogram = []
    for (let i = 0; i < Math.min(macdLine.length, signalLine.length); i++) {
      histogram.push({
        date: macdLine[i].date,
        value: macdLine[i].value - signalLine[i].value
      })
    }
    
    return { macdLine, signalLine, histogram }
  }
}

/**
 * Strategy definitions
 */
export const strategies = {
  // Simple Moving Average Crossover
  smaStrategy: {
    name: 'SMA Crossover',
    description: 'Buy when fast SMA crosses above slow SMA, sell when it crosses below',
    parameters: {
      fastPeriod: { default: 10, min: 5, max: 50 },
      slowPeriod: { default: 20, min: 10, max: 100 }
    },
    
    generateSignals: (data, params) => {
      const { fastPeriod, slowPeriod } = params
      const fastSMA = calculateIndicators.sma(data, fastPeriod)
      const slowSMA = calculateIndicators.sma(data, slowPeriod)
      const signals = []
      
      for (let i = 1; i < Math.min(fastSMA.length, slowSMA.length); i++) {
        const prevFast = fastSMA[i - 1].value
        const prevSlow = slowSMA[i - 1].value
        const currFast = fastSMA[i].value
        const currSlow = slowSMA[i].value
        
        // Buy signal: fast crosses above slow
        if (prevFast <= prevSlow && currFast > currSlow) {
          signals.push({
            date: fastSMA[i].date,
            type: 'buy',
            price: data.find(d => d.date === fastSMA[i].date)?.close || 0,
            reason: 'Fast SMA crossed above slow SMA'
          })
        }
        
        // Sell signal: fast crosses below slow
        if (prevFast >= prevSlow && currFast < currSlow) {
          signals.push({
            date: fastSMA[i].date,
            type: 'sell',
            price: data.find(d => d.date === fastSMA[i].date)?.close || 0,
            reason: 'Fast SMA crossed below slow SMA'
          })
        }
      }
      
      return signals
    }
  },

  // RSI Mean Reversion
  rsiStrategy: {
    name: 'RSI Mean Reversion',
    description: 'Buy when RSI is oversold, sell when overbought',
    parameters: {
      period: { default: 14, min: 5, max: 30 },
      oversold: { default: 30, min: 10, max: 40 },
      overbought: { default: 70, min: 60, max: 90 }
    },
    
    generateSignals: (data, params) => {
      const { period, oversold, overbought } = params
      const rsi = calculateIndicators.rsi(data, period)
      const signals = []
      
      for (let i = 1; i < rsi.length; i++) {
        const prevRSI = rsi[i - 1].value
        const currRSI = rsi[i].value
        const price = data.find(d => d.date === rsi[i].date)?.close || 0
        
        // Buy signal: RSI crosses above oversold level
        if (prevRSI <= oversold && currRSI > oversold) {
          signals.push({
            date: rsi[i].date,
            type: 'buy',
            price,
            reason: `RSI crossed above oversold level (${oversold})`
          })
        }
        
        // Sell signal: RSI crosses below overbought level
        if (prevRSI >= overbought && currRSI < overbought) {
          signals.push({
            date: rsi[i].date,
            type: 'sell',
            price,
            reason: `RSI crossed below overbought level (${overbought})`
          })
        }
      }
      
      return signals
    }
  },

  // MACD Strategy
  macdStrategy: {
    name: 'MACD Crossover',
    description: 'Buy when MACD crosses above signal line, sell when it crosses below',
    parameters: {
      fastPeriod: { default: 12, min: 5, max: 20 },
      slowPeriod: { default: 26, min: 15, max: 35 },
      signalPeriod: { default: 9, min: 5, max: 15 }
    },
    
    generateSignals: (data, params) => {
      const { fastPeriod, slowPeriod, signalPeriod } = params
      const macd = calculateIndicators.macd(data, fastPeriod, slowPeriod, signalPeriod)
      const signals = []
      
      for (let i = 1; i < Math.min(macd.macdLine.length, macd.signalLine.length); i++) {
        const prevMACD = macd.macdLine[i - 1].value
        const prevSignal = macd.signalLine[i - 1].value
        const currMACD = macd.macdLine[i].value
        const currSignal = macd.signalLine[i].value
        
        const price = data.find(d => d.date === macd.macdLine[i].date)?.close || 0
        
        // Buy signal: MACD crosses above signal line
        if (prevMACD <= prevSignal && currMACD > currSignal) {
          signals.push({
            date: macd.macdLine[i].date,
            type: 'buy',
            price,
            reason: 'MACD crossed above signal line'
          })
        }
        
        // Sell signal: MACD crosses below signal line
        if (prevMACD >= prevSignal && currMACD < currSignal) {
          signals.push({
            date: macd.macdLine[i].date,
            type: 'sell',
            price,
            reason: 'MACD crossed below signal line'
          })
        }
      }
      
      return signals
    }
  }
}

/**
 * Run backtest on a strategy
 * @param {Array} data - Historical market data
 * @param {object} strategy - Strategy object
 * @param {object} params - Strategy parameters
 * @param {object} options - Backtest options
 * @returns {object} Backtest results
 */
export const runBacktest = (data, strategy, params, options = {}) => {
  const {
    initialCapital = 10000,
    commission = 0.001, // 0.1% commission
    slippage = 0.001,   // 0.1% slippage
    maxPositionSize = 1.0 // 100% of capital
  } = options

  // Generate trading signals
  const signals = strategy.generateSignals(data, params)
  
  // Execute trades
  let capital = initialCapital
  let position = 0
  let shares = 0
  const trades = []
  const equity = []
  let totalCommission = 0
  
  // Track equity curve
  data.forEach(candle => {
    const portfolioValue = capital + (shares * candle.close)
    equity.push({
      date: candle.date,
      value: portfolioValue,
      capital,
      position: shares * candle.close
    })
  })
  
  // Process signals
  signals.forEach(signal => {
    const price = signal.price * (1 + (signal.type === 'buy' ? slippage : -slippage))
    const commissionCost = Math.abs(price * commission)
    
    if (signal.type === 'buy' && position <= 0) {
      // Buy signal - enter long position
      const availableCapital = capital - commissionCost
      const maxShares = Math.floor((availableCapital * maxPositionSize) / price)
      
      if (maxShares > 0) {
        shares = maxShares
        const cost = shares * price + commissionCost
        capital -= cost
        totalCommission += commissionCost
        position = 1
        
        trades.push({
          date: signal.date,
          type: 'buy',
          shares,
          price,
          cost,
          commission: commissionCost,
          reason: signal.reason
        })
      }
    } else if (signal.type === 'sell' && position > 0) {
      // Sell signal - exit long position
      if (shares > 0) {
        const proceeds = shares * price - commissionCost
        capital += proceeds
        totalCommission += commissionCost
        
        const lastBuy = [...trades].reverse().find(t => t.type === 'buy')
        const pnl = proceeds - (lastBuy ? lastBuy.cost : 0)
        
        trades.push({
          date: signal.date,
          type: 'sell',
          shares,
          price,
          proceeds,
          commission: commissionCost,
          pnl,
          reason: signal.reason
        })
        
        shares = 0
        position = 0
      }
    }
  })
  
  // Calculate final portfolio value
  const finalPrice = data[data.length - 1].close
  const finalValue = capital + (shares * finalPrice)
  
  // Calculate performance metrics
  const totalReturn = ((finalValue - initialCapital) / initialCapital) * 100
  const winningTrades = trades.filter(t => t.type === 'sell' && t.pnl > 0)
  const losingTrades = trades.filter(t => t.type === 'sell' && t.pnl < 0)
  const totalTrades = trades.filter(t => t.type === 'sell').length
  
  const winRate = totalTrades > 0 ? (winningTrades.length / totalTrades) * 100 : 0
  const avgWin = winningTrades.length > 0 
    ? winningTrades.reduce((sum, t) => sum + t.pnl, 0) / winningTrades.length 
    : 0
  const avgLoss = losingTrades.length > 0 
    ? Math.abs(losingTrades.reduce((sum, t) => sum + t.pnl, 0) / losingTrades.length)
    : 0
  
  const profitFactor = avgLoss > 0 ? (avgWin * winningTrades.length) / (avgLoss * losingTrades.length) : 0
  
  // Calculate maximum drawdown
  let maxDrawdown = 0
  let peak = initialCapital
  
  equity.forEach(point => {
    if (point.value > peak) {
      peak = point.value
    } else {
      const drawdown = ((peak - point.value) / peak) * 100
      maxDrawdown = Math.max(maxDrawdown, drawdown)
    }
  })
  
  // Calculate Sharpe ratio (simplified)
  const returns = []
  for (let i = 1; i < equity.length; i++) {
    const dailyReturn = (equity[i].value - equity[i - 1].value) / equity[i - 1].value
    returns.push(dailyReturn)
  }
  
  const avgReturn = returns.reduce((sum, r) => sum + r, 0) / returns.length
  const returnStdDev = Math.sqrt(
    returns.reduce((sum, r) => sum + Math.pow(r - avgReturn, 2), 0) / returns.length
  )
  const sharpeRatio = returnStdDev > 0 ? (avgReturn / returnStdDev) * Math.sqrt(252) : 0
  
  return {
    summary: {
      initialCapital,
      finalValue: Math.round(finalValue * 100) / 100,
      totalReturn: Math.round(totalReturn * 100) / 100,
      totalTrades,
      winRate: Math.round(winRate * 100) / 100,
      profitFactor: Math.round(profitFactor * 100) / 100,
      maxDrawdown: Math.round(maxDrawdown * 100) / 100,
      sharpeRatio: Math.round(sharpeRatio * 100) / 100,
      totalCommission: Math.round(totalCommission * 100) / 100
    },
    trades,
    equity,
    signals,
    performance: {
      avgWin: Math.round(avgWin * 100) / 100,
      avgLoss: Math.round(avgLoss * 100) / 100,
      winningTrades: winningTrades.length,
      losingTrades: losingTrades.length,
      largestWin: winningTrades.length > 0 ? Math.max(...winningTrades.map(t => t.pnl)) : 0,
      largestLoss: losingTrades.length > 0 ? Math.min(...losingTrades.map(t => t.pnl)) : 0
    }
  }
}

/**
 * Optimize strategy parameters
 * @param {Array} data - Historical market data
 * @param {object} strategy - Strategy object
 * @param {object} paramRanges - Parameter ranges to test
 * @param {object} options - Optimization options
 * @returns {object} Optimization results
 */
export const optimizeStrategy = (data, strategy, paramRanges, options = {}) => {
  const { metric = 'totalReturn', maxIterations = 100 } = options
  const results = []
  
  // Generate parameter combinations
  const paramNames = Object.keys(paramRanges)
  const combinations = generateParameterCombinations(paramRanges, maxIterations)
  
  combinations.forEach(params => {
    try {
      const result = runBacktest(data, strategy, params, options)
      results.push({
        params,
        result,
        score: result.summary[metric] || 0
      })
    } catch (error) {
      console.warn('Backtest failed for params:', params, error)
    }
  })
  
  // Sort by performance metric
  results.sort((a, b) => b.score - a.score)
  
  return {
    bestParams: results[0]?.params || {},
    bestResult: results[0]?.result || null,
    allResults: results.slice(0, 10), // Top 10 results
    totalCombinations: combinations.length
  }
}

/**
 * Generate parameter combinations for optimization
 */
const generateParameterCombinations = (paramRanges, maxCombinations) => {
  const combinations = []
  const paramNames = Object.keys(paramRanges)
  
  // Simple grid search with sampling if too many combinations
  const generateRecursive = (currentParams, paramIndex) => {
    if (paramIndex >= paramNames.length) {
      combinations.push({ ...currentParams })
      return
    }
    
    if (combinations.length >= maxCombinations) return
    
    const paramName = paramNames[paramIndex]
    const range = paramRanges[paramName]
    const step = Math.max(1, Math.floor((range.max - range.min) / 10))
    
    for (let value = range.min; value <= range.max; value += step) {
      if (combinations.length >= maxCombinations) break
      
      currentParams[paramName] = value
      generateRecursive(currentParams, paramIndex + 1)
    }
  }
  
  generateRecursive({}, 0)
  return combinations
}
