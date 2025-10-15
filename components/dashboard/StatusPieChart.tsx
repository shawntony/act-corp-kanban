'use client'

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'

interface StatusPieChartProps {
  data: Array<{
    name: string
    value: number
    color: string
  }>
  loading?: boolean
}

export default function StatusPieChart({ data, loading = false }: StatusPieChartProps) {
  if (loading) {
    return (
      <div className="w-full h-[300px] bg-gray-100 dark:bg-gray-700 rounded-lg animate-pulse flex items-center justify-center">
        <p className="text-gray-500 dark:text-gray-400">데이터 로딩 중...</p>
      </div>
    )
  }

  if (!data || data.length === 0 || data.every(d => d.value === 0)) {
    return (
      <div className="w-full h-[300px] bg-gray-50 dark:bg-gray-800 rounded-lg flex items-center justify-center border border-gray-200 dark:border-gray-700">
        <p className="text-gray-500 dark:text-gray-400">데이터가 없습니다</p>
      </div>
    )
  }

  // 값이 0인 항목 제외
  const filteredData = data.filter(d => d.value > 0)

  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={filteredData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {filteredData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--tooltip-bg)',
              border: '1px solid var(--tooltip-border)',
              borderRadius: '0.5rem',
              color: 'var(--tooltip-text)'
            }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
