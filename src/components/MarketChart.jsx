import React from 'react'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts'

const MarketChart = () => {
  const data = [
    { name: '9AM', value: 4400 },
    { name: '10AM', value: 4380 },
    { name: '11AM', value: 4420 },
    { name: '12PM', value: 4450 },
    { name: '1PM', value: 4430 },
    { name: '2PM', value: 4480 },
    { name: '3PM', value: 4460 },
    { name: '4PM', value: 4490 }
  ]

  return (
    <div className="h-48">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-2xl font-bold">$4,490</div>
          <div className="text-green-400 text-sm">+2.1% (+$90)</div>
        </div>
        <div className="text-xs text-gray-400">S&P 500</div>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis 
            dataKey="name" 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10, fill: '#9CA3AF' }}
          />
          <YAxis hide />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke="#8B5CF6" 
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, stroke: '#8B5CF6', strokeWidth: 2, fill: '#1F2937' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default MarketChart