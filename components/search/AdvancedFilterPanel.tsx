'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp, X, Filter } from 'lucide-react'
import { SearchFilters, DateRange } from '@/lib/types/filters'
import DateRangePicker from './DateRangePicker'

interface AdvancedFilterPanelProps {
  filters: SearchFilters
  onFiltersChange: (filters: SearchFilters) => void
  availableTags: string[]
  onClearAll: () => void
}

export default function AdvancedFilterPanel({
  filters,
  onFiltersChange,
  availableTags,
  onClearAll
}: AdvancedFilterPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const handleTextChange = (field: keyof SearchFilters, value: string) => {
    onFiltersChange({
      ...filters,
      [field]: value || undefined
    })
  }

  const handleStatusToggle = (status: 'active' | 'inactive' | 'archived') => {
    const currentStatuses = filters.statuses || []
    const newStatuses = currentStatuses.includes(status)
      ? currentStatuses.filter(s => s !== status)
      : [...currentStatuses, status]

    onFiltersChange({
      ...filters,
      statuses: newStatuses.length > 0 ? newStatuses : undefined
    })
  }

  const handleTagToggle = (tag: string) => {
    const currentTags = filters.tags || []
    const newTags = currentTags.includes(tag)
      ? currentTags.filter(t => t !== tag)
      : [...currentTags, tag]

    onFiltersChange({
      ...filters,
      tags: newTags.length > 0 ? newTags : undefined
    })
  }

  const handleDateRangeChange = (field: 'createdDateRange' | 'updatedDateRange', range?: DateRange) => {
    onFiltersChange({
      ...filters,
      [field]: range
    })
  }

  const isAnyFilterActive = !!(
    filters.keyword ||
    filters.description ||
    (filters.tags && filters.tags.length > 0) ||
    (filters.statuses && filters.statuses.length > 0) ||
    filters.createdDateRange ||
    filters.updatedDateRange
  )

  const statusOptions = [
    { value: 'active' as const, label: '활성', color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' },
    { value: 'inactive' as const, label: '비활성', color: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300' },
    { value: 'archived' as const, label: '보관됨', color: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300' }
  ]

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
      {/* 헤더 */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
      >
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          <span className="font-medium text-gray-900 dark:text-white">
            고급 필터
          </span>
          {isAnyFilterActive && (
            <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 text-xs rounded-full">
              적용됨
            </span>
          )}
        </div>
        <div className="flex items-center space-x-2">
          {isAnyFilterActive && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onClearAll()
              }}
              className="px-3 py-1 text-sm text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
            >
              모두 초기화
            </button>
          )}
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          )}
        </div>
      </button>

      {/* 필터 컨텐츠 */}
      {isExpanded && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-4">
          {/* 이름 검색 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              이름 검색
            </label>
            <input
              type="text"
              value={filters.keyword || ''}
              onChange={(e) => handleTextChange('keyword', e.target.value)}
              placeholder="법인 이름 또는 envKey로 검색..."
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* 설명 검색 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              설명 검색
            </label>
            <input
              type="text"
              value={filters.description || ''}
              onChange={(e) => handleTextChange('description', e.target.value)}
              placeholder="설명 내용으로 검색..."
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* 상태 필터 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              상태
            </label>
            <div className="flex flex-wrap gap-2">
              {statusOptions.map((option) => {
                const isSelected = filters.statuses?.includes(option.value)
                return (
                  <button
                    key={option.value}
                    onClick={() => handleStatusToggle(option.value)}
                    className={`
                      px-3 py-1.5 rounded-lg text-sm font-medium transition-all
                      ${isSelected
                        ? option.color + ' ring-2 ring-blue-500'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }
                    `}
                  >
                    {option.label}
                    {isSelected && filters.statuses && filters.statuses.length > 1 && (
                      <X className="inline-block ml-1 w-3 h-3" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* 태그 필터 */}
          {availableTags.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                태그
              </label>
              <div className="flex flex-wrap gap-2">
                {availableTags.map((tag) => {
                  const isSelected = filters.tags?.includes(tag)
                  return (
                    <button
                      key={tag}
                      onClick={() => handleTagToggle(tag)}
                      className={`
                        px-3 py-1.5 rounded-lg text-sm transition-all
                        ${isSelected
                          ? 'bg-blue-500 text-white ring-2 ring-blue-600'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                        }
                      `}
                    >
                      {tag}
                      {isSelected && (
                        <X className="inline-block ml-1 w-3 h-3" />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* 날짜 범위 필터 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 생성일 필터 */}
            <div>
              <DateRangePicker
                label="생성일"
                value={filters.createdDateRange}
                onChange={(range) => handleDateRangeChange('createdDateRange', range)}
              />
            </div>

            {/* 수정일 필터 */}
            <div>
              <DateRangePicker
                label="수정일"
                value={filters.updatedDateRange}
                onChange={(range) => handleDateRangeChange('updatedDateRange', range)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
