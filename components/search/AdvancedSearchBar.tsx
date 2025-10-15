'use client'

import { useState } from 'react'
import { Search, Filter, X, Bookmark, History as HistoryIcon, Zap } from 'lucide-react'
import { SearchFilters, QuickFilter, DEFAULT_QUICK_FILTERS } from '@/lib/types/filters'
import AdvancedFilterPanel from './AdvancedFilterPanel'
import SavedSearchPanel from './SavedSearchPanel'
import SearchHistoryPanel from './SearchHistoryPanel'

interface AdvancedSearchBarProps {
  filters: SearchFilters
  onFiltersChange: (filters: SearchFilters) => void
  availableTags: string[]
  totalCount: number
  filteredCount: number
}

type TabType = 'advanced' | 'saved' | 'history'

export default function AdvancedSearchBar({
  filters,
  onFiltersChange,
  availableTags,
  totalCount,
  filteredCount
}: AdvancedSearchBarProps) {
  const [showPanel, setShowPanel] = useState(false)
  const [activeTab, setActiveTab] = useState<TabType>('advanced')
  const [quickSearchQuery, setQuickSearchQuery] = useState('')

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault()
    onFiltersChange({
      ...filters,
      keyword: quickSearchQuery || undefined
    })
  }

  const handleQuickFilterClick = (quickFilter: QuickFilter) => {
    onFiltersChange({
      ...filters,
      ...quickFilter.filters
    })
  }

  const handleClearAll = () => {
    setQuickSearchQuery('')
    onFiltersChange({})
  }

  const handleLoadSavedSearch = (loadedFilters: SearchFilters) => {
    onFiltersChange(loadedFilters)
    // Also update quick search input if keyword exists
    if (loadedFilters.keyword) {
      setQuickSearchQuery(loadedFilters.keyword)
    }
    setShowPanel(false)
  }

  const handleLoadHistory = (historyFilters: SearchFilters) => {
    onFiltersChange(historyFilters)
    // Also update quick search input if keyword exists
    if (historyFilters.keyword) {
      setQuickSearchQuery(historyFilters.keyword)
    }
    setShowPanel(false)
  }

  const isAnyFilterActive = !!(
    filters.keyword ||
    filters.description ||
    (filters.tags && filters.tags.length > 0) ||
    (filters.statuses && filters.statuses.length > 0) ||
    filters.createdDateRange ||
    filters.updatedDateRange
  )

  const filterPercentage = totalCount > 0
    ? Math.round((filteredCount / totalCount) * 100)
    : 0

  return (
    <div className="space-y-4">
      {/* Main Search Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-lg p-4">
        {/* Quick Search Input */}
        <form onSubmit={handleQuickSearch} className="flex gap-3 mb-4">
          <div className="flex-1 relative group">
            <div className="absolute left-3 top-1/2 -translate-y-1/2">
              <Search className="w-5 h-5 text-gray-400 dark:text-gray-500 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400 transition-colors" />
            </div>
            <input
              type="text"
              value={quickSearchQuery}
              onChange={(e) => setQuickSearchQuery(e.target.value)}
              placeholder="법인명, envKey로 빠른 검색..."
              className="w-full pl-10 pr-10 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />
            {quickSearchQuery && (
              <button
                type="button"
                onClick={() => setQuickSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full transition-colors"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            )}
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-all shadow-sm hover:shadow-md"
          >
            검색
          </button>

          <button
            type="button"
            onClick={() => setShowPanel(!showPanel)}
            className={`px-4 py-2.5 border rounded-lg flex items-center gap-2 font-medium transition-all ${
              showPanel || isAnyFilterActive
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            <Filter className="w-5 h-5" />
            <span className="hidden sm:inline">필터</span>
            {isAnyFilterActive && (
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            )}
          </button>

          {isAnyFilterActive && (
            <button
              type="button"
              onClick={handleClearAll}
              className="px-4 py-2.5 border border-red-300 dark:border-red-800 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 font-medium transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </form>

        {/* Quick Filters */}
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mr-2">
            <Zap className="w-4 h-4 mr-1" />
            빠른 필터:
          </div>
          {DEFAULT_QUICK_FILTERS.map((quickFilter) => (
            <button
              key={quickFilter.id}
              onClick={() => handleQuickFilterClick(quickFilter)}
              className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
            >
              {quickFilter.name}
            </button>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <span className="text-gray-600 dark:text-gray-400">
              전체: <strong className="text-gray-900 dark:text-white">{totalCount}</strong>개
            </span>
            {isAnyFilterActive && (
              <>
                <span className="text-gray-400">→</span>
                <span className="text-blue-600 dark:text-blue-400">
                  필터링: <strong>{filteredCount}</strong>개 ({filterPercentage}%)
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Advanced Panel with Tabs */}
      {showPanel && (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-lg p-4 animate-in fade-in slide-in-from-top-2 duration-300">
          {/* Tab Headers */}
          <div className="flex space-x-1 mb-4 border-b border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setActiveTab('advanced')}
              className={`flex items-center space-x-2 px-4 py-2 font-medium rounded-t-lg transition-all ${
                activeTab === 'advanced'
                  ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-b-2 border-blue-600'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50'
              }`}
            >
              <Filter className="w-4 h-4" />
              <span>고급 필터</span>
            </button>
            <button
              onClick={() => setActiveTab('saved')}
              className={`flex items-center space-x-2 px-4 py-2 font-medium rounded-t-lg transition-all ${
                activeTab === 'saved'
                  ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-b-2 border-blue-600'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              <span>저장된 검색</span>
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center space-x-2 px-4 py-2 font-medium rounded-t-lg transition-all ${
                activeTab === 'history'
                  ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-b-2 border-blue-600'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50'
              }`}
            >
              <HistoryIcon className="w-4 h-4" />
              <span>최근 검색</span>
            </button>
          </div>

          {/* Tab Content */}
          <div className="mt-4">
            {activeTab === 'advanced' && (
              <AdvancedFilterPanel
                filters={filters}
                onFiltersChange={onFiltersChange}
                availableTags={availableTags}
                onClearAll={handleClearAll}
              />
            )}
            {activeTab === 'saved' && (
              <SavedSearchPanel
                currentFilters={filters}
                onLoadSearch={handleLoadSavedSearch}
              />
            )}
            {activeTab === 'history' && (
              <SearchHistoryPanel
                onLoadHistory={handleLoadHistory}
              />
            )}
          </div>
        </div>
      )}
    </div>
  )
}
