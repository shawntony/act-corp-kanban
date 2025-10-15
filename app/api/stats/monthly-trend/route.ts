import { NextResponse } from 'next/server'

/**
 * GET /api/stats/monthly-trend
 * 월별 법인 생성 추세 데이터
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
    const createdAtIndex = headers.indexOf('createdAt')
    const statusIndex = headers.indexOf('status')

    // 최근 6개월 데이터 생성
    const monthlyData: { [key: string]: { active: number; inactive: number; archived: number; total: number } } = {}
    const now = new Date()

    // 최근 6개월 초기화
    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
      monthlyData[monthKey] = { active: 0, inactive: 0, archived: 0, total: 0 }
    }

    // 각 법인을 생성 월별로 분류
    rows.forEach((row: any[]) => {
      const createdAt = new Date(row[createdAtIndex])
      const monthKey = `${createdAt.getFullYear()}-${String(createdAt.getMonth() + 1).padStart(2, '0')}`
      const status = row[statusIndex]

      if (monthlyData[monthKey]) {
        monthlyData[monthKey].total++
        if (status === 'active') monthlyData[monthKey].active++
        else if (status === 'inactive') monthlyData[monthKey].inactive++
        else if (status === 'archived') monthlyData[monthKey].archived++
      }
    })

    // 차트용 데이터 포맷
    const trendData = Object.entries(monthlyData).map(([month, counts]) => {
      const [year, monthNum] = month.split('-')
      const monthNames = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월']
      const monthName = monthNames[parseInt(monthNum) - 1]

      return {
        month: monthName,
        fullDate: month,
        active: counts.active,
        inactive: counts.inactive,
        archived: counts.archived,
        total: counts.total
      }
    })

    return NextResponse.json({
      trend: trendData,
      lastUpdated: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error fetching monthly trend:', error)
    return NextResponse.json(
      { error: 'Failed to fetch monthly trend' },
      { status: 500 }
    )
  }
}
