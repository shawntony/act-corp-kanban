/**
 * 파일 업로드 및 검증 컴포넌트
 */

'use client'

import { useState, useRef } from 'react'
import { Upload, FileSpreadsheet, AlertCircle, Loader2 } from 'lucide-react'
import { parseImportFile } from '@/lib/importExportUtils'
import { ImportResult, ImportFileType } from '@/lib/types/import-export'

interface FileUploadProps {
  onUploadComplete: (result: ImportResult) => void
}

export default function FileUpload({ onUploadComplete }: FileUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFile = async (file: File) => {
    setError(null)
    setUploading(true)

    try {
      // 파일 타입 확인
      const fileType: ImportFileType = file.name.endsWith('.csv') ? 'csv' : 'excel'

      if (!file.name.match(/\.(xlsx?|csv)$/i)) {
        throw new Error('Excel(.xlsx, .xls) 또는 CSV 파일만 업로드 가능합니다')
      }

      // 파일 크기 확인 (10MB 제한)
      if (file.size > 10 * 1024 * 1024) {
        throw new Error('파일 크기는 10MB를 초과할 수 없습니다')
      }

      // 파일 파싱 및 검증
      const result = await parseImportFile(file, fileType)

      if (result.totalRows === 0) {
        throw new Error('파일에 데이터가 없습니다')
      }

      onUploadComplete(result)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setUploading(false)
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFile(file)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const file = e.dataTransfer.files?.[0]
    if (file) {
      handleFile(file)
    }
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700">
      <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-100">
        📤 파일 업로드
      </h2>

      <div
        className={`
          relative border-2 border-dashed rounded-lg p-8 text-center transition-all
          ${dragActive
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
            : 'border-gray-300 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500'
          }
          ${uploading ? 'opacity-50 pointer-events-none' : ''}
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".xlsx,.xls,.csv"
          onChange={handleFileInput}
          className="hidden"
        />

        {uploading ? (
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
            <p className="text-gray-600 dark:text-gray-400">파일을 처리하는 중...</p>
          </div>
        ) : (
          <>
            <FileSpreadsheet className="w-16 h-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
            <p className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
              파일을 드래그하거나 클릭하여 업로드
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Excel(.xlsx, .xls) 또는 CSV 파일 (최대 10MB)
            </p>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              <Upload className="w-5 h-5" />
              파일 선택
            </button>
          </>
        )}
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-red-900 dark:text-red-100">업로드 실패</p>
            <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
          </div>
        </div>
      )}

      <div className="mt-6 bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
          💡 업로드 전 확인사항
        </h3>
        <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>• 템플릿 형식에 맞게 작성되었는지 확인하세요</li>
          <li>• 필수 입력 항목(법인명, 환경 키)이 모두 입력되었는지 확인하세요</li>
          <li>• 환경 키는 영문 소문자, 숫자, 언더스코어만 사용 가능합니다</li>
          <li>• 태그와 이메일은 쉼표(,)로 구분하여 입력하세요</li>
        </ul>
      </div>
    </div>
  )
}
