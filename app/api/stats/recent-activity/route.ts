import { NextResponse } from 'next/server'

/**
 * GET /api/stats/recent-activity
 * 최근 활동 내역 (최근 업데이트/생성된 법인 10개)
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
    const idIndex = headers.indexOf('id')
    const nameIndex = headers.indexOf('name')
    const statusIndex = headers.indexOf('status')
    const createdAtIndex = headers.indexOf('createdAt')
    const updatedAtIndex = headers.indexOf('updatedAt')

    // 법인 데이터 파싱 및 정렬
    const corporations = rows.map((row: any[]) => ({
      id: row[idIndex],
      name: row[nameIndex],
      status: row[statusIndex],
      createdAt: row[createdAtIndex],
      updatedAt: row[updatedAtIndex]
    }))

    // updatedAt 기준으로 정렬 (최신순)
    const sortedByUpdate = [...corporations].sort((a, b) => {
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    })

    // 최근 10개 활동
    const recentActivities = sortedByUpdate.slice(0, 10).map((corp) => {
      const updatedDate = new Date(corp.updatedAt)
      const createdDate = new Date(corp.createdAt)
      const isNewlyCreated = updatedDate.getTime() === createdDate.getTime()

      return {
        id: corp.id,
        name: corp.name,
        status: corp.status,
        action: isNewlyCreated ? 'created' : 'updated',
        actionText: isNewlyCreated ? '생성됨' : '업데이트됨',
        timestamp: corp.updatedAt,
        timeAgo: getTimeAgo(updatedDate)
      }
    })

    return NextResponse.json({
      activities: recentActivities,
      lastUpdated: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error fetching recent activity:', error)
    return NextResponse.json(
      { error: 'Failed to fetch recent activity' },
      { status: 500 }
    )
  }
}

/**
 * 상대 시간 계산 (예: "2시간 전")
 */
function getTimeAgo(date: Date): string {
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffSecs = Math.floor(diffMs / 1000)
  const diffMins = Math.floor(diffSecs / 60)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)
  const diffMonths = Math.floor(diffDays / 30)

  if (diffMonths > 0) return `${diffMonths}개월 전`
  if (diffDays > 0) return `${diffDays}일 전`
  if (diffHours > 0) return `${diffHours}시간 전`
  if (diffMins > 0) return `${diffMins}분 전`
  if (diffSecs > 0) return `${diffSecs}초 전`
  return '방금 전'
}
