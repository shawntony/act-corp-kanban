/**
 * 템플릿 다운로드 컴포넌트
 */

'use client'

import { Download, FileSpreadsheet, FileText } from 'lucide-react'
import { downloadTemplate } from '@/lib/importExportUtils'
import { IMPORT_TEMPLATE_FIELDS } from '@/lib/types/import-export'

export default function TemplateDownload() {
  const handleDownload = (format: 'excel' | 'csv') => {
    try {
      downloadTemplate(format)
    } catch (error) {
      console.error('템플릿 다운로드 실패:', error)
      alert('템플릿 다운로드에 실패했습니다')
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700">
      <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-100">
        📥 템플릿 다운로드
      </h2>

      <p className="text-gray-600 dark:text-gray-400 mb-6">
        법인 일괄 등록을 위한 템플릿을 다운로드하세요. 템플릿에 법인 정보를 입력한 후 업로드하면 됩니다.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <button
          onClick={() => handleDownload('excel')}
          className="flex items-center justify-center gap-2 px-6 py-4 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
        >
          <FileSpreadsheet className="w-5 h-5" />
          <span className="font-medium">Excel 템플릿 다운로드</span>
          <Download className="w-4 h-4" />
        </button>

        <button
          onClick={() => handleDownload('csv')}
          className="flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          <FileText className="w-5 h-5" />
          <span className="font-medium">CSV 템플릿 다운로드</span>
          <Download className="w-4 h-4" />
        </button>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
        <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
          📋 입력 가능 필드
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
          {IMPORT_TEMPLATE_FIELDS.map(field => (
            <div key={field.key} className="flex items-start gap-2 text-blue-800 dark:text-blue-200">
              <span className={`font-medium ${field.required ? 'text-red-600 dark:text-red-400' : ''}`}>
                {field.required ? '●' : '○'}
              </span>
              <div>
                <span className="font-medium">{field.label}</span>
                {field.description && (
                  <span className="text-xs text-blue-600 dark:text-blue-300 ml-1">
                    ({field.description})
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-blue-700 dark:text-blue-300 mt-3">
          ● 필수 입력 항목 / ○ 선택 입력 항목
        </p>
      </div>
    </div>
  )
}
