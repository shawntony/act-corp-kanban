# 프로젝트 구조

## 디렉토리 구조
```
corp-kanban/
├── app/                    # Next.js 앱 라우터
│   ├── api/               # API 라우트
│   │   ├── sheets/        # Google Sheets CRUD
│   │   │   ├── read/      # 데이터 읽기
│   │   │   ├── add/       # 데이터 추가
│   │   │   ├── update/[id]/ # 데이터 수정
│   │   │   └── delete/[id]/ # 데이터 삭제
│   │   ├── corporations/  # 법인 자동 생성
│   │   │   └── add/       # 법인 추가 (폴더/시트/스크립트 자동 생성)
│   │   ├── permissions/   # 권한 관리
│   │   │   ├── grant/     # 권한 부여
│   │   │   └── revoke/    # 권한 취소
│   │   └── progress/      # 진행 상황
│   │       └── stream/    # SSE 스트림
│   ├── progress/          # 법인 추가 진행 상황 페이지
│   ├── settings/          # 설정 페이지
│   ├── layout.tsx         # 루트 레이아웃 (ThemeProvider)
│   ├── page.tsx           # 메인 칸반보드
│   └── globals.css        # 전역 스타일 (다크모드 CSS 변수)
├── components/            # React 컴포넌트
│   ├── Sidebar.tsx            # 사이드바 네비게이션
│   ├── Navigation.tsx         # 상단 네비게이션
│   ├── ThemeProvider.tsx      # 테마 컨텍스트
│   ├── ThemeToggle.tsx        # 테마 전환 버튼
│   ├── CorporationCard.tsx    # 법인 카드
│   ├── DraggableCard.tsx      # 드래그 가능 카드
│   ├── DroppableBoard.tsx     # 드롭 영역 보드
│   ├── SearchBar.tsx          # 검색 및 필터
│   ├── AddCardModal.tsx       # 추가/수정 모달
│   └── CorporationSelectorModal.tsx # 법인 선택 모달
├── lib/                   # 유틸리티 라이브러리
│   ├── types.ts           # TypeScript 타입 정의
│   ├── sheets.ts          # Google Sheets API 클라이언트
│   ├── google-auth.ts     # Google 인증
│   ├── google-permissions.ts # Google Drive 권한 관리
│   └── store.ts           # Zustand 상태 관리
├── public/                # 정적 파일
│   ├── manifest.json      # PWA 매니페스트
│   └── icons/             # 앱 아이콘
├── scripts/               # 유틸리티 스크립트
│   └── sync-new-environments.ts # 환경 동기화
├── .env.local             # 로컬 환경변수
├── .env.nas               # NAS 환경변수
├── next.config.js         # Next.js 설정
├── tailwind.config.ts     # Tailwind 설정 (다크모드 활성화)
├── tsconfig.json          # TypeScript 설정
└── package.json           # 프로젝트 의존성
```

## 주요 파일 설명
- **app/page.tsx**: 메인 칸반보드 페이지 (드래그 앤 드롭, 검색, 필터)
- **lib/types.ts**: TypeScript 인터페이스 정의 (CorporationCard, KanbanBoard, SheetsData 등)
- **lib/store.ts**: Zustand 전역 상태 (boards, cards, filters)
- **lib/sheets.ts**: Google Sheets API CRUD 함수
- **app/api/corporations/add/route.ts**: 법인 자동 생성 API (폴더, 시트, 스크립트)
