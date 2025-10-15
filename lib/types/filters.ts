/**
 * 고급 검색 필터 타입 정의
 */

export interface SearchFilters {
  // 텍스트 검색
  keyword?: string              // 이름 검색 (기존)
  description?: string          // 설명 검색 (새로운 기능)

  // 태그 필터
  tags?: string[]              // 선택된 태그 배열

  // 상태 필터
  statuses?: Array<'active' | 'inactive' | 'archived'>  // 다중 선택

  // 날짜 필터
  createdDateRange?: DateRange
  updatedDateRange?: DateRange

  // 정렬
  sortBy?: 'name' | 'createdAt' | 'updatedAt'
  sortOrder?: 'asc' | 'desc'
}

export interface DateRange {
  from?: Date | string
  to?: Date | string
}

/**
 * 저장된 검색 쿼리
 */
export interface SavedSearch {
  id: string
  name: string
  filters: SearchFilters
  createdAt: string
  lastUsed?: string
}

/**
 * 검색 히스토리 항목
 */
export interface SearchHistoryItem {
  id: string
  filters: SearchFilters
  timestamp: string
  resultCount?: number
}

/**
 * 빠른 필터 프리셋
 */
export interface QuickFilter {
  id: string
  name: string
  icon?: string
  filters: SearchFilters
}

/**
 * 필터 통계
 */
export interface FilterStats {
  totalResults: number
  filteredResults: number
  filterApplied: boolean
}

/**
 * 필터 옵션
 */
export interface FilterOptions {
  availableTags: string[]       // 사용 가능한 모든 태그
  datePresets: DatePreset[]     // 날짜 프리셋
}

export interface DatePreset {
  id: string
  label: string
  getValue: () => DateRange
}

/**
 * 기본 빠른 필터 프리셋
 */
export const DEFAULT_QUICK_FILTERS: QuickFilter[] = [
  {
    id: 'active-only',
    name: '활성 법인만',
    icon: 'check-circle',
    filters: { statuses: ['active'] }
  },
  {
    id: 'inactive-only',
    name: '비활성 법인만',
    icon: 'alert-circle',
    filters: { statuses: ['inactive'] }
  },
  {
    id: 'recent',
    name: '최근 생성',
    icon: 'clock',
    filters: {
      sortBy: 'createdAt',
      sortOrder: 'desc'
    }
  },
  {
    id: 'archived',
    name: '보관됨',
    icon: 'archive',
    filters: { statuses: ['archived'] }
  }
]

/**
 * 날짜 프리셋
 */
export const DATE_PRESETS: DatePreset[] = [
  {
    id: 'today',
    label: '오늘',
    getValue: () => {
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      return { from: today, to: new Date() }
    }
  },
  {
    id: 'last-7-days',
    label: '최근 7일',
    getValue: () => {
      const from = new Date()
      from.setDate(from.getDate() - 7)
      return { from, to: new Date() }
    }
  },
  {
    id: 'last-30-days',
    label: '최근 30일',
    getValue: () => {
      const from = new Date()
      from.setDate(from.getDate() - 30)
      return { from, to: new Date() }
    }
  },
  {
    id: 'last-90-days',
    label: '최근 90일',
    getValue: () => {
      const from = new Date()
      from.setDate(from.getDate() - 90)
      return { from, to: new Date() }
    }
  },
  {
    id: 'this-month',
    label: '이번 달',
    getValue: () => {
      const now = new Date()
      const from = new Date(now.getFullYear(), now.getMonth(), 1)
      return { from, to: new Date() }
    }
  },
  {
    id: 'last-month',
    label: '지난 달',
    getValue: () => {
      const now = new Date()
      const from = new Date(now.getFullYear(), now.getMonth() - 1, 1)
      const to = new Date(now.getFullYear(), now.getMonth(), 0)
      return { from, to }
    }
  }
]
