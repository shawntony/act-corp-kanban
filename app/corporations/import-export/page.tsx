/**
 * 법인 일괄 가져오기/내보내기 페이지 (Google Sheets 기반)
 */

'use client'

import { useState } from 'react'
import { Download, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import TemplateDownload from '@/components/import-export/TemplateDownload'
import FileUpload from '@/components/import-export/FileUpload'
import DataPreview from '@/components/import-export/DataPreview'
import ExportDialog from '@/components/import-export/ExportDialog'
import ProgressTracker from '@/components/import-export/ProgressTracker'
import { ImportResult } from '@/lib/types/import-export'
import { CorporationCard } from '@/lib/types'
import { fetchCorporations } from '@/lib/sheets'

type Step = 'upload' | 'validate' | 'preview' | 'import' | 'complete'

export default function ImportExportPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState<Step>('upload')
  const [importResult, setImportResult] = useState<ImportResult | null>(null)
  const [importing, setImporting] = useState(false)
  const [importedCount, setImportedCount] = useState(0)
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [corporations, setCorporations] = useState<CorporationCard[]>([])

  // 파일 업로드 완료 핸들러
  const handleUploadComplete = (result: ImportResult) => {
    setImportResult(result)
    setCurrentStep('preview')
  }

  // 가져오기 확인 핸들러
  const handleConfirmImport = async () => {
    if (!importResult) return

    setImporting(true)
    setCurrentStep('import')

    try {
      // 유효한 행만 필터링
      const validRows = importResult.rows
        .filter(row => row.isValid)
        .map(row => row.data)

      // Google Sheets 일괄 추가 API 호출
      const response = await fetch('/api/sheets/bulk-add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ corporations: validRows })
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.details || '가져오기에 실패했습니다')
      }

      const data = await response.json()
      setImportedCount(data.count)
      setCurrentStep('complete')

      // 3초 후 메인 페이지로 이동
      setTimeout(() => {
        router.push('/')
        router.refresh()
      }, 3000)
    } catch (error) {
      console.error('Import error:', error)
      alert((error as Error).message || '가져오기 중 오류가 발생했습니다')
      setCurrentStep('preview')
    } finally {
      setImporting(false)
    }
  }

  // 취소 핸들러
  const handleCancel = () => {
    setImportResult(null)
    setCurrentStep('upload')
  }

  // 내보내기 버튼 클릭
  const handleExportClick = async () => {
    try {
      const corps = await fetchCorporations()
      setCorporations(corps)
      setShowExportDialog(true)
    } catch (error) {
      console.error('Failed to fetch corporations:', error)
      alert('법인 데이터를 가져오는데 실패했습니다')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* 헤더 */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            회계보드로 돌아가기
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                법인 일괄 관리
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Excel 또는 CSV 파일로 여러 법인을 한 번에 등록하거나 내보낼 수 있습니다
              </p>
            </div>
            <button
              onClick={handleExportClick}
              className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
            >
              <Download className="w-5 h-5" />
              데이터 내보내기
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 왼쪽: 진행 상태 */}
          <div className="lg:col-span-1">
            <ProgressTracker
              currentStep={currentStep}
              importing={importing}
            />
          </div>

          {/* 오른쪽: 메인 콘텐츠 */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: 템플릿 다운로드 */}
            {currentStep === 'upload' && (
              <>
                <TemplateDownload />
                <FileUpload onUploadComplete={handleUploadComplete} />
              </>
            )}

            {/* Step 2-3: 데이터 미리보기 */}
            {currentStep === 'preview' && importResult && (
              <DataPreview
                result={importResult}
                onConfirm={handleConfirmImport}
                onCancel={handleCancel}
              />
            )}

            {/* Step 4: 가져오기 진행 중 */}
            {currentStep === 'import' && (
              <div className="bg-white dark:bg-gray-800 rounded-lg p-12 shadow-md border border-gray-200 dark:border-gray-700 text-center">
                <div className="inline-block p-4 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-4">
                  <svg className="w-16 h-16 text-blue-600 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  법인 데이터를 가져오는 중...
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Google Sheets에 데이터를 저장하고 있습니다
                </p>
              </div>
            )}

            {/* Step 5: 완료 */}
            {currentStep === 'complete' && (
              <div className="bg-white dark:bg-gray-800 rounded-lg p-12 shadow-md border border-gray-200 dark:border-gray-700 text-center">
                <div className="inline-block p-4 bg-green-100 dark:bg-green-900/30 rounded-full mb-4">
                  <svg className="w-16 h-16 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  가져오기 완료!
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  <strong className="text-green-600 dark:text-green-400">{importedCount}개</strong> 법인이 성공적으로 등록되었습니다
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  잠시 후 회계보드로 이동합니다...
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 내보내기 다이얼로그 */}
      {showExportDialog && (
        <ExportDialog
          corporations={corporations}
          onClose={() => setShowExportDialog(false)}
        />
      )}
    </div>
  )
}
