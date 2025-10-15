import { getServerSession } from 'next-auth/next'
import { redirect } from 'next/navigation'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'

/**
 * 서버 컴포넌트에서 현재 세션 가져오기
 */
export async function getSession() {
  return await getServerSession(authOptions)
}

/**
 * 서버 컴포넌트에서 인증 확인
 */
export async function isAuthenticated() {
  const session = await getSession()
  return !!session
}

/**
 * 서버 컴포넌트에서 현재 사용자 정보 가져오기
 */
export async function getCurrentUser() {
  const session = await getSession()
  return session?.user || null
}

/**
 * 사용자가 관리자인지 확인
 * (이메일 도메인 또는 특정 이메일 목록으로 관리자 판단)
 */
export async function isAdmin() {
  const session = await getSession()
  if (!session?.user?.email) return false

  // 관리자 이메일 목록 (환경 변수에서 가져올 수 있음)
  const adminEmails = process.env.ADMIN_EMAILS?.split(',') || []

  return adminEmails.includes(session.user.email)
}

/**
 * 특정 역할을 가진 사용자인지 확인
 */
export async function hasRole(role: string) {
  const session = await getSession()
  // 추후 데이터베이스에서 사용자 역할을 확인하는 로직으로 확장 가능
  return false
}

/**
 * 서버 컴포넌트에서 인증 필수 체크 (인증되지 않으면 리다이렉트)
 */
export async function requireAuth() {
  const session = await getSession()
  if (!session) {
    redirect('/login')
  }
  return session
}

/**
 * 서버 컴포넌트에서 관리자 권한 필수 체크
 */
export async function requireAdmin() {
  const session = await requireAuth()
  const adminStatus = await isAdmin()

  if (!adminStatus) {
    redirect('/')
  }

  return session
}

/**
 * 타입 정의
 */
export interface User {
  id?: string
  name?: string | null
  email?: string | null
  image?: string | null
}

export interface Session {
  user?: User
  expires: string
}
