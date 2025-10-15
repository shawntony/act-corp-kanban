'use client'

import { Clock, Plus, Edit } from 'lucide-react'

interface Activity {
  id: string
  name: string
  status: 'active' | 'inactive' | 'archived'
  action: 'created' | 'updated'
  actionText: string
  timestamp: string
  timeAgo: string
}

interface ActivityFeedProps {
  activities: Activity[]
  loading?: boolean
}

export default function ActivityFeed({ activities, loading = false }: ActivityFeedProps) {
  const statusColors = {
    active: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    inactive: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300',
    archived: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
  }

  const statusText = {
    active: '활성',
    inactive: '비활성',
    archived: '보관됨'
  }

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-start space-x-3 animate-pulse">
            <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (!activities || activities.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        <Clock className="w-12 h-12 mx-auto mb-3 opacity-50" />
        <p>최근 활동이 없습니다</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {activities.map((activity) => {
        const Icon = activity.action === 'created' ? Plus : Edit

        return (
          <div
            key={activity.id}
            className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
          >
            {/* 아이콘 */}
            <div
              className={`
                p-2 rounded-full
                ${activity.action === 'created'
                  ? 'bg-blue-100 dark:bg-blue-900'
                  : 'bg-purple-100 dark:bg-purple-900'
                }
              `}
            >
              <Icon
                className={`
                  w-4 h-4
                  ${activity.action === 'created'
                    ? 'text-blue-600 dark:text-blue-300'
                    : 'text-purple-600 dark:text-purple-300'
                  }
                `}
              />
            </div>

            {/* 내용 */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {activity.name}
                </p>
                <span
                  className={`
                    px-2 py-0.5 rounded-full text-xs font-medium
                    ${statusColors[activity.status]}
                  `}
                >
                  {statusText[activity.status]}
                </span>
              </div>
              <div className="flex items-center space-x-2 mt-1">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {activity.actionText}
                </p>
                <span className="text-gray-400 dark:text-gray-500">•</span>
                <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  {activity.timeAgo}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
