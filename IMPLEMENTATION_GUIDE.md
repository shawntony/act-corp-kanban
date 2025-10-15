# Implementation Guide - Step-by-Step Development Plan

## 📋 Document Overview

이 문서는 act-corp-kanban 프로젝트의 다음 개발 단계를 위한 실행 가이드입니다.

**생성일**: 2025-10-13
**기반 문서**: PRD.md, TASK_CLASSIFICATION.md
**목적**: 개발자가 각 Task를 효율적으로 구현할 수 있도록 단계별 가이드 제공

---

## 🎯 Quick Start - 다음 작업 시작하기

### 1단계: 우선순위 확인

현재 **Phase 2 (Enterprise Features)** 진입 준비 완료 상태입니다.

**즉시 시작 가능한 Task (P1 - High Priority)**:
1. ⭐ **FR-104: User Authentication** (10일) - **최우선**
2. 📊 **FR-101: Statistics Dashboard** (5일)
3. 📥 **FR-102: Bulk Import/Export** (8일)
4. 🔍 **FR-105: Advanced Search** (5일)

**권장 시작 순서**: FR-104 → FR-101 → FR-105 → FR-102

---

## 🚀 Task 실행 방법

### 기본 실행 패턴

```bash
# 1. Task 시작
/sc:task execute "FR-104: User Authentication System" --strategy systematic --delegate

# 2. 진행 상황 확인
# sub-agent가 자동으로 진행 상황을 보고합니다

# 3. 완료 후 테스트
npm run test
npm run build

# 4. 다음 Task로 이동
```

---

## 📊 Priority P1 Tasks - 상세 구현 가이드

### ⭐ FR-104: User Authentication System (최우선)

**왜 먼저 해야 하나요?**
- FR-103 (Activity History), FR-201 (Notes), FR-203 (Notifications)이 이 Task에 의존합니다
- 보안 강화를 위해 초기에 구현하는 것이 좋습니다

**추천 Sub-agent**: `security-engineer`

**실행 명령어**:
```bash
/sc:task execute "FR-104: Implement Google OAuth authentication using NextAuth.js, including:
1. Install and configure NextAuth.js
2. Set up Google OAuth provider
3. Create login/logout pages
4. Implement session middleware
5. Add route protection for admin pages
6. Build user profile UI
7. Add public demo mode toggle

Requirements:
- Use NextAuth.js v4 or v5
- Google OAuth 2.0
- Session stored in database or JWT
- Protected routes: /settings, /dashboard (future)
- Public routes: /, /progress
- User info: email, name, avatar
- Logout clears session completely

Acceptance Criteria from PRD FR-104:
✓ Google OAuth login works
✓ Session persists across page reloads
✓ User profile displayed in navbar
✓ Logout functionality works
✓ Protected routes redirect to login
✓ Public demo mode available (optional)

Files to create/modify:
- app/api/auth/[...nextauth]/route.ts
- app/login/page.tsx
- app/logout/page.tsx
- middleware.ts (route protection)
- components/UserProfile.tsx
- lib/auth.ts (auth utilities)

Test plan:
- Login with Google account
- Session persistence
- Route protection
- Logout clears session
- Demo mode toggle (if implemented)" --strategy systematic --delegate
```

**예상 결과**:
- NextAuth.js 설정 완료
- Google OAuth 로그인 페이지
- 보호된 라우트
- 사용자 프로필 UI
- 완전한 인증 시스템

**다음 단계**:
- FR-103 (Activity History)를 구현하여 사용자별 활동 추적

---

### 📊 FR-101: Corporation Statistics Dashboard

**추천 Sub-agent**: `frontend-architect`

**실행 명령어**:
```bash
/sc:task execute "FR-101: Create corporation statistics dashboard with:
1. Create /app/dashboard/page.tsx
2. Design stats card components
3. Integrate chart library (Recharts recommended)
4. Create API endpoints for data aggregation
5. Implement PDF/image export

Components needed:
- StatsCard component (reusable)
- TrendChart component (line/bar charts)
- ActivityFeed component
- ExportButton component

API endpoints needed:
- GET /api/stats/overview (total, by status)
- GET /api/stats/monthly-trend
- GET /api/stats/recent-activity

Charts to include:
1. Total corporation count (big number)
2. Status breakdown (pie chart)
3. Monthly growth trend (line chart)
4. Recent activity feed (list)
5. Quick stats cards (active/inactive/archived)

Acceptance Criteria from PRD FR-101:
✓ Dashboard shows total corporation count
✓ Status breakdown displayed as chart
✓ Monthly growth trend visible
✓ Recent activity feed shows last 10 activities
✓ Quick stats cards clickable (filter to status)
✓ Export to PDF/image button works

Libraries to use:
- recharts (charts)
- jsPDF or html2canvas (export)

Estimated effort: 5 days" --strategy systematic --delegate
```

