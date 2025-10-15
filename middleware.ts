import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    const isAuth = !!token
    const isAuthPage = req.nextUrl.pathname.startsWith('/login')

    // 로그인 페이지는 인증 없이 접근 가능
    if (isAuthPage) {
      if (isAuth) {
        return NextResponse.redirect(new URL('/', req.url))
      }
      return NextResponse.next()
    }

    // 데모 모드 확인
    const isDemoMode = req.nextUrl.searchParams.get('demo') === 'true'
    if (isDemoMode) {
      return NextResponse.next()
    }

    // 인증되지 않은 사용자는 로그인 페이지로 리다이렉트
    if (!isAuth) {
      let from = req.nextUrl.pathname
      if (req.nextUrl.search) {
        from += req.nextUrl.search
      }

      return NextResponse.redirect(
        new URL(`/login?from=${encodeURIComponent(from)}`, req.url)
      )
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token }) => {
        // 토큰이 있거나 데모 모드인 경우 authorized
        return true
      },
    },
  }
)

// 미들웨어가 실행될 경로 지정
export const config = {
  matcher: [
    /*
     * 다음 경로를 제외한 모든 경로에 미들웨어 적용:
     * - api/auth (NextAuth API 경로)
     * - _next/static (정적 파일)
     * - _next/image (이미지 최적화)
     * - favicon.ico (파비콘)
     * - manifest.json (PWA manifest)
     * - public 폴더의 파일들
     */
    '/((?!api/auth|_next/static|_next/image|favicon.ico|manifest.json|icon-.*\\.png|apple-touch-icon\\.png).*)',
  ],
}
