'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useRequireAuth } from '@/lib/hooks/useAuth'

interface ProtectedRouteProps {
  children: React.ReactNode
  redirectTo?: string
  loadingComponent?: React.ReactNode
}

/**
 * 보호된 라우트 컴포넌트
 * 인증되지 않은 사용자를 로그인 페이지로 리다이렉트
 */
export default function ProtectedRoute({
  children,
  redirectTo = '/login',
  loadingComponent,
}: ProtectedRouteProps) {
  const router = useRouter()
  const { isAuthenticated, isLoading, shouldRedirect } = useRequireAuth()

  useEffect(() => {
    if (shouldRedirect) {
      const currentPath = window.location.pathname
      const redirectUrl = `${redirectTo}?from=${encodeURIComponent(currentPath)}`
      router.push(redirectUrl)
    }
  }, [shouldRedirect, redirectTo, router])

  // 로딩 중
  if (isLoading) {
    return (
      loadingComponent || (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">로딩 중...</p>
          </div>
        </div>
      )
    )
  }

  // 리다이렉트 중
  if (shouldRedirect) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">로그인 페이지로 이동 중...</p>
        </div>
      </div>
    )
  }

  // 인증된 경우 자식 컴포넌트 렌더링
  if (isAuthenticated) {
    return <>{children}</>
  }

  // 기본 로딩 상태
  return null
}
