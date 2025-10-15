/**
 * Import/Export 유틸리티 함수 (Google Sheets 기반)
 */

import * as XLSX from 'xlsx'
import Papa from 'papaparse'
import {
  ImportRow,
  ImportResult,
  ImportFileType,
  ExportOptions,
  IMPORT_TEMPLATE_FIELDS,
  ValidationError,
  ValidationWarning
} from './types/import-export'
import { CorporationCard } from './types'

/**
 * Excel/CSV 템플릿 다운로드
 */
export function downloadTemplate(format: 'excel' | 'csv') {
  const headers = IMPORT_TEMPLATE_FIELDS.map(field => field.label)
  const examples = IMPORT_TEMPLATE_FIELDS.map(field => field.example || '')

  const data = [headers, examples]

  if (format === 'excel') {
    const ws = XLSX.utils.aoa_to_sheet(data)

    // 컬럼 너비 설정
    const wscols = IMPORT_TEMPLATE_FIELDS.map(field => ({ wch: 20 }))
    ws['!cols'] = wscols

    // 헤더 스타일 (굵게)
    const range = XLSX.utils.decode_range(ws['!ref'] || 'A1')
    for (let C = range.s.c; C <= range.e.c; ++C) {
      const address = XLSX.utils.encode_col(C) + "1"
      if (!ws[address]) continue
      ws[address].s = {
        font: { bold: true },
        fill: { fgColor: { rgb: "CCCCCC" } }
      }
    }

    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '법인목록')

    // 설명 시트 추가
    const instructionData = [
      ['필드명', '필수여부', '형식', '설명', '예시'],
      ...IMPORT_TEMPLATE_FIELDS.map(field => [
        field.label,
        field.required ? '필수' : '선택',
        field.type,
        field.description || '',
        field.example || ''
      ])
    ]
    const instructionWs = XLSX.utils.aoa_to_sheet(instructionData)
    XLSX.utils.book_append_sheet(wb, instructionWs, '작성가이드')

    XLSX.writeFile(wb, `법인_일괄등록_템플릿_${new Date().toISOString().split('T')[0]}.xlsx`)
  } else {
    const csv = Papa.unparse(data)
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `법인_일괄등록_템플릿_${new Date().toISOString().split('T')[0]}.csv`
    link.click()
    URL.revokeObjectURL(link.href)
  }
}

/**
 * 파일 파싱 (Excel 또는 CSV)
 */
export async function parseImportFile(
  file: File,
  fileType: ImportFileType
): Promise<ImportResult> {
  const startTime = Date.now()

  try {
    let parsedData: any[][] = []

    if (fileType === 'excel') {
      const buffer = await file.arrayBuffer()
      const workbook = XLSX.read(buffer, { type: 'array' })
      const sheetName = workbook.SheetNames[0]
      const worksheet = workbook.Sheets[sheetName]
      parsedData = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as any[][]
    } else {
      const text = await file.text()
      const result = Papa.parse(text, {
        skipEmptyLines: true,
        encoding: 'UTF-8'
      })
      parsedData = result.data as any[][]
    }

    // 헤더 검증
    const headers = parsedData[0]
    const expectedHeaders = IMPORT_TEMPLATE_FIELDS.map(f => f.label)

    // 데이터 행 파싱 (헤더 제외)
    const dataRows = parsedData.slice(1)
    const rows: ImportRow[] = dataRows.map((row, index) => {
      const rowData: Partial<CorporationCard> = {}
      const errors: ValidationError[] = []
      const warnings: ValidationWarning[] = []

      IMPORT_TEMPLATE_FIELDS.forEach((field, colIndex) => {
        const value = row[colIndex]
        const key = field.key as keyof CorporationCard

        // 값 파싱
        if (field.type === 'array' && typeof value === 'string') {
          rowData[key] = value.split(',').map(v => v.trim()).filter(v => v) as any
        } else if (value !== undefined && value !== null && value !== '') {
          rowData[key] = value as any
        }
      })

      // 검증
      const validation = validateImportRow(rowData, index + 2)
      errors.push(...validation.errors)
      warnings.push(...validation.warnings)

      return {
        rowIndex: index + 2,
        data: rowData,
        errors,
        warnings,
        isValid: errors.length === 0
      }
    })

    const validRows = rows.filter(r => r.isValid).length
    const invalidRows = rows.length - validRows
    const totalWarnings = rows.reduce((sum, r) => sum + r.warnings.length, 0)

    return {
      totalRows: rows.length,
      validRows,
      invalidRows,
      warnings: totalWarnings,
      rows,
      summary: {
        fileName: file.name,
        fileType,
        fileSize: file.size,
        uploadedAt: new Date().toISOString(),
        processedAt: new Date().toISOString(),
        duration: Date.now() - startTime
      }
    }
  } catch (error) {
    throw new Error(`파일 파싱 실패: ${(error as Error).message}`)
  }
}

