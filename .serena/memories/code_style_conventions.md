# 코드 스타일 및 컨벤션

## TypeScript 설정
- **Strict Mode**: 활성화 (strict: true)
- **Target**: ES2017
- **Module Resolution**: bundler
- **Path Alias**: `@/*` → 프로젝트 루트 경로

## 코딩 스타일
- **Component Style**: React 함수형 컴포넌트 사용
- **Naming Convention**: 
  - 컴포넌트: PascalCase (예: `CorporationCard.tsx`)
  - 함수/변수: camelCase (예: `getUserData`)
  - 상수: UPPER_SNAKE_CASE (API 키 등)
  - 타입/인터페이스: PascalCase (예: `CorporationCard`, `KanbanBoard`)
- **파일 확장자**: 
  - React 컴포넌트: `.tsx`
  - 유틸리티/타입: `.ts`
- **Import 순서**:
  1. React/Next.js 라이브러리
  2. 외부 라이브러리
  3. 내부 컴포넌트/유틸리티 (`@/` 경로)
  4. 타입 정의
  5. 스타일

## 컴포넌트 구조
- **Client Components**: `'use client'` 지시문 사용 (상호작용, 상태 관리)
- **Server Components**: 기본 (데이터 페칭, SSR)
- **API Routes**: `/app/api/` 하위에 RESTful 구조
- **Props 타입**: 명시적 인터페이스 정의

## 스타일링 컨벤션
- **CSS Framework**: Tailwind CSS
- **다크모드**: `dark:` 접두사 사용
- **클래스 순서**: 레이아웃 → 크기 → 색상 → 타이포그래피 → 효과
- **CSS Variables**: `globals.css`에 정의 (`:root`, `.dark`)
- **Animation**: Tailwind 유틸리티 또는 CSS transition

## 상태 관리 패턴
- **Global State**: Zustand store (`lib/store.ts`)
- **Local State**: React useState hooks
- **Server State**: API routes → fetch/SWR
- **Persistence**: localStorage (자동 저장)

## API 디자인 패턴
- **RESTful**: GET (read), POST (add), PUT (update), DELETE (delete)
- **Response Format**: JSON `{ success: boolean, data?: any, error?: string }`
- **Error Handling**: try-catch, 적절한 HTTP 상태 코드
- **환경변수**: `process.env.*` 사용

## 접근성 (Accessibility)
- **ARIA Labels**: 의미 있는 레이블 추가
- **키보드 네비게이션**: Tab, Enter, Escape 지원
- **시맨틱 HTML**: `<button>`, `<nav>`, `<main>` 등 적절한 태그 사용
