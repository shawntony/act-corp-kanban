/**
 * 데이터 미리보기 및 검증 결과 컴포넌트
 */

'use client'

import { useState } from 'react'
import { CheckCircle, XCircle, AlertTriangle, ChevronDown, ChevronRight } from 'lucide-react'
import { ImportResult, ImportRow } from '@/lib/types/import-export'

interface DataPreviewProps {
  result: ImportResult
  onConfirm: () => void
  onCancel: () => void
}

export default function DataPreview({ result, onConfirm, onCancel }: DataPreviewProps) {
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set())
  const [filter, setFilter] = useState<'all' | 'valid' | 'invalid'>('all')

  const toggleRow = (rowIndex: number) => {
    const newExpanded = new Set(expandedRows)
    if (newExpanded.has(rowIndex)) {
      newExpanded.delete(rowIndex)
    } else {
      newExpanded.add(rowIndex)
    }
    setExpandedRows(newExpanded)
  }

  const filteredRows = result.rows.filter(row => {
    if (filter === 'valid') return row.isValid
    if (filter === 'invalid') return !row.isValid
    return true
  })

  const canImport = result.validRows > 0

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700">
      <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-100">
        📊 데이터 미리보기
      </h2>

      {/* 요약 통계 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
          <p className="text-sm text-blue-600 dark:text-blue-400 mb-1">전체</p>
          <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">{result.totalRows}</p>
        </div>
        <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
          <p className="text-sm text-green-600 dark:text-green-400 mb-1">유효</p>
          <p className="text-2xl font-bold text-green-900 dark:text-green-100">{result.validRows}</p>
        </div>
        <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-800">
          <p className="text-sm text-red-600 dark:text-red-400 mb-1">오류</p>
          <p className="text-2xl font-bold text-red-900 dark:text-red-100">{result.invalidRows}</p>
        </div>
        <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800">
          <p className="text-sm text-yellow-600 dark:text-yellow-400 mb-1">경고</p>
          <p className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{result.warnings}</p>
        </div>
      </div>

      {/* 필터 */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === 'all'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          전체 ({result.totalRows})
        </button>
        <button
          onClick={() => setFilter('valid')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === 'valid'
              ? 'bg-green-600 text-white'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          유효 ({result.validRows})
        </button>
        <button
          onClick={() => setFilter('invalid')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === 'invalid'
              ? 'bg-red-600 text-white'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          오류 ({result.invalidRows})
        </button>
      </div>

      {/* 데이터 목록 */}
      <div className="max-h-96 overflow-y-auto border border-gray-200 dark:border-gray-700 rounded-lg mb-6">
        {filteredRows.map((row) => (
          <div
            key={row.rowIndex}
            className="border-b border-gray-200 dark:border-gray-700 last:border-b-0"
          >
            <div
              className={`flex items-center gap-3 p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 ${
                row.isValid ? '' : 'bg-red-50 dark:bg-red-900/10'
              }`}
              onClick={() => toggleRow(row.rowIndex)}
            >
              {expandedRows.has(row.rowIndex) ? (
                <ChevronDown className="w-5 h-5 text-gray-500" />
              ) : (
                <ChevronRight className="w-5 h-5 text-gray-500" />
              )}

              {row.isValid ? (
                <CheckCircle className="w-5 h-5 text-green-600" />
              ) : (
                <XCircle className="w-5 h-5 text-red-600" />
              )}

              <div className="flex-1">
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  {row.data.name || '(법인명 없음)'}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  행 {row.rowIndex} • {row.data.envKey || '(환경 키 없음)'}
                </p>
              </div>

              {row.errors.length > 0 && (
                <span className="px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-xs rounded">
                  오류 {row.errors.length}개
                </span>
              )}
              {row.warnings.length > 0 && (
                <span className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 text-xs rounded">
                  경고 {row.warnings.length}개
                </span>
              )}
            </div>

            {expandedRows.has(row.rowIndex) && (
              <div className="p-4 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700">
                {/* 데이터 상세 */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {Object.entries(row.data).map(([key, value]) => (
                    <div key={key}>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{key}</p>
                      <p className="text-sm text-gray-900 dark:text-gray-100">
                        {Array.isArray(value) ? value.join(', ') : value || '(없음)'}
                      </p>
                    </div>
                  ))}
                </div>

                {/* 오류 메시지 */}
                {row.errors.length > 0 && (
                  <div className="space-y-2 mb-3">
                    {row.errors.map((error, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-red-700 dark:text-red-300">
                        <XCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                        <span><strong>{error.field}:</strong> {error.message}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* 경고 메시지 */}
                {row.warnings.length > 0 && (
                  <div className="space-y-2">
                    {row.warnings.map((warning, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-yellow-700 dark:text-yellow-300">
                        <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                        <span><strong>{warning.field}:</strong> {warning.message}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 경고 메시지 */}
      {!canImport && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-900 dark:text-red-100 font-semibold">가져올 수 있는 유효한 데이터가 없습니다</p>
          <p className="text-sm text-red-700 dark:text-red-300 mt-1">오류를 수정한 후 다시 업로드해주세요</p>
        </div>
      )}

      {result.invalidRows > 0 && canImport && (
        <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
          <p className="text-yellow-900 dark:text-yellow-100 font-semibold">일부 데이터에 오류가 있습니다</p>
          <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
            유효한 {result.validRows}개 행만 가져오기가 진행됩니다. 오류가 있는 행은 제외됩니다.
          </p>
        </div>
      )}

      {/* 액션 버튼 */}
      <div className="flex gap-3">
        <button
          onClick={onCancel}
          className="flex-1 px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
        >
          취소
        </button>
        <button
          onClick={onConfirm}
          disabled={!canImport}
          className={`flex-1 px-6 py-3 rounded-lg font-medium transition-colors ${
            canImport
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
          }`}
        >
          {result.validRows}개 법인 가져오기
        </button>
      </div>
    </div>
  )
}
