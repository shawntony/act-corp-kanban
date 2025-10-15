'use client'

import { useState, useEffect } from 'react'
import { History, Trash2, Clock, FileText } from 'lucide-react'
import { SearchFilters, SearchHistoryItem } from '@/lib/types/filters'
import { searchHistory, filterToString } from '@/lib/searchStorage'

interface SearchHistoryPanelProps {
  onLoadHistory: (filters: SearchFilters) => void
}

export default function SearchHistoryPanel({
  onLoadHistory
}: SearchHistoryPanelProps) {
  const [history, setHistory] = useState<SearchHistoryItem[]>([])

  useEffect(() => {
    loadHistory()
  }, [])

  const loadHistory = () => {
    setHistory(searchHistory.getAll())
  }

  const handleLoad = (item: SearchHistoryItem) => {
    onLoadHistory(item.filters)
  }

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    searchHistory.delete(id)
    loadHistory()
  }

  const handleClearAll = () => {
    if (confirm('모든 검색 기록을 삭제하시겠습니까?')) {
      searchHistory.clear()
      loadHistory()
    }
  }

  const formatTime = (timestamp: string): string => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / (1000 * 60))
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

    if (diffMins < 1) return '방금 전'
    if (diffMins < 60) return `${diffMins}분 전`
    if (diffHours < 24) return `${diffHours}시간 전`
    if (diffDays < 7) return `${diffDays}일 전`

    return date.toLocaleDateString('ko-KR', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <History className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          <h3 className="font-medium text-gray-900 dark:text-white">
            최근 검색
          </h3>
          <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded-full">
            {history.length}
          </span>
        </div>
        {history.length > 0 && (
          <button
            onClick={handleClearAll}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-lg text-sm text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
          >
            <Trash2 className="w-4 h-4" />
            <span>모두 삭제</span>
          </button>
        )}
      </div>

      {/* History List */}
      <div className="space-y-2">
        {history.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <History className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p className="text-sm">검색 기록이 없습니다</p>
            <p className="text-xs mt-1">검색을 수행하면 여기에 표시됩니다</p>
          </div>
        ) : (
          <div className="space-y-2">
            {history.map((item, index) => (
              <div
                key={item.id}
                onClick={() => handleLoad(item)}
                className="group p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <Clock className="w-3 h-3 text-gray-500 dark:text-gray-400 flex-shrink-0" />
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {formatTime(item.timestamp)}
                      </span>
                      {item.resultCount !== undefined && (
                        <span className="px-1.5 py-0.5 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs rounded">
                          {item.resultCount}개 결과
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300 truncate">
                      {filterToString(item.filters)}
                    </p>
                  </div>
                  <button
                    onClick={(e) => handleDelete(item.id, e)}
                    className="ml-2 p-1.5 text-gray-400 hover:text-red-600 dark:hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                    title="삭제"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Info footer */}
      {history.length > 0 && (
        <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
            <FileText className="w-3 h-3 mr-1" />
            최근 10개의 검색 기록이 자동으로 저장됩니다
          </p>
        </div>
      )}
    </div>
  )
}
