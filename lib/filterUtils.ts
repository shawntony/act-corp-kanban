/**
 * 필터 적용 유틸리티
 */

import { CorporationCard } from './types'
import { SearchFilters } from './types/filters'

/**
 * 법인 배열에 필터 적용
 */
export function applyFilters(
  corporations: CorporationCard[],
  filters: SearchFilters
): CorporationCard[] {
  let filtered = [...corporations]

  // 이름 검색 (keyword)
  if (filters.keyword) {
    const keyword = filters.keyword.toLowerCase()
    filtered = filtered.filter(corp =>
      corp.name.toLowerCase().includes(keyword) ||
      corp.envKey.toLowerCase().includes(keyword)
    )
  }

  // 설명 검색 (description)
  if (filters.description) {
    const description = filters.description.toLowerCase()
    filtered = filtered.filter(corp =>
      corp.description?.toLowerCase().includes(description)
    )
  }

  // 태그 필터 (tags)
  if (filters.tags && filters.tags.length > 0) {
    filtered = filtered.filter(corp =>
      corp.tags && filters.tags!.some(tag => corp.tags.includes(tag))
    )
  }

  // 상태 필터 (statuses)
  if (filters.statuses && filters.statuses.length > 0) {
    filtered = filtered.filter(corp =>
      filters.statuses!.includes(corp.status)
    )
  }

  // 생성일 필터
  if (filters.createdDateRange) {
    filtered = filterByDateRange(
      filtered,
      'createdAt',
      filters.createdDateRange.from,
      filters.createdDateRange.to
    )
  }

  // 수정일 필터
  if (filters.updatedDateRange) {
    filtered = filterByDateRange(
      filtered,
      'updatedAt',
      filters.updatedDateRange.from,
      filters.updatedDateRange.to
    )
  }

  // 정렬
  if (filters.sortBy) {
    filtered = sortCorporations(filtered, filters.sortBy, filters.sortOrder || 'asc')
  }

  return filtered
}

/**
 * 날짜 범위로 필터링
 */
function filterByDateRange(
  corporations: CorporationCard[],
  dateField: 'createdAt' | 'updatedAt',
  from?: Date | string,
  to?: Date | string
): CorporationCard[] {
  return corporations.filter(corp => {
    const dateValue = new Date(corp[dateField])

    if (from) {
      const fromDate = new Date(from)
      fromDate.setHours(0, 0, 0, 0)
      if (dateValue < fromDate) return false
    }

    if (to) {
      const toDate = new Date(to)
      toDate.setHours(23, 59, 59, 999)
      if (dateValue > toDate) return false
    }

    return true
  })
}

/**
 * 정렬
 */
function sortCorporations(
  corporations: CorporationCard[],
  sortBy: 'name' | 'createdAt' | 'updatedAt',
  sortOrder: 'asc' | 'desc'
): CorporationCard[] {
  return [...corporations].sort((a, b) => {
    let comparison = 0

    if (sortBy === 'name') {
      comparison = a.name.localeCompare(b.name, 'ko')
    } else {
      const dateA = new Date(a[sortBy]).getTime()
      const dateB = new Date(b[sortBy]).getTime()
      comparison = dateA - dateB
    }

    return sortOrder === 'asc' ? comparison : -comparison
  })
}

/**
 * 사용 가능한 모든 태그 추출
 */
export function extractAllTags(corporations: CorporationCard[]): string[] {
  const tagsSet = new Set<string>()

  corporations.forEach(corp => {
    if (corp.tags) {
      corp.tags.forEach(tag => tagsSet.add(tag))
    }
  })

  return Array.from(tagsSet).sort()
}

/**
 * 필터 통계 계산
 */
export function calculateFilterStats(
  total: number,
  filtered: number
): {
  total: number
  filtered: number
  percentage: number
  isFiltered: boolean
} {
  return {
    total,
    filtered,
    percentage: total > 0 ? Math.round((filtered / total) * 100) : 0,
    isFiltered: filtered < total
  }
}
