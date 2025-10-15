/**
 * 검색 관련 localStorage 유틸리티
 */

import { SavedSearch, SearchHistoryItem, SearchFilters } from './types/filters'

const SAVED_SEARCHES_KEY = 'kanban_saved_searches'
const SEARCH_HISTORY_KEY = 'kanban_search_history'
const MAX_HISTORY_ITEMS = 10

/**
 * 저장된 검색 관리
 */
export const savedSearches = {
  /**
   * 모든 저장된 검색 가져오기
   */
  getAll(): SavedSearch[] {
    if (typeof window === 'undefined') return []
    const data = localStorage.getItem(SAVED_SEARCHES_KEY)
    return data ? JSON.parse(data) : []
  },

  /**
   * 검색 저장
   */
  save(name: string, filters: SearchFilters): SavedSearch {
    const searches = this.getAll()
    const newSearch: SavedSearch = {
      id: `search_${Date.now()}`,
      name,
      filters,
      createdAt: new Date().toISOString()
    }
    searches.push(newSearch)
    localStorage.setItem(SAVED_SEARCHES_KEY, JSON.stringify(searches))
    return newSearch
  },

  /**
   * 검색 삭제
   */
  delete(id: string): void {
    const searches = this.getAll().filter(s => s.id !== id)
    localStorage.setItem(SAVED_SEARCHES_KEY, JSON.stringify(searches))
  },

  /**
   * 마지막 사용 시간 업데이트
   */
  updateLastUsed(id: string): void {
    const searches = this.getAll()
    const search = searches.find(s => s.id === id)
    if (search) {
      search.lastUsed = new Date().toISOString()
      localStorage.setItem(SAVED_SEARCHES_KEY, JSON.stringify(searches))
    }
  },

  /**
   * 이름으로 검색 찾기
   */
  findByName(name: string): SavedSearch | undefined {
    return this.getAll().find(s => s.name === name)
  }
}

/**
 * 검색 히스토리 관리
 */
export const searchHistory = {
  /**
   * 모든 히스토리 가져오기
   */
  getAll(): SearchHistoryItem[] {
    if (typeof window === 'undefined') return []
    const data = localStorage.getItem(SEARCH_HISTORY_KEY)
    return data ? JSON.parse(data) : []
  },

  /**
   * 히스토리 추가
   */
  add(filters: SearchFilters, resultCount?: number): void {
    let history = this.getAll()

    // 새 항목 추가
    const newItem: SearchHistoryItem = {
      id: `history_${Date.now()}`,
      filters,
      timestamp: new Date().toISOString(),
      resultCount
    }

    // 맨 앞에 추가
    history.unshift(newItem)

    // 최대 개수 제한
    if (history.length > MAX_HISTORY_ITEMS) {
      history = history.slice(0, MAX_HISTORY_ITEMS)
    }

    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(history))
  },

  /**
   * 히스토리 초기화
   */
  clear(): void {
    localStorage.removeItem(SEARCH_HISTORY_KEY)
  },

  /**
   * 특정 항목 삭제
   */
  delete(id: string): void {
    const history = this.getAll().filter(h => h.id !== id)
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(history))
  }
}

/**
 * 필터가 비어있는지 확인
 */
export function isEmptyFilter(filters: SearchFilters): boolean {
  return (
    !filters.keyword &&
    !filters.description &&
    (!filters.tags || filters.tags.length === 0) &&
    (!filters.statuses || filters.statuses.length === 0) &&
    !filters.createdDateRange &&
    !filters.updatedDateRange
  )
}

/**
 * 두 필터가 동일한지 비교
 */
export function areFiltersEqual(a: SearchFilters, b: SearchFilters): boolean {
  return JSON.stringify(a) === JSON.stringify(b)
}

/**
 * 필터를 적용 가능한 문자열로 변환 (표시용)
 */
export function filterToString(filters: SearchFilters): string {
  const parts: string[] = []

  if (filters.keyword) parts.push(`이름: "${filters.keyword}"`)
  if (filters.description) parts.push(`설명: "${filters.description}"`)
  if (filters.tags && filters.tags.length > 0) {
    parts.push(`태그: ${filters.tags.join(', ')}`)
  }
  if (filters.statuses && filters.statuses.length > 0) {
    const statusLabels = {
      active: '활성',
      inactive: '비활성',
      archived: '보관됨'
    }
    parts.push(`상태: ${filters.statuses.map(s => statusLabels[s]).join(', ')}`)
  }

  return parts.join(' | ') || '모든 법인'
}