**예상 결과**:
- 완전한 대시보드 페이지
- 차트 컴포넌트
- 통계 API 엔드포인트
- PDF 내보내기 기능

---

### 🔍 FR-105: Advanced Search

**추천 Sub-agent**: `frontend-architect`

**실행 명령어**:
```bash
/sc:task execute "FR-105: Implement advanced search with multi-field filtering:
1. Enhance SearchBar component with advanced filters
2. Add description search
3. Add tag search
4. Add date range filter (created/updated)
5. Add multi-status filter
6. Implement saved search queries
7. Add search history

UI components:
- AdvancedFilterPanel (collapsible)
- DateRangePicker component
- MultiSelectFilter component
- SavedSearchList component
- SearchHistory dropdown

Features:
- Search by description content (full-text)
- Search by tag (multi-select)
- Date range: created between X and Y
- Date range: updated in last N days
- Multi-status: select multiple statuses
- Save search: name + criteria
- Search history: last 10 searches
- Quick filters: preset searches

Storage:
- Saved searches: localStorage
- Search history: localStorage (last 10)

Acceptance Criteria from PRD FR-105:
✓ Search by description works
✓ Search by tag works (multi-select)
✓ Date range filter works
✓ Multi-status filter works
✓ Save search functionality
✓ Search history dropdown
✓ Clear all filters button

Estimated effort: 5 days" --strategy systematic --delegate
```

**예상 결과**:
- 고급 검색 UI
- 다중 필터 기능
- 저장된 검색
- 검색 히스토리

---

### 📥 FR-102: Bulk Import/Export

**추천 Sub-agent**: `backend-architect`

**실행 명령어**:
```bash
/sc:task execute "FR-102: Implement bulk import/export functionality:
1. Install xlsx library (SheetJS)
2. Create export API endpoints
3. Create import API with validation
4. Implement duplicate detection
5. Build bulk update mechanism
6. Add import/export UI

Export features:
- Export all corporations to Excel
- Export filtered corporations to CSV
- Export includes all fields (including resource IDs/URLs)
- Filename: corporations_YYYY-MM-DD.xlsx
- Sheets: one per status (Active, Inactive, Archived)

Import features:
- Import from Excel template
- Validate all fields
- Check for duplicates (by envKey)
- Options: Skip duplicates / Update duplicates / Fail on duplicates
- Show validation errors before import
- Bulk update if duplicate strategy is 'update'

API endpoints:
- POST /api/corporations/export (body: filter criteria)
- POST /api/corporations/import (body: file, options)

UI:
- Export button in toolbar
- Import button with file picker
- Import options dialog
- Validation error display
- Progress indicator for large imports

Validation rules:
- name: required, max 100 chars
- envKey: required, unique, alphanumeric + underscore
- status: must be 'active', 'inactive', or 'archived'
- URLs: must be valid URLs if provided
- emails: valid email format

Acceptance Criteria from PRD FR-102:
✓ Export all to Excel works
✓ Export filtered to CSV works
✓ Import from Excel template works
✓ Import validation shows errors
✓ Duplicate detection works
✓ Bulk update via import works

Estimated effort: 8 days" --strategy systematic --delegate
```

**예상 결과**:
- Excel/CSV 내보내기
- Excel 가져오기 + 검증
- 중복 감지
- 일괄 업데이트

---

## 🔒 Priority NFR Tasks - 비기능 요구사항

### NFR-002: Security Audit and Hardening

**추천 Sub-agent**: `security-engineer`

**실행 명령어**:
```bash
/sc:task execute "NFR-002: Conduct security audit and implement hardening:
1. Security audit of existing code
2. Implement server-side validation
3. Add CSRF protection
4. Implement rate limiting
5. Configure security headers
6. Perform penetration testing

Security checks:
- [ ] Environment variables never exposed to client
- [ ] All API routes have authentication (after FR-104)
- [ ] Input validation on server side
- [ ] SQL injection prevention (N/A for Google Sheets, but check any queries)
- [ ] XSS prevention (sanitize user inputs)
- [ ] CSRF tokens for state-changing operations
- [ ] Rate limiting on API endpoints
- [ ] Security headers configured

Implementation:
1. Add server-side validation to all API routes
2. Install helmet.js or manually add security headers
3. Implement rate limiting (express-rate-limit or custom)
4. Add CSRF token generation and validation
5. Sanitize user inputs (DOMPurify or similar)
6. Set up CSP (Content Security Policy)

Security headers to add:
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- X-XSS-Protection: 1; mode=block
- Strict-Transport-Security: max-age=31536000
- Content-Security-Policy: (configure as needed)

Testing:
- OWASP Top 10 checklist
- Manual penetration testing
- Automated security scanning (npm audit, Snyk)

Deliverables:
- Security audit report
- Hardening implementation
- Security testing results
- Recommendations for ongoing security

Estimated effort: 10 days" --strategy systematic --delegate
```

