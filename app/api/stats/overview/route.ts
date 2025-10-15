import { NextResponse } from 'next/server'

/**
 * GET /api/stats/overview
 * 법인 통계 개요 가져오기
 */
export async function GET() {
  try {
    // Google Sheets에서 데이터 가져오기
    const response = await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/sheets/read`)

    if (!response.ok) {
      throw new Error('Failed to fetch corporations data')
    }

    const data = await response.json()
    const { headers, rows } = data

    // 헤더에서 인덱스 찾기
    const statusIndex = headers.indexOf('status')
    const createdAtIndex = headers.indexOf('createdAt')

    // 통계 계산
    const total = rows.length
    const active = rows.filter((row: any[]) => row[statusIndex] === 'active').length
    const inactive = rows.filter((row: any[]) => row[statusIndex] === 'inactive').length
    const archived = rows.filter((row: any[]) => row[statusIndex] === 'archived').length

    // 상태별 분포 (차트용)
    const statusDistribution = [
      { name: '활성', value: active, color: '#10b981' },
      { name: '비활성', value: inactive, color: '#f59e0b' },
      { name: '보관됨', value: archived, color: '#6b7280' }
    ]

    // 이번 달 생성된 법인 수
    const now = new Date()
    const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1)
    const thisMonthCreated = rows.filter((row: any[]) => {
      const createdAt = new Date(row[createdAtIndex])
      return createdAt >= thisMonthStart
    }).length

    // 성장률 계산 (임시로 이번 달 vs 전체)
    const growthRate = total > 0 ? ((thisMonthCreated / total) * 100).toFixed(1) : '0'

    return NextResponse.json({
      total,
      active,
      inactive,
      archived,
      thisMonthCreated,
      growthRate: `+${growthRate}%`,
      statusDistribution,
      lastUpdated: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error fetching stats overview:', error)
    return NextResponse.json(
      { error: 'Failed to fetch statistics' },
      { status: 500 }
    )
  }
}
