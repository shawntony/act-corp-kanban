/**
 * 진행 상태 추적 컴포넌트
 */

'use client'

import { CheckCircle, Circle, Loader2 } from 'lucide-react'

type Step = 'upload' | 'validate' | 'preview' | 'import' | 'complete'

interface ProgressTrackerProps {
  currentStep: Step
  uploading?: boolean
  importing?: boolean
}

const steps: { key: Step; label: string }[] = [
  { key: 'upload', label: '파일 업로드' },
  { key: 'validate', label: '데이터 검증' },
  { key: 'preview', label: '미리보기' },
  { key: 'import', label: '가져오기' },
  { key: 'complete', label: '완료' }
]

export default function ProgressTracker({ currentStep, uploading, importing }: ProgressTrackerProps) {
  const currentStepIndex = steps.findIndex(s => s.key === currentStep)

  const getStepStatus = (index: number): 'completed' | 'current' | 'pending' => {
    if (index < currentStepIndex) return 'completed'
    if (index === currentStepIndex) return 'current'
    return 'pending'
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700">
      <h2 className="text-lg font-bold mb-6 text-gray-900 dark:text-gray-100">
        진행 상태
      </h2>

      <div className="space-y-4">
        {steps.map((step, index) => {
          const status = getStepStatus(index)
          const isLoading =
            (step.key === 'upload' && uploading) ||
            (step.key === 'import' && importing)

          return (
            <div key={step.key} className="flex items-center gap-4">
              {/* 아이콘 */}
              <div className="flex-shrink-0">
                {status === 'completed' ? (
                  <CheckCircle className="w-6 h-6 text-green-600" />
                ) : status === 'current' ? (
                  isLoading ? (
                    <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
                  ) : (
                    <Circle className="w-6 h-6 text-blue-600 fill-blue-600" />
                  )
                ) : (
                  <Circle className="w-6 h-6 text-gray-300 dark:text-gray-600" />
                )}
              </div>

              {/* 텍스트 */}
              <div className="flex-1">
                <p
                  className={`font-medium ${
                    status === 'completed'
                      ? 'text-green-900 dark:text-green-100'
                      : status === 'current'
                      ? 'text-blue-900 dark:text-blue-100'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  {step.label}
                </p>
                {isLoading && (
                  <p className="text-sm text-blue-600 dark:text-blue-400">
                    처리 중...
                  </p>
                )}
              </div>

              {/* 연결선 */}
              {index < steps.length - 1 && (
                <div
                  className={`absolute left-[27px] w-0.5 h-6 translate-y-8 ${
                    status === 'completed' ? 'bg-green-600' : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                  style={{ marginTop: '24px' }}
                />
              )}
            </div>
          )
        })}
      </div>

      {currentStep === 'complete' && (
        <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
          <p className="text-green-900 dark:text-green-100 font-semibold text-center">
            ✅ 가져오기가 완료되었습니다!
          </p>
        </div>
      )}
    </div>
  )
}
