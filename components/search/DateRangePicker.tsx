'use client'

import { useState } from 'react'
import { Calendar, X } from 'lucide-react'
import { DateRange, DATE_PRESETS } from '@/lib/types/filters'

interface DateRangePickerProps {
  label: string
  value?: DateRange
  onChange: (range?: DateRange) => void
}

export default function DateRangePicker({
  label,
  value,
  onChange
}: DateRangePickerProps) {
  const [showCustom, setShowCustom] = useState(false)

  const handlePresetClick = (presetId: string) => {
    const preset = DATE_PRESETS.find(p => p.id === presetId)
    if (preset) {
      onChange(preset.getValue())
      setShowCustom(false)
    }
  }

  const handleCustomDateChange = (field: 'from' | 'to', dateString: string) => {
    const newRange = { ...value }

    if (dateString) {
      newRange[field] = dateString
    } else {
      delete newRange[field]
    }

    // Only update if there's at least one date
    if (newRange.from || newRange.to) {
      onChange(newRange)
    } else {
      onChange(undefined)
    }
  }

  const handleClear = () => {
    onChange(undefined)
    setShowCustom(false)
  }

  const formatDateForInput = (date?: Date | string): string => {
    if (!date) return ''
    const d = typeof date === 'string' ? new Date(date) : date
    return d.toISOString().split('T')[0]
  }

  const isPresetActive = (presetId: string): boolean => {
    if (!value) return false
    const preset = DATE_PRESETS.find(p => p.id === presetId)
    if (!preset) return false

    const presetRange = preset.getValue()
    const presetFrom = formatDateForInput(presetRange.from)
    const presetTo = formatDateForInput(presetRange.to)
    const currentFrom = formatDateForInput(value.from)
    const currentTo = formatDateForInput(value.to)

    return presetFrom === currentFrom && presetTo === currentTo
  }

  const hasValue = !!(value?.from || value?.to)

  return (
    <div className="space-y-3">
      {/* Label with clear button */}
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          <Calendar className="inline-block w-4 h-4 mr-1 mb-1" />
          {label}
        </label>
        {hasValue && (
          <button
            onClick={handleClear}
            className="text-sm text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 flex items-center"
          >
            <X className="w-3 h-3 mr-1" />
            초기화
          </button>
        )}
      </div>

      {/* Date presets */}
      <div className="flex flex-wrap gap-2">
        {DATE_PRESETS.map((preset) => {
          const isActive = isPresetActive(preset.id)
          return (
            <button
              key={preset.id}
              onClick={() => handlePresetClick(preset.id)}
              className={`
                px-3 py-1.5 rounded-lg text-sm transition-all
                ${isActive
                  ? 'bg-blue-500 text-white ring-2 ring-blue-600'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }
              `}
            >
              {preset.label}
            </button>
          )
        })}
      </div>

      {/* Custom date toggle */}
      <div>
        <button
          onClick={() => setShowCustom(!showCustom)}
          className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
        >
          {showCustom ? '프리셋 선택' : '직접 입력'}
        </button>
      </div>

      {/* Custom date inputs */}
      {showCustom && (
        <div className="space-y-2 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
              시작일
            </label>
            <input
              type="date"
              value={formatDateForInput(value?.from)}
              onChange={(e) => handleCustomDateChange('from', e.target.value)}
              max={formatDateForInput(value?.to || new Date())}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
              종료일
            </label>
            <input
              type="date"
              value={formatDateForInput(value?.to)}
              onChange={(e) => handleCustomDateChange('to', e.target.value)}
              min={formatDateForInput(value?.from)}
              max={formatDateForInput(new Date())}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>
        </div>
      )}

      {/* Current selection display */}
      {hasValue && !showCustom && (
        <div className="text-xs text-gray-600 dark:text-gray-400 p-2 bg-blue-50 dark:bg-blue-900/20 rounded border border-blue-200 dark:border-blue-800">
          {value?.from && (
            <span>
              시작: {formatDateForInput(value.from)}
            </span>
          )}
          {value?.from && value?.to && <span className="mx-2">→</span>}
          {value?.to && (
            <span>
              종료: {formatDateForInput(value.to)}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