/**
 * 단일 행 검증
 */
export function validateImportRow(
  data: Partial<CorporationCard>,
  rowIndex: number
): { errors: ValidationError[], warnings: ValidationWarning[] } {
  const errors: ValidationError[] = []
  const warnings: ValidationWarning[] = []

  IMPORT_TEMPLATE_FIELDS.forEach(field => {
    const value = data[field.key as keyof CorporationCard]

    // 필수 필드 검증
    if (field.required && (!value || value === '')) {
      errors.push({
        field: field.label,
        message: `${field.label}은(는) 필수 입력 항목입니다`,
        severity: 'error'
      })
      return
    }

    if (!value) return

    // 타입별 검증
    if (field.type === 'string' && typeof value === 'string') {
      // 길이 검증
      if (field.validation?.min && value.length < field.validation.min) {
        errors.push({
          field: field.label,
          message: `${field.label}은(는) 최소 ${field.validation.min}자 이상이어야 합니다`,
          severity: 'error'
        })
      }
      if (field.validation?.max && value.length > field.validation.max) {
        errors.push({
          field: field.label,
          message: `${field.label}은(는) 최대 ${field.validation.max}자 이하여야 합니다`,
          severity: 'error'
        })
      }

      // 패턴 검증
      if (field.validation?.pattern) {
        const regex = new RegExp(field.validation.pattern)
        if (!regex.test(value)) {
          errors.push({
            field: field.label,
            message: `${field.label} 형식이 올바르지 않습니다`,
            severity: 'error'
          })
        }
      }

      // 옵션 검증
      if (field.validation?.options && !field.validation.options.includes(value)) {
        errors.push({
          field: field.label,
          message: `${field.label}은(는) ${field.validation.options.join(', ')} 중 하나여야 합니다`,
          severity: 'error'
        })
      }
    }

    // 이메일 배열 검증
    if (field.key === 'allowedEmails' && Array.isArray(value)) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      value.forEach((email: string) => {
        if (!emailRegex.test(email)) {
          warnings.push({
            field: field.label,
            message: `이메일 형식이 올바르지 않습니다: ${email}`,
            severity: 'warning'
          })
        }
      })
    }
  })

  return { errors, warnings }
}

/**
 * 법인 데이터를 Excel로 내보내기
 */
export function exportToExcel(
  corporations: CorporationCard[],
  options: ExportOptions
) {
  const headers = options.includeAllFields
    ? ['id', 'name', 'envKey', 'folderId', 'folderUrl', 'spreadsheetId', 'spreadsheetUrl',
       'scriptId', 'scriptUrl', 'description', 'createdAt', 'updatedAt', 'status', 'boardId', 'tags', 'allowedEmails']
    : (options.selectedFields || IMPORT_TEMPLATE_FIELDS.map(f => f.key))

  const headerLabels = headers.map(key => {
    const field = IMPORT_TEMPLATE_FIELDS.find(f => f.key === key)
    return field ? field.label : key
  })

  const data = [
    options.includeHeaders ? headerLabels : [],
    ...corporations.map(corp =>
      headers.map(key => {
        const value = corp[key as keyof CorporationCard]
        if (Array.isArray(value)) {
          return value.join(', ')
        }
        return value || ''
      })
    )
  ].filter(row => row.length > 0)

  const ws = XLSX.utils.aoa_to_sheet(data)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, '법인목록')

  const fileName = options.fileName || `법인목록_${new Date().toISOString().split('T')[0]}.xlsx`
  XLSX.writeFile(wb, fileName)
}

/**
 * 법인 데이터를 CSV로 내보내기
 */
export function exportToCSV(
  corporations: CorporationCard[],
  options: ExportOptions
) {
  const headers = options.includeAllFields
    ? ['id', 'name', 'envKey', 'folderId', 'folderUrl', 'spreadsheetId', 'spreadsheetUrl',
       'scriptId', 'scriptUrl', 'description', 'createdAt', 'updatedAt', 'status', 'boardId', 'tags', 'allowedEmails']
    : (options.selectedFields || IMPORT_TEMPLATE_FIELDS.map(f => f.key))

  const headerLabels = headers.map(key => {
    const field = IMPORT_TEMPLATE_FIELDS.find(f => f.key === key)
    return field ? field.label : key
  })

  const data = corporations.map(corp =>
    headers.reduce((obj, key) => {
      const value = corp[key as keyof CorporationCard]
      obj[key] = Array.isArray(value) ? value.join(', ') : (value || '')
      return obj
    }, {} as Record<string, any>)
  )

  const csv = Papa.unparse({
    fields: options.includeHeaders ? headerLabels : headers,
    data: data
  })

  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = options.fileName || `법인목록_${new Date().toISOString().split('T')[0]}.csv`
  link.click()
  URL.revokeObjectURL(link.href)
}
