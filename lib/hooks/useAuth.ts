'use client'

import { useSession } from 'next-auth/react'
import { useMemo } from 'react'

/**
 * 클라이언트 컴포넌트에서 인증 상태를 확인하는 훅
 */
export function useAuth() {
  const { data: session, status } = useSession()

  const isAuthenticated = useMemo(() => {
    return status === 'authenticated' && !!session
  }, [status, session])

  const isLoading = status === 'loading'

  const user = useMemo(() => {
    return session?.user || null
  }, [session])

  return {
    session,
    user,
    isAuthenticated,
    isLoading,
    status,
  }
}

/**
 * 데모 모드 확인 훅
 */
export function useDemoMode() {
  const { isAuthenticated } = useAuth()

  const isDemoMode = useMemo(() => {
    if (typeof window === 'undefined') return false
    const params = new URLSearchParams(window.location.search)
    return params.get('demo') === 'true' && !isAuthenticated
  }, [isAuthenticated])

  return { isDemoMode }
}

/**
 * 관리자 권한 확인 훅
 */
export function useIsAdmin() {
  const { user, isAuthenticated } = useAuth()

  const isAdmin = useMemo(() => {
    if (!isAuthenticated || !user?.email) return false

    // 관리자 이메일 목록 확인
    // 실제로는 서버에서 확인하거나 세션에 저장된 역할을 사용
    const adminEmails = process.env.NEXT_PUBLIC_ADMIN_EMAILS?.split(',') || []
    return adminEmails.includes(user.email)
  }, [user, isAuthenticated])

  return { isAdmin }
}

/**
 * 보호된 페이지를 위한 훅
 * 인증되지 않은 경우 로그인 페이지로 리다이렉트
 */
export function useRequireAuth() {
  const { isAuthenticated, isLoading } = useAuth()

  return {
    isAuthenticated,
    isLoading,
    shouldRedirect: !isLoading && !isAuthenticated,
  }
}
