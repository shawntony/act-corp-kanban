/**
 * Filter state management with Zustand
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { SearchFilters } from '../types/filters'
import { CorporationCard } from '../types'
import { applyFilters, extractAllTags, calculateFilterStats } from '../filterUtils'

interface FilterState {
  // Filter state
  filters: SearchFilters

  // Data
  allCorporations: CorporationCard[]
  filteredCorporations: CorporationCard[]

  // Computed values
  totalCount: number
  filteredCount: number
  availableTags: string[]

  // Actions
  setFilters: (filters: SearchFilters) => void
  updateFilter: (key: keyof SearchFilters, value: any) => void
  clearFilters: () => void
  setCorporations: (corporations: CorporationCard[]) => void
  refreshFilters: () => void
}

export const useFilterStore = create<FilterState>()(
  persist(
    (set, get) => ({
      // Initial state
      filters: {},
      allCorporations: [],
      filteredCorporations: [],
      totalCount: 0,
      filteredCount: 0,
      availableTags: [],

      // Set all filters at once
      setFilters: (filters) => {
        set({ filters })
        get().refreshFilters()
      },

      // Update a single filter field
      updateFilter: (key, value) => {
        const currentFilters = get().filters
        const newFilters = {
          ...currentFilters,
          [key]: value === undefined || value === null || value === ''
            ? undefined
            : value
        }
        set({ filters: newFilters })
        get().refreshFilters()
      },

      // Clear all filters
      clearFilters: () => {
        set({ filters: {} })
        get().refreshFilters()
      },

      // Set corporations data
      setCorporations: (corporations) => {
        const availableTags = extractAllTags(corporations)
        set({
          allCorporations: corporations,
          totalCount: corporations.length,
          availableTags
        })
        get().refreshFilters()
      },

      // Apply filters and update filtered results
      refreshFilters: () => {
        const { filters, allCorporations } = get()
        const filtered = applyFilters(allCorporations, filters)

        set({
          filteredCorporations: filtered,
          filteredCount: filtered.length
        })
      }
    }),
    {
      name: 'filter-storage', // localStorage key
      partialize: (state) => ({
        // Only persist filters, not data
        filters: state.filters
      })
    }
  )
)

// Selectors for better performance
export const selectFilters = (state: FilterState) => state.filters
export const selectFilteredCorporations = (state: FilterState) => state.filteredCorporations
export const selectTotalCount = (state: FilterState) => state.totalCount
export const selectFilteredCount = (state: FilterState) => state.filteredCount
export const selectAvailableTags = (state: FilterState) => state.availableTags
