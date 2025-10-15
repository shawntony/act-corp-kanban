'use client'

import { useState, useEffect } from 'react'
import { Bookmark, Plus, Trash2, Clock } from 'lucide-react'
import { SearchFilters, SavedSearch } from '@/lib/types/filters'
import { savedSearches, isEmptyFilter, filterToString } from '@/lib/searchStorage'

interface SavedSearchPanelProps {
  currentFilters: SearchFilters
  onLoadSearch: (filters: SearchFilters) => void
}

export default function SavedSearchPanel({
  currentFilters,
  onLoadSearch
}: SavedSearchPanelProps) {
  const [searches, setSearches] = useState<SavedSearch[]>([])
  const [showSaveDialog, setShowSaveDialog] = useState(false)
  const [saveName, setSaveName] = useState('')
  const [saveError, setSaveError] = useState('')

  useEffect(() => {
    loadSearches()
  }, [])

  const loadSearches = () => {
    setSearches(savedSearches.getAll())
  }

  const handleSave = () => {
    // Validate
    if (!saveName.trim()) {
      setSaveError('검색 이름을 입력해주세요')
      return
    }

    if (isEmptyFilter(currentFilters)) {
      setSaveError('저장할 필터가 없습니다')
      return
    }

    // Check for duplicate name
    if (savedSearches.findByName(saveName.trim())) {
      setSaveError('같은 이름의 검색이 이미 존재합니다')
      return
    }

    // Save
    savedSearches.save(saveName.trim(), currentFilters)

    // Reset and reload
    setSaveName('')
    setSaveError('')
    setShowSaveDialog(false)
    loadSearches()
  }

  const handleLoad = (search: SavedSearch) => {
    savedSearches.updateLastUsed(search.id)
    onLoadSearch(search.filters)
    loadSearches() // Refresh to update last used time
  }

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()

    if (confirm('이 검색을 삭제하시겠습니까?')) {
      savedSearches.delete(id)
      loadSearches()
    }
  }

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString)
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
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const canSave = !isEmptyFilter(currentFilters)

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Bookmark className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          <h3 className="font-medium text-gray-900 dark:text-white">
            저장된 검색
          </h3>
          <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded-full">
            {searches.length}
          </span>
        </div>
        <button
          onClick={() => setShowSaveDialog(true)}
          disabled={!canSave}
          className={`
            flex items-center space-x-1 px-3 py-1.5 rounded-lg text-sm transition-all
            ${canSave
              ? 'bg-blue-500 text-white hover:bg-blue-600'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-600 cursor-not-allowed'
            }
          `}
        >
          <Plus className="w-4 h-4" />
          <span>저장</span>
        </button>
      </div>

      {/* Save Dialog */}
      {showSaveDialog && (
        <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <div className="space-y-2">
            <input
              type="text"
              value={saveName}
              onChange={(e) => {
                setSaveName(e.target.value)
                setSaveError('')
              }}
              placeholder="검색 이름 입력..."
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              autoFocus
            />
            {saveError && (
              <p className="text-sm text-red-600 dark:text-red-400">
                {saveError}
              </p>
            )}
            <div className="text-xs text-gray-600 dark:text-gray-400 p-2 bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700">
              <strong>현재 필터:</strong> {filterToString(currentFilters)}
            </div>
            <div className="flex space-x-2">
              <button
                onClick={handleSave}
                className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm"
              >
                저장
              </button>
              <button
                onClick={() => {
                  setShowSaveDialog(false)
                  setSaveName('')
                  setSaveError('')
                }}
                className="flex-1 px-3 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 text-sm"
              >
                취소
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Saved Searches List */}
      <div className="space-y-2">
        {searches.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <Bookmark className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p className="text-sm">저장된 검색이 없습니다</p>
            <p className="text-xs mt-1">필터를 설정하고 저장 버튼을 눌러보세요</p>
          </div>
        ) : (
          searches.map((search) => (
            <div
              key={search.id}
              onClick={() => handleLoad(search)}
              className="group p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <Bookmark className="w-4 h-4 text-blue-500 flex-shrink-0" />
                    <h4 className="font-medium text-gray-900 dark:text-white truncate">
                      {search.name}
                    </h4>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 truncate mb-2">
                    {filterToString(search.filters)}
                  </p>
                  <div className="flex items-center space-x-3 text-xs text-gray-500 dark:text-gray-500">
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      생성: {formatDate(search.createdAt)}
                    </span>
                    {search.lastUsed && (
                      <span className="flex items-center">
                        마지막 사용: {formatDate(search.lastUsed)}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={(e) => handleDelete(search.id, e)}
                  className="ml-2 p-1.5 text-gray-400 hover:text-red-600 dark:hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                  title="삭제"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
