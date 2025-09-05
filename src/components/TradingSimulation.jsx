import React, { useState, useEffect } from 'react'
import { ArrowLeft, TrendingUp, TrendingDown, DollarSign, BarChart3 } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts'

const TradingSimulation = ({ onBack }) => {
  const [portfolio, setPortfolio] = useState({
    cash: 10000,
    positions: [],
    totalValue: 10000
  })
  
  const [selectedStock, setSelectedStock] = useState('AAPL')
  const [orderType, setOrderType] = useState('market')
  const [quantity, setQuantity] = useState(10)
  const [price, setPrice] = useState('')
  const [orderAction, setOrderAction] = useState('buy')

  const stocks = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 150.25, change: 2.3, changePercent: 1.55 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 2750.80, change: -15.20, changePercent: -0.55 },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: 310.45, change: 5.75, changePercent: 1.89 },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 220.15, change: -8.30, changePercent: -3.64 },
  ]

  const chartData = [
    { time: '9:30', price: 148.50 },
    { time: '10:00', price: 149.20 },
    { time: '10:30', price: 148.80 },
    { time: '11:00', price: 149.60 },
    { time: '11:30', price: 150.10 },
    { time: '12:00', price: 149.90 },
    { time: '12:30', price: 150.25 },
  ]

  const selectedStockData = stocks.find(stock => stock.symbol === selectedStock)

  const handlePlaceOrder = () => {
    const stockPrice = selectedStockData.price
    const orderValue = quantity * stockPrice
    
    if (orderAction === 'buy') {
      if (portfolio.cash >= orderValue) {
        setPortfolio(prev => ({
          ...prev,
          cash: prev.cash - orderValue,
          positions: [...prev.positions, {
            symbol: selectedStock,
            quantity: quantity,
            price: stockPrice,
            value: orderValue
          }],
          totalValue: prev.totalValue // Will be recalculated
        }))
      }
    } else {
      // Sell logic would go here
      const position = portfolio.positions.find(pos => pos.symbol === selectedStock)
      if (position && position.quantity >= quantity) {
        setPortfolio(prev => ({
          ...prev,
          cash: prev.cash + orderValue,
          positions: prev.positions.map(pos => 
            pos.symbol === selectedStock 
              ? { ...pos, quantity: pos.quantity - quantity }
              : pos
          ).filter(pos => pos.quantity > 0),
          totalValue: prev.totalValue
        }))
      }
    }
    
    setQuantity(10)
    setPrice('')
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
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
          <h1 className="text-2xl font-bold">Trading Simulation</h1>
          <p className="text-gray-400">Practice trading with virtual money</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Trading Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stock Selection */}
          <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
            <h3 className="font-semibold mb-4">Market Data</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {stocks.map((stock) => (
                <button
                  key={stock.symbol}
                  onClick={() => setSelectedStock(stock.symbol)}
                  className={`p-4 rounded-lg border text-left transition-colors ${
                    selectedStock === stock.symbol
                      ? 'border-purple-500 bg-purple-500/10'
                      : 'border-dark-border hover:border-gray-600'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">{stock.symbol}</span>
                    <span className="text-lg font-bold">${stock.price}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">{stock.name}</span>
                    <span className={`text-sm flex items-center ${
                      stock.change > 0 ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {stock.change > 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                      {stock.changePercent}%
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Chart */}
          <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">{selectedStock} Price Chart</h3>
              <div className="text-right">
                <div className="text-2xl font-bold">${selectedStockData.price}</div>
                <div className={`text-sm ${selectedStockData.change > 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {selectedStockData.change > 0 ? '+' : ''}{selectedStockData.change} ({selectedStockData.changePercent}%)
                </div>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <XAxis 
                    dataKey="time" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#9CA3AF' }}
                  />
                  <YAxis hide />
                  <Line 
                    type="monotone" 
                    dataKey="price" 
                    stroke="#8B5CF6" 
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Trading Controls & Portfolio */}
        <div className="space-y-6">
          {/* Portfolio Summary */}
          <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
            <h3 className="font-semibold mb-4">Portfolio</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-400">Cash</span>
                <span className="font-semibold">${portfolio.cash.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Total Value</span>
                <span className="font-semibold">${portfolio.totalValue.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">P&L</span>
                <span className="text-green-400">+$420.50</span>
              </div>
            </div>
          </div>

          {/* Order Panel */}
          <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
            <h3 className="font-semibold mb-4">Place Order</h3>
            <div className="space-y-4">
              {/* Buy/Sell Toggle */}
              <div className="flex rounded-lg border border-dark-border overflow-hidden">
                <button
                  onClick={() => setOrderAction('buy')}
                  className={`flex-1 py-2 px-4 text-sm font-medium ${
                    orderAction === 'buy' ? 'bg-green-500 text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Buy
                </button>
                <button
                  onClick={() => setOrderAction('sell')}
                  className={`flex-1 py-2 px-4 text-sm font-medium ${
                    orderAction === 'sell' ? 'bg-red-500 text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Sell
                </button>
              </div>

              {/* Order Type */}
              <div>
                <label className="block text-sm text-gray-400 mb-2">Order Type</label>
                <select
                  value={orderType}
                  onChange={(e) => setOrderType(e.target.value)}
                  className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-white"
                >
                  <option value="market">Market</option>
                  <option value="limit">Limit</option>
                </select>
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-sm text-gray-400 mb-2">Quantity</label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-white"
                  min="1"
                />
              </div>

              {/* Limit Price (if limit order) */}
              {orderType === 'limit' && (
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Limit Price</label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="Enter price"
                    className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-white"
                    step="0.01"
                  />
                </div>
              )}

              {/* Order Summary */}
              <div className="bg-dark-bg rounded-lg p-3 border border-dark-border">
                <div className="flex justify-between text-sm mb-1">
                  <span>Estimated Total</span>
                  <span>${(quantity * selectedStockData.price).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-400">
                  <span>{quantity} shares × ${selectedStockData.price}</span>
                </div>
              </div>

              {/* Place Order Button */}
              <button
                onClick={handlePlaceOrder}
                className={`w-full py-3 rounded-lg font-medium transition-colors ${
                  orderAction === 'buy'
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : 'bg-red-500 hover:bg-red-600 text-white'
                }`}
              >
                {orderAction === 'buy' ? 'Buy' : 'Sell'} {selectedStock}
              </button>
            </div>
          </div>

          {/* Positions */}
          <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
            <h3 className="font-semibold mb-4">Current Positions</h3>
            {portfolio.positions.length > 0 ? (
              <div className="space-y-3">
                {portfolio.positions.map((position, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-dark-border">
                    <div>
                      <div className="font-medium">{position.symbol}</div>
                      <div className="text-sm text-gray-400">{position.quantity} shares</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">${position.value.toFixed(2)}</div>
                      <div className="text-xs text-gray-400">@${position.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 text-sm">No positions yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TradingSimulation