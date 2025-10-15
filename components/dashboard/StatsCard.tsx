'use client'

import { LucideIcon } from 'lucide-react'

interface StatsCardProps {
  title: string
  value: string | number
  change?: string
  changeType?: 'positive' | 'negative' | 'neutral'
  icon: LucideIcon
  iconColor?: string
  iconBgColor?: string
  onClick?: () => void
  loading?: boolean
}

export default function StatsCard({
  title,
  value,
  change,
  changeType = 'neutral',
  icon: Icon,
  iconColor = 'text-blue-600',
  iconBgColor = 'bg-blue-100',
  onClick,
  loading = false
}: StatsCardProps) {
  const changeColors = {
    positive: 'text-green-600 bg-green-100',
    negative: 'text-red-600 bg-red-100',
    neutral: 'text-gray-600 bg-gray-100'
  }

  return (
    <div
      onClick={onClick}
      className={`
        bg-white dark:bg-gray-800 rounded-lg shadow-md p-6
        border border-gray-200 dark:border-gray-700
        transition-all duration-200
        ${onClick ? 'cursor-pointer hover:shadow-lg hover:scale-105' : ''}
      `}
    >
      <div className="flex items-center justify-between">
        {/* 아이콘 */}
        <div className={`p-3 rounded-lg ${iconBgColor} dark:opacity-80`}>
          <Icon className={`w-6 h-6 ${iconColor}`} />
        </div>

        {/* 변화량 (있는 경우) */}
        {change && !loading && (
          <span
            className={`
              px-2 py-1 rounded-full text-xs font-medium
              ${changeColors[changeType]} dark:opacity-90
            `}
          >
            {change}
          </span>
        )}
      </div>

      {/* 제목 */}
      <h3 className="mt-4 text-sm font-medium text-gray-600 dark:text-gray-400">
        {title}
      </h3>

      {/* 값 */}
      {loading ? (
        <div className="mt-2 h-8 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
      ) : (
        <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
          {value}
        </p>
      )}
    </div>
  )
}
