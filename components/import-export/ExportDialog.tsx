/**
 * 내보내기 다이얼로그 컴포넌트
 */

'use client'

import { useState } from 'react'
import { X, Download, FileSpreadsheet, FileText } from 'lucide-react'
import { exportToExcel, exportToCSV } from '@/lib/importExportUtils'
import { ExportOptions } from '@/lib/types/import-export'
import { CorporationCard } from '@/lib/types'

interface ExportDialogProps {
  corporations: CorporationCard[]
  onClose: () => void
}

export default function ExportDialog({ corporations, onClose }: ExportDialogProps) {
  const [format, setFormat] = useState<'excel' | 'csv'>('excel')
  const [includeHeaders, setIncludeHeaders] = useState(true)
  const [includeAllFields, setIncludeAllFields] = useState(false)
  const [exporting, setExporting] = useState(false)

  const handleExport = async () => {
    setExporting(true)

    try {
      const options: ExportOptions = {
        format,
        includeHeaders,
        includeAllFields,
        fileName: `법인목록_${new Date().toISOString().split('T')[0]}.${format === 'excel' ? 'xlsx' : 'csv'}`
      }

      if (format === 'excel') {
        exportToExcel(corporations, options)
      } else {
        exportToCSV(corporations, options)
      }

      // 성공 후 잠시 대기 후 닫기
      setTimeout(() => {
        onClose()
      }, 500)
    } catch (error) {
      console.error('내보내기 실패:', error)
      alert('내보내기에 실패했습니다')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full">
        {/* 헤더 */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            데이터 내보내기
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* 내용 */}
        <div className="p-6 space-y-6">
          {/* 파일 형식 선택 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              파일 형식
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setFormat('excel')}
                className={`flex items-center justify-center gap-2 p-4 rounded-lg border-2 transition-all ${
                  format === 'excel'
                    ? 'border-green-600 bg-green-50 dark:bg-green-900/20'
                    : 'border-gray-300 dark:border-gray-600 hover:border-green-400'
                }`}
              >
                <FileSpreadsheet className={`w-5 h-5 ${format === 'excel' ? 'text-green-600' : 'text-gray-600 dark:text-gray-400'}`} />
                <span className={`font-medium ${format === 'excel' ? 'text-green-900 dark:text-green-100' : 'text-gray-900 dark:text-gray-100'}`}>
                  Excel
                </span>
              </button>
              <button
                onClick={() => setFormat('csv')}
                className={`flex items-center justify-center gap-2 p-4 rounded-lg border-2 transition-all ${
                  format === 'csv'
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-300 dark:border-gray-600 hover:border-blue-400'
                }`}
              >
                <FileText className={`w-5 h-5 ${format === 'csv' ? 'text-blue-600' : 'text-gray-600 dark:text-gray-400'}`} />
                <span className={`font-medium ${format === 'csv' ? 'text-blue-900 dark:text-blue-100' : 'text-gray-900 dark:text-gray-100'}`}>
                  CSV
                </span>
              </button>
            </div>
          </div>

          {/* 옵션 */}
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includeHeaders}
                onChange={(e) => setIncludeHeaders(e.target.checked)}
                className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-gray-900 dark:text-gray-100">헤더 포함</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includeAllFields}
                onChange={(e) => setIncludeAllFields(e.target.checked)}
                className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <div>
                <span className="text-gray-900 dark:text-gray-100">모든 필드 포함</span>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  체크 해제 시 사용자 입력 가능 필드만 내보내기
                </p>
              </div>
            </label>
          </div>

          {/* 통계 */}
          <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong className="text-gray-900 dark:text-gray-100">{corporations.length}개</strong> 법인이 내보내기 됩니다
            </p>
          </div>
        </div>

        {/* 액션 */}
        <div className="flex gap-3 p-6 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={onClose}
            disabled={exporting}
            className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
          >
            취소
          </button>
          <button
            onClick={handleExport}
            disabled={exporting}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50"
          >
            {exporting ? (
              <>처리 중...</>
            ) : (
              <>
                <Download className="w-4 h-4" />
                내보내기
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