---

### NFR-001: Test Coverage Implementation

**추천 Sub-agent**: `quality-engineer`

**실행 명령어**:
```bash
/sc:task execute "NFR-001: Implement comprehensive test coverage (target 70%):
1. Set up Jest + React Testing Library
2. Write unit tests for utility functions
3. Write component tests
4. Write API route integration tests
5. Set up E2E testing with Playwright
6. Configure coverage reporting

Test structure:
- __tests__/unit/ (utility functions)
- __tests__/components/ (React components)
- __tests__/integration/ (API routes)
- __tests__/e2e/ (Playwright E2E tests)

Unit tests (lib/):
- lib/sheets.ts (Google Sheets client)
- lib/google-auth.ts (authentication)
- lib/google-permissions.ts (permissions)
- lib/store.ts (Zustand store)
- lib/types.ts (type guards if any)

Component tests (components/):
- CorporationCard.tsx
- SearchBar.tsx
- AddCardModal.tsx
- DraggableCard.tsx
- DroppableBoard.tsx
- ThemeToggle.tsx

API tests (app/api/):
- sheets/read/route.ts
- sheets/add/route.ts
- sheets/update/[id]/route.ts
- sheets/delete/[id]/route.ts
- corporations/add/route.ts
- permissions/grant/route.ts

E2E tests:
- Create corporation flow
- Edit corporation flow
- Delete corporation flow
- Search and filter
- Drag and drop
- Theme switching

Configuration:
- jest.config.js
- .github/workflows/test.yml (CI)
- Coverage thresholds: 70% lines, 70% functions, 70% branches

Commands:
- npm test (run all tests)
- npm run test:watch (watch mode)
- npm run test:coverage (coverage report)
- npm run test:e2e (Playwright tests)

Estimated effort: 15 days" --strategy systematic --delegate
```

---

## 📅 Recommended Implementation Order

### Week 1-2: Foundation (Security & Auth)
```bash
# Day 1-10
/sc:task execute "FR-104: User Authentication System" --strategy systematic --delegate

# Parallel track (if multiple developers)
/sc:task execute "NFR-002: Security Audit and Hardening" --strategy systematic --delegate
```

### Week 3-4: Core Features
```bash
# Day 11-15
/sc:task execute "FR-101: Corporation Statistics Dashboard" --strategy systematic --delegate

# Day 16-20
/sc:task execute "FR-105: Advanced Search" --strategy systematic --delegate
```

### Week 5-6: Bulk Operations & Quality
```bash
# Day 21-28
/sc:task execute "FR-102: Bulk Import/Export" --strategy systematic --delegate

# Parallel track
/sc:task execute "NFR-001: Test Coverage Implementation" --strategy systematic --delegate
```

### Week 7-8: Dependent Features
```bash
# Day 29-34
/sc:task execute "FR-103: Activity History Log" --strategy systematic --delegate

# Day 35-40
/sc:task execute "FR-205: Batch Operations" --strategy systematic --delegate
```

---

## 🔄 Development Workflow

### For Each Task:

#### 1. Pre-Development
- [ ] Read PRD requirements
- [ ] Review acceptance criteria
- [ ] Check dependencies completed
- [ ] Assign sub-agent

#### 2. Development
- [ ] Execute `/sc:task` command
- [ ] Follow sub-agent guidance
- [ ] Implement features
- [ ] Write tests (or parallel with NFR-001)
- [ ] Update documentation

#### 3. Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed
- [ ] Acceptance criteria met

#### 4. Review & Deploy
- [ ] Code review
- [ ] Documentation updated
- [ ] Deploy to staging
- [ ] User acceptance testing
- [ ] Deploy to production

---

## 🤖 Sub-Agent Command Templates

### Frontend Architecture Tasks
```bash
/sc:task execute "[Task ID]: [Task Name]" --strategy systematic --delegate

# Use for: FR-101, FR-105, FR-201, FR-202, FR-205
# Sub-agent: frontend-architect
```

### Backend Architecture Tasks
```bash
/sc:task execute "[Task ID]: [Task Name]" --strategy systematic --delegate

# Use for: FR-102, FR-103, FR-203, FR-204
# Sub-agent: backend-architect
```

### Security Tasks
```bash
/sc:task execute "[Task ID]: [Task Name]" --strategy systematic --delegate

# Use for: FR-104, NFR-002
# Sub-agent: security-engineer
```

### Quality & Testing Tasks
```bash
/sc:task execute "[Task ID]: [Task Name]" --strategy systematic --delegate

# Use for: NFR-001, validation logic
# Sub-agent: quality-engineer
```

