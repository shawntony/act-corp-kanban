/**
 * Import/Export 타입 정의 (Google Sheets 기반)
 */

import { CorporationCard } from '../types'

/**
 * 가져오기 파일 타입
 */
export type ImportFileType = 'excel' | 'csv'

/**
 * 가져오기 행 데이터
 */
export interface ImportRow {
  rowIndex: number // 원본 파일의 행 번호 (헤더 제외, 2부터 시작)
  data: Partial<CorporationCard>
  errors: ValidationError[]
  warnings: ValidationWarning[]
  isValid: boolean
}

/**
 * 검증 에러
 */
export interface ValidationError {
  field: string
  message: string
  severity: 'error'
}

/**
 * 검증 경고
 */
export interface ValidationWarning {
  field: string
  message: string
  severity: 'warning'
}

/**
 * 가져오기 결과
 */
export interface ImportResult {
  totalRows: number
  validRows: number
  invalidRows: number
  warnings: number
  rows: ImportRow[]
  summary: ImportSummary
}

/**
 * 가져오기 요약
 */
export interface ImportSummary {
  fileName: string
  fileType: ImportFileType
  fileSize: number
  uploadedAt: string
  processedAt: string
  duration: number // 처리 시간 (ms)
}

/**
 * 내보내기 옵션
 */
export interface ExportOptions {
  format: 'excel' | 'csv'
  includeHeaders: boolean
  includeAllFields: boolean
  selectedFields?: string[]
  fileName?: string
}

/**
 * Excel/CSV 템플릿 필드 정의
 */
export interface TemplateField {
  key: keyof CorporationCard | string
  label: string
  required: boolean
  type: 'string' | 'number' | 'date' | 'boolean' | 'array'
  example?: any
  description?: string
  validation?: {
    pattern?: string
    min?: number
    max?: number
    options?: string[]
  }
}

/**
 * 가져오기 템플릿 필드 (사용자가 입력 가능한 필드만)
 */
export const IMPORT_TEMPLATE_FIELDS: TemplateField[] = [
  {
    key: 'name',
    label: '법인명',
    required: true,
    type: 'string',
    example: '주식회사 예시법인',
    description: '법인의 정식 명칭',
    validation: {
      min: 2,
      max: 100
    }
  },
  {
    key: 'envKey',
    label: '환경 키',
    required: true,
    type: 'string',
    example: 'example_corp',
    description: '영문 소문자, 숫자, 언더스코어만 사용',
    validation: {
      pattern: '^[a-z0-9_]+$',
      min: 2,
      max: 50
    }
  },
  {
    key: 'description',
    label: '설명',
    required: false,
    type: 'string',
    example: '법인 설명 또는 메모',
    description: '법인에 대한 간단한 설명'
  },
  {
    key: 'status',
    label: '상태',
    required: false,
    type: 'string',
    example: 'active',
    description: 'active, inactive, archived 중 하나',
    validation: {
      options: ['active', 'inactive', 'archived']
    }
  },
  {
    key: 'boardId',
    label: '보드',
    required: false,
    type: 'string',
    example: 'active',
    description: '칸반 보드 ID (active, inactive, archived, 또는 사용자 정의 보드 ID)',
    validation: {
      min: 1,
      max: 50
    }
  },
  {
    key: 'tags',
    label: '태그',
    required: false,
    type: 'array',
    example: '태그1, 태그2, 태그3',
    description: '쉼표로 구분된 태그 목록'
  },
  {
    key: 'allowedEmails',
    label: '허용된 이메일',
    required: false,
    type: 'array',
    example: 'user1@example.com, user2@example.com',
    description: '쉼표로 구분된 이메일 목록 (Google 계정 권한 부여)'
  }
]
