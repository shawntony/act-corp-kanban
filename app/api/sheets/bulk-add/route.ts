import { NextRequest, NextResponse } from 'next/server'
import { google } from 'googleapis'
import { CorporationCard } from '@/lib/types'
import { corporationToSheetRow, SHEET_HEADERS } from '@/lib/sheets'

const SPREADSHEET_ID = process.env.GOOGLE_SPREADSHEET_ID!
const SHEET_NAME = '법인목록'

/**
 * POST /api/sheets/bulk-add
 * Google Sheets에 여러 법인 데이터 일괄 추가
 */
export async function POST(request: NextRequest) {
  try {
    const { corporations } = await request.json() as { corporations: Partial<CorporationCard>[] }

    if (!corporations || !Array.isArray(corporations) || corporations.length === 0) {
      return NextResponse.json({ error: 'No corporations provided' }, { status: 400 })
    }

    // Google Sheets API 인증
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    })

    const sheets = google.sheets({ version: 'v4', auth })

    // 각 corporation에 ID, timestamp 추가
    const now = new Date().toISOString()
    const completeCorporations: CorporationCard[] = corporations.map((corp, index) => ({
      id: `corp-${Date.now()}-${index}`,
      name: corp.name || '',
      envKey: corp.envKey || '',
      folderId: corp.folderId || '',
      folderUrl: corp.folderUrl || '',
      spreadsheetId: corp.spreadsheetId || '',
      spreadsheetUrl: corp.spreadsheetUrl || '',
      scriptId: corp.scriptId || '',
      scriptUrl: corp.scriptUrl || '',
      description: corp.description || '',
      createdAt: now,
      updatedAt: now,
      status: corp.status || 'active',
      boardId: corp.boardId || 'active',
      tags: corp.tags || [],
      allowedEmails: corp.allowedEmails || [],
    }))

    // Sheet 행으로 변환
    const rows = completeCorporations.map(corporationToSheetRow)

    // Google Sheets에 일괄 추가
    await sheets.spreadsheets.values.append({
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!A:P`,
      valueInputOption: 'RAW',
      requestBody: {
        values: rows,
      },
    })

    return NextResponse.json({
      success: true,
      count: completeCorporations.length,
      corporations: completeCorporations,
    })
  } catch (error) {
    console.error('Bulk add error:', error)
    return NextResponse.json(
      { error: 'Failed to bulk add corporations', details: (error as Error).message },
      { status: 500 }
    )
  }
}