### Performance Tasks
```bash
/sc:task execute "[Task ID]: [Task Name]" --strategy systematic --delegate

# Use for: NFR-003
# Sub-agent: performance-engineer
```

### Infrastructure Tasks
```bash
/sc:task execute "[Task ID]: [Task Name]" --strategy systematic --delegate

# Use for: NFR-004, CI/CD
# Sub-agent: devops-architect
```

---

## 📊 Progress Tracking

### Phase 2 Progress Tracker

| Task | Status | Effort | Assigned To | Start Date | End Date |
|------|--------|--------|-------------|------------|----------|
| FR-104 | ⏳ Pending | 10 days | security-engineer | - | - |
| FR-101 | ⏳ Pending | 5 days | frontend-architect | - | - |
| FR-105 | ⏳ Pending | 5 days | frontend-architect | - | - |
| FR-102 | ⏳ Pending | 8 days | backend-architect | - | - |
| FR-103 | ⏳ Blocked | 6 days | backend-architect | - | - |
| FR-201 | ⏳ Blocked | 7 days | frontend-architect | - | - |
| FR-202 | ⏳ Pending | 4 days | frontend-architect | - | - |
| FR-203 | ⏳ Blocked | 9 days | backend-architect | - | - |
| FR-204 | ⏳ Pending | 12 days | system-architect | - | - |
| FR-205 | ⏳ Pending | 6 days | frontend-architect | - | - |
| NFR-001 | ⏳ Pending | 15 days | quality-engineer | - | - |
| NFR-002 | ⏳ Pending | 10 days | security-engineer | - | - |
| NFR-003 | ⏳ Pending | 8 days | performance-engineer | - | - |
| NFR-004 | ⏳ Pending | 5 days | devops-architect | - | - |
| NFR-005 | ⏳ Pending | 7 days | technical-writer | - | - |

**Legend**:
- ⏳ Pending: Not started
- 🔄 In Progress: Currently being worked on
- ✅ Completed: Finished and tested
- ⏸️ Blocked: Waiting for dependency

---

## 🎯 Success Metrics

### Phase 2 Completion Criteria

#### Feature Completeness
- [ ] All P1 features (FR-101 to FR-105) implemented
- [ ] All P2 features (FR-201 to FR-205) implemented
- [ ] All dependencies resolved

#### Quality Metrics
- [ ] Test coverage >70%
- [ ] Zero critical bugs
- [ ] Security audit passed
- [ ] Performance targets met (<150KB bundle)

#### Documentation
- [ ] All features documented
- [ ] API docs updated
- [ ] User manual updated
- [ ] Admin guide created

#### Deployment
- [ ] Staging deployment successful
- [ ] User acceptance testing passed
- [ ] Production deployment successful
- [ ] Monitoring configured

---

## 🚨 Common Issues & Solutions

### Issue 1: Sub-agent Task Fails
**Solution**:
1. Review error message carefully
2. Check dependencies are installed
3. Verify file paths are correct
4. Run `npm install` if packages are missing
5. Retry with more specific instructions

### Issue 2: Tests Failing After Implementation
**Solution**:
1. Run `npm test` to see failures
2. Fix failing tests
3. Add missing test cases
4. Verify acceptance criteria
5. Re-run tests until all pass

### Issue 3: Build Errors
**Solution**:
1. Run `npm run build` to identify errors
2. Fix TypeScript errors
3. Check import paths
4. Verify environment variables
5. Clear `.next` and rebuild

### Issue 4: Dependency Conflicts
**Solution**:
1. Check package.json for conflicting versions
2. Update dependencies carefully
3. Test after each update
4. Use `npm list [package]` to check versions
5. Consider using `npm ci` for clean install

---

## 📚 Additional Resources

### Documentation
- [PRD.md](./PRD.md) - Complete product requirements
- [TASK_CLASSIFICATION.md](./TASK_CLASSIFICATION.md) - Detailed task breakdown
- [README.md](./README.md) - Project overview
- [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) - Deployment guide

### External Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [React Testing Library](https://testing-library.com/react)
- [NextAuth.js Docs](https://next-auth.js.org)
- [Recharts Examples](https://recharts.org)
- [SheetJS Documentation](https://docs.sheetjs.com)

### Support
- GitHub Issues: Report bugs and request features
- Project Wiki: Internal knowledge base
- Team Chat: Real-time communication

---

## 🎉 Next Steps

**Ready to start?**

1. ✅ Choose first task from P1 list (recommend FR-104)
2. ✅ Copy the command template
3. ✅ Execute `/sc:task` command
4. ✅ Follow sub-agent guidance
5. ✅ Test and validate
6. ✅ Move to next task

**Need help?**
- Review PRD for detailed requirements
- Check TASK_CLASSIFICATION for dependencies
- Consult this guide for command templates

---

**Good luck with your implementation! 🚀**

*Last updated: 2025-10-13*
