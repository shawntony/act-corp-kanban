'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, Building2, AlertCircle, Archive, Download, FileImage, FileText } from 'lucide-react'
import StatsCard from '@/components/dashboard/StatsCard'
import TrendChart from '@/components/dashboard/TrendChart'
import StatusPieChart from '@/components/dashboard/StatusPieChart'
import ActivityFeed from '@/components/dashboard/ActivityFeed'
import { exportToImage, exportToPDF } from '@/lib/exportUtils'

interface StatsOverview {
  total: number
  active: number
  inactive: number
  archived: number
  thisMonthCreated: number
  growthRate: string
  statusDistribution: Array<{ name: string; value: number; color: string }>
}

interface TrendData {
  trend: Array<{
    month: string
    active: number
    inactive: number
    archived: number
    total: number
  }>
}

interface RecentActivity {
  activities: Array<{
    id: string
    name: string
    status: 'active' | 'inactive' | 'archived'
    action: 'created' | 'updated'
    actionText: string
    timestamp: string
    timeAgo: string
  }>
}

export default function DashboardPage() {
  const [overview, setOverview] = useState<StatsOverview | null>(null)
  const [trendData, setTrendData] = useState<TrendData | null>(null)
  const [activities, setActivities] = useState<RecentActivity | null>(null)
  const [loading, setLoading] = useState(true)
  const [showExportMenu, setShowExportMenu] = useState(false)
  const [exporting, setExporting] = useState(false)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    setLoading(true)
    try {
      const [overviewRes, trendRes, activityRes] = await Promise.all([
        fetch('/api/stats/overview'),
        fetch('/api/stats/monthly-trend'),
        fetch('/api/stats/recent-activity')
      ])

      if (overviewRes.ok) {
        const data = await overviewRes.json()
        setOverview(data)
      }

      if (trendRes.ok) {
        const data = await trendRes.json()
        setTrendData(data)
      }

      if (activityRes.ok) {
        const data = await activityRes.json()
        setActivities(data)
      }
    } catch (error) {
      console.error('Failed to load dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleExportImage = async () => {
    setExporting(true)
    setShowExportMenu(false)
    try {
      await exportToImage('dashboard-content')
      alert('이미지로 내보내기가 완료되었습니다!')
    } catch (error) {
      alert('이미지 내보내기에 실패했습니다.')
    } finally {
      setExporting(false)
    }
  }

  const handleExportPDF = async () => {
    setExporting(true)
    setShowExportMenu(false)
    try {
      await exportToPDF('dashboard-content')
      alert('PDF로 내보내기가 완료되었습니다!')
    } catch (error) {
      alert('PDF 내보내기에 실패했습니다.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            대시보드
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            법인 통계 및 활동 내역을 한눈에 확인하세요
          </p>
        </div>

        {/* 내보내기 버튼 및 메뉴 */}
        <div className="relative">
          <button
            onClick={() => setShowExportMenu(!showExportMenu)}
            disabled={exporting}
            className={`
              flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700
              text-white rounded-lg transition-colors
              ${exporting ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            <Download className="w-4 h-4" />
            <span>{exporting ? '내보내는 중...' : '내보내기'}</span>
          </button>

          {/* 드롭다운 메뉴 */}
          {showExportMenu && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowExportMenu(false)}
              ></div>
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-20">
                <button
                  onClick={handleExportPDF}
                  className="w-full flex items-center space-x-2 px-4 py-3 text-left text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors rounded-t-lg"
                >
                  <FileText className="w-4 h-4" />
                  <span>PDF로 내보내기</span>
                </button>
                <button
                  onClick={handleExportImage}
                  className="w-full flex items-center space-x-2 px-4 py-3 text-left text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors rounded-b-lg"
                >
                  <FileImage className="w-4 h-4" />
                  <span>이미지로 내보내기</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* 내보내기할 콘텐츠 영역 */}
      <div id="dashboard-content" className="space-y-6">
        {/* 통계 카드 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="전체 법인"
          value={overview?.total || 0}
          change={overview?.growthRate}
          changeType="positive"
          icon={Building2}
          iconColor="text-blue-600"
          iconBgColor="bg-blue-100"
          loading={loading}
        />
        <StatsCard
          title="활성 법인"
          value={overview?.active || 0}
          icon={TrendingUp}
          iconColor="text-green-600"
          iconBgColor="bg-green-100"
          loading={loading}
        />
        <StatsCard
          title="비활성 법인"
          value={overview?.inactive || 0}
          icon={AlertCircle}
          iconColor="text-amber-600"
          iconBgColor="bg-amber-100"
          loading={loading}
        />
        <StatsCard
          title="보관된 법인"
          value={overview?.archived || 0}
          icon={Archive}
          iconColor="text-gray-600"
          iconBgColor="bg-gray-100"
          loading={loading}
        />
      </div>

      {/* 차트 그리드 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 월별 추세 차트 */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            월별 생성 추세
          </h2>
          <TrendChart
            data={trendData?.trend || []}
            loading={loading}
          />
        </div>

        {/* 상태별 분포 차트 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            상태별 분포
          </h2>
          <StatusPieChart
            data={overview?.statusDistribution || []}
            loading={loading}
          />
        </div>
      </div>

        {/* 최근 활동 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              최근 활동
            </h2>
            <button
              onClick={loadDashboardData}
              className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
            >
              새로고침
            </button>
          </div>
          <ActivityFeed
            activities={activities?.activities || []}
            loading={loading}
          />
        </div>
      </div>
      {/* dashboard-content 닫는 태그 */}
    </div>
  )
}
