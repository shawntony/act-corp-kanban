/**
 * Zustand 전역 상태 관리
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CorporationCard, SearchFilter, KanbanBoard } from './types'
import { SearchFilters } from './types/filters'
import { fetchCorporations } from './sheets'
import { applyFilters, extractAllTags } from './filterUtils'
import { searchHistory } from './searchStorage'

interface StoreState {
  // 데이터
  corporations: CorporationCard[]
  filteredCorporations: CorporationCard[]
  boards: KanbanBoard[]

  // 로딩 상태
  isLoading: boolean
  error: string | null

  // 검색 필터 (고급 필터 지원)
  searchFilter: SearchFilter // 레거시 호환성
  advancedFilters: SearchFilters // 새로운 고급 필터
  availableTags: string[]

  // 액션 - 법인
  loadCorporations: () => Promise<void>
  setSearchFilter: (filter: SearchFilter) => void // 레거시 호환
  setAdvancedFilters: (filters: SearchFilters) => void // 새로운 고급 필터
  applyFilter: () => void
  addCorporation: (corp: CorporationCard) => void
  updateCorporation: (id: string, updates: Partial<CorporationCard>) => void
  deleteCorporation: (id: string) => void
  moveCard: (cardId: string, targetBoardId: string) => void

  // 액션 - 보드
  addBoard: (title: string) => void
  updateBoard: (id: string, updates: Partial<KanbanBoard>) => void
  deleteBoard: (id: string) => void
  toggleBoardCollapsed: (id: string) => void
  reorderBoards: (boards: KanbanBoard[]) => void
}

// 기본 보드 생성
const createDefaultBoards = (): KanbanBoard[] => [
  {
    id: 'active',
    title: '활성',
    order: 0,
    collapsed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'inactive',
    title: '비활성',
    order: 1,
    collapsed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'archived',
    title: '보관',
    order: 2,
    collapsed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
]

export const useStore = create<StoreState>(
  persist(
    (set, get) => ({
      corporations: [],
      filteredCorporations: [],
      boards: createDefaultBoards(),
      isLoading: false,
      error: null,
      searchFilter: { query: '' },
      advancedFilters: {},
      availableTags: [],

      loadCorporations: async () => {
        set({ isLoading: true, error: null })
        try {
          const corps = await fetchCorporations()
          // 기존 카드에 boardId가 없으면 status 기반으로 설정
          const corpsWithBoard = corps.map(corp => ({
            ...corp,
            boardId: corp.boardId || corp.status
          }))

          // 사용 가능한 태그 추출
          const tags = extractAllTags(corpsWithBoard)

          set({
            corporations: corpsWithBoard,
            filteredCorporations: corpsWithBoard,
            availableTags: tags,
            isLoading: false
          })

          // 필터 재적용
          get().applyFilter()
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : 'Failed to load',
            isLoading: false
          })
        }
      },

      // 레거시 필터 지원 (기존 SearchBar와의 호환성)
      setSearchFilter: (filter) => {
        set({ searchFilter: filter })
        get().applyFilter()
      },

      // 새로운 고급 필터 설정
      setAdvancedFilters: (filters) => {
        set({ advancedFilters: filters })
        get().applyFilter()

        // 검색 히스토리에 추가 (빈 필터가 아닌 경우)
        const hasFilters = !!(
          filters.keyword ||
          filters.description ||
          (filters.tags && filters.tags.length > 0) ||
          (filters.statuses && filters.statuses.length > 0) ||
          filters.createdDateRange ||
          filters.updatedDateRange
        )

        if (hasFilters) {
          const { filteredCorporations } = get()
          searchHistory.add(filters, filteredCorporations.length)
        }
      },

      // 필터 적용 (레거시와 고급 필터 모두 지원)
      applyFilter: () => {
        const { corporations, searchFilter, advancedFilters } = get()

        // 고급 필터가 있으면 고급 필터 사용
        const hasAdvancedFilters = !!(
          advancedFilters.keyword ||
          advancedFilters.description ||
          (advancedFilters.tags && advancedFilters.tags.length > 0) ||
          (advancedFilters.statuses && advancedFilters.statuses.length > 0) ||
          advancedFilters.createdDateRange ||
          advancedFilters.updatedDateRange
        )

        let filtered: CorporationCard[]

        if (hasAdvancedFilters) {
          // 고급 필터 사용
          filtered = applyFilters(corporations, advancedFilters)
        } else {
          // 레거시 필터 사용 (기존 로직)
          filtered = [...corporations]

          if (searchFilter.query) {
            const query = searchFilter.query.toLowerCase()
            filtered = filtered.filter(corp =>
              corp.name.toLowerCase().includes(query) ||
              corp.envKey.toLowerCase().includes(query) ||
              corp.description?.toLowerCase().includes(query)
            )
          }

          if (searchFilter.status) {
            filtered = filtered.filter(corp => corp.status === searchFilter.status)
          }

          if (searchFilter.tags && searchFilter.tags.length > 0) {
            filtered = filtered.filter(corp =>
              searchFilter.tags!.some(tag => corp.tags?.includes(tag))
            )
          }
        }

        set({ filteredCorporations: filtered })
      },

      addCorporation: (corp) => {
        set(state => ({
          corporations: [...state.corporations, corp],
          filteredCorporations: [...state.filteredCorporations, corp]
        }))
      },

      updateCorporation: (id, updates) => {
        set(state => ({
          corporations: state.corporations.map(c =>
            c.id === id ? { ...c, ...updates, updatedAt: new Date().toISOString() } : c
          )
        }))
        get().applyFilter()
      },

      deleteCorporation: (id) => {
        set(state => ({
          corporations: state.corporations.filter(c => c.id !== id)
        }))
        get().applyFilter()
      },

      moveCard: (cardId, targetBoardId) => {
        set(state => ({
          corporations: state.corporations.map(c =>
            c.id === cardId
              ? { ...c, boardId: targetBoardId, updatedAt: new Date().toISOString() }
              : c
          )
        }))
        get().applyFilter()
      },

      // 보드 관리
      addBoard: (title) => {
        const newBoard: KanbanBoard = {
          id: `board_${Date.now()}`,
          title,
          order: get().boards.length,
          collapsed: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
        set(state => ({
          boards: [...state.boards, newBoard]
        }))
      },

      updateBoard: (id, updates) => {
        set(state => ({
          boards: state.boards.map(b =>
            b.id === id ? { ...b, ...updates, updatedAt: new Date().toISOString() } : b
          )
        }))
      },

      deleteBoard: (id) => {
        const { boards, corporations } = get()
        // 기본 보드는 삭제 불가
        if (['active', 'inactive', 'archived'].includes(id)) {
          alert('기본 보드는 삭제할 수 없습니다.')
          return
        }

        // 해당 보드의 카드들을 첫 번째 보드로 이동
        const firstBoard = boards.find(b => b.id !== id)
        if (firstBoard) {
          set(state => ({
            corporations: state.corporations.map(c =>
              c.boardId === id ? { ...c, boardId: firstBoard.id } : c
            ),
            boards: state.boards.filter(b => b.id !== id)
          }))
        }
        get().applyFilter()
      },

      toggleBoardCollapsed: (id) => {
        set(state => ({
          boards: state.boards.map(b =>
            b.id === id ? { ...b, collapsed: !b.collapsed } : b
          )
        }))
      },

      reorderBoards: (boards) => {
        set({ boards })
      }
    }),
    {
      name: 'kanban-storage',
      partialize: (state) => ({ boards: state.boards })
    }
  )
)
