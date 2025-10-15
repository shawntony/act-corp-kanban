# Task Classification and Sub-Agent Assignment Plan

## Document Information
- **Created**: 2025-10-13
- **Purpose**: Task 분류 및 Sub-agent 할당 계획
- **Based On**: PRD.md v1.0.0

---

## 📊 Task Overview Summary

### Status Distribution
| Status | Count | Percentage |
|--------|-------|------------|
| ✅ Completed (P0) | 10 tasks | 33% |
| 📋 Planned P1 (High) | 5 tasks | 17% |
| 🎯 Planned P2 (Medium) | 5 tasks | 17% |
| 💡 Planned P3 (Low) | 5 tasks | 17% |
| 🔧 Non-Functional | 5 tasks | 16% |
| **Total** | **30 tasks** | **100%** |

---

## ✅ COMPLETED TASKS (P0 - Phase 1)

### FR-001: Kanban Board Management
**Status**: ✅ Completed
**Phase**: Phase 1
**Components Implemented**:
- Default boards (활성/비활성/보관)
- Custom board creation
- Board rename/reorder/delete
- Board collapse/expand
- localStorage persistence

**Files Involved**:
- `lib/store.ts` - Board state management
- `components/DroppableBoard.tsx` - Board rendering
- `app/settings/page.tsx` - Board management UI

---

### FR-002: Corporation Card CRUD
**Status**: ✅ Completed
**Phase**: Phase 1
**Components Implemented**:
- Create corporation modal
- Read from Google Sheets
- Update with pre-filled form
- Delete with confirmation
- Real-time sync

**Files Involved**:
- `app/api/sheets/add/route.ts` - Create API
- `app/api/sheets/read/route.ts` - Read API
- `app/api/sheets/update/[id]/route.ts` - Update API
- `app/api/sheets/delete/[id]/route.ts` - Delete API
- `components/AddCardModal.tsx` - CRUD UI
- `components/CorporationCard.tsx` - Display

---

### FR-003: Drag-and-Drop Operations
**Status**: ✅ Completed
**Phase**: Phase 1
**Components Implemented**:
- Card drag between boards
- Board reordering
- Visual feedback
- Touch support

**Files Involved**:
- `components/DraggableCard.tsx` - Drag implementation
- `components/DroppableBoard.tsx` - Drop zones
- `app/page.tsx` - DnD context setup

---

### FR-004: Search and Filter
**Status**: ✅ Completed
**Phase**: Phase 1
**Components Implemented**:
- Real-time search
- Status filtering
- Search highlighting
- Combined filters

**Files Involved**:
- `components/SearchBar.tsx` - Search UI
- `app/page.tsx` - Filter logic

---

### FR-005: Automated Corporation Setup
**Status**: ✅ Completed
**Phase**: Phase 1
**Components Implemented**:
- Folder creation
- Spreadsheet setup
- Apps Script deployment
- Permission granting
- SSE progress tracking

**Files Involved**:
- `app/api/corporations/add/route.ts` - Automation API
- `app/api/progress/stream/route.ts` - SSE endpoint
- `app/progress/page.tsx` - Progress UI

---

### FR-006: Resource Link Management
**Status**: ✅ Completed
**Phase**: Phase 1
**Components Implemented**:
- Resource links display
- One-click open
- ID/URL copy buttons
- Visual copy confirmation

**Files Involved**:
- `components/CorporationCard.tsx` - Link display and copy logic

---

### FR-007: Permission Management
**Status**: ✅ Completed
**Phase**: Phase 1
**Components Implemented**:
- Email list management
- Auto-grant on save
- Grant/revoke API

**Files Involved**:
- `app/api/permissions/grant/route.ts` - Grant API
- `app/api/permissions/revoke/route.ts` - Revoke API
- `lib/google-permissions.ts` - Permission logic

---

### FR-008: Theme System
**Status**: ✅ Completed
**Phase**: Phase 1
**Components Implemented**:
- Light/Dark/System themes
- Theme toggle
- Persistent selection
- Theme-aware components

**Files Involved**:
- `components/ThemeProvider.tsx` - Theme context
- `components/ThemeToggle.tsx` - Toggle UI
- `app/globals.css` - Theme CSS variables

---

### FR-009: PWA Functionality
**Status**: ✅ Completed
**Phase**: Phase 1
**Components Implemented**:
- PWA manifest
- Service worker
- App icons
- Offline capability

**Files Involved**:
- `public/manifest.json` - PWA manifest
- `next.config.js` - PWA plugin config

---

### FR-010: Responsive Design
**Status**: ✅ Completed
**Phase**: Phase 1
**Components Implemented**:
- Mobile breakpoints
- Tablet breakpoints
- Desktop layout
- Touch-friendly UI

**Files Involved**:
- All component files with Tailwind responsive classes

---

## 📋 PLANNED TASKS - HIGH PRIORITY (P1 - Phase 2)

### FR-101: Corporation Statistics Dashboard
**Priority**: P1
**Effort**: 5 days
**Dependencies**: None
**Description**: Executive overview dashboard with key metrics

**Requirements**:
- [ ] Total corporation count
- [ ] Status breakdown chart
- [ ] Monthly growth trend
- [ ] Recent activity feed
- [ ] Quick stats cards
- [ ] PDF/Image export

**Recommended Sub-Agent**: **frontend-architect**
**Rationale**: Dashboard UI requires data visualization, chart integration, and modern frontend patterns.

**Secondary Sub-Agent**: **backend-architect**
**Rationale**: API endpoints for aggregating statistics.

**Implementation Plan**:
1. Create `/app/dashboard` page
2. Design stats card components
3. Integrate charting library (e.g., Recharts)
4. Create aggregation API endpoints
5. Implement export functionality

---

### FR-102: Bulk Import/Export
**Priority**: P1
**Effort**: 8 days
**Dependencies**: None
**Description**: Excel/CSV import and export functionality

**Requirements**:
- [ ] Export all to Excel
- [ ] Export filtered to CSV
- [ ] Import from Excel template
- [ ] Import validation
- [ ] Duplicate detection
- [ ] Bulk update via import

**Recommended Sub-Agent**: **backend-architect**
**Rationale**: Complex file parsing, validation, and batch operations require backend expertise.

**Secondary Sub-Agent**: **quality-engineer**
**Rationale**: Robust validation and error handling critical.

**Implementation Plan**:
1. Choose library (e.g., SheetJS/xlsx)
2. Create export API endpoints
3. Create import validation logic
4. Implement duplicate detection
5. Build bulk update mechanism
6. Add UI for import/export

---

### FR-103: Activity History Log
**Priority**: P1
**Effort**: 6 days
**Dependencies**: FR-104 (User Authentication)
**Description**: Audit trail for all corporation changes

**Requirements**:
- [ ] Log all CRUD operations
- [ ] Timestamp and user ID
- [ ] View history per corporation
- [ ] Filter by action type
- [ ] Export history to CSV
- [ ] 90-day retention

**Recommended Sub-Agent**: **backend-architect**
**Rationale**: Requires audit log storage, querying, and retention policy implementation.

**Secondary Sub-Agent**: **security-engineer**
**Rationale**: Audit trails are security-critical for compliance.

**Implementation Plan**:
1. Design audit log schema (new Google Sheet or DB)
2. Create logging middleware
3. Implement log storage
4. Build history query API
5. Create history viewer UI
6. Add retention cleanup job

---

### FR-104: User Authentication System
**Priority**: P1
**Effort**: 10 days
**Dependencies**: None
**Description**: Google OAuth-based user authentication

**Requirements**:
- [ ] Google OAuth login
- [ ] Session management
- [ ] User profile display
- [ ] Logout functionality
- [ ] Protected routes
- [ ] Public demo mode

**Recommended Sub-Agent**: **security-engineer**
**Rationale**: Authentication is security-critical and requires OAuth expertise.

**Secondary Sub-Agent**: **backend-architect**
**Rationale**: Session management and protected route middleware.

**Implementation Plan**:
1. Install NextAuth.js or similar
2. Configure Google OAuth provider
3. Implement session middleware
4. Create login/logout pages
5. Add route protection
6. Build user profile UI

---

### FR-105: Advanced Search
**Priority**: P1
**Effort**: 5 days
**Dependencies**: None
**Description**: Multi-field search with advanced filters

**Requirements**:
- [ ] Search by description
- [ ] Search by tag
- [ ] Date range filter
- [ ] Multi-status filter
- [ ] Saved search queries
- [ ] Search history

**Recommended Sub-Agent**: **frontend-architect**
**Rationale**: Complex UI patterns for filter management and saved searches.

**Secondary Sub-Agent**: **backend-architect**
**Rationale**: Search query optimization and indexing.

**Implementation Plan**:
1. Design advanced filter UI
2. Implement multi-field search logic
3. Add date range picker
4. Create saved search storage
5. Build search history
6. Optimize query performance

---

## 🎯 PLANNED TASKS - MEDIUM PRIORITY (P2 - Phase 2)

### FR-201: Corporation Notes System
**Priority**: P2
**Effort**: 7 days
**Dependencies**: FR-104 (User Authentication)
**Description**: Add and manage notes for corporations

**Requirements**:
- [ ] Create notes with rich text
- [ ] Edit and delete notes
- [ ] Timestamp and author
- [ ] Pin important notes
- [ ] Search within notes
- [ ] Note categories/tags

**Recommended Sub-Agent**: **frontend-architect**
**Rationale**: Rich text editor integration and note UI.

**Secondary Sub-Agent**: **backend-architect**
**Rationale**: Note storage and retrieval.

---

### FR-202: Tag Management System
**Priority**: P2
**Effort**: 4 days
**Dependencies**: None
**Description**: Enhanced tag functionality

**Requirements**:
- [ ] Create tag library
- [ ] Tag color coding
- [ ] Auto-complete input
- [ ] Tag usage statistics
- [ ] Multi-tag filter
- [ ] Tag hierarchy

**Recommended Sub-Agent**: **frontend-architect**
**Rationale**: Tag UI, autocomplete, and color management.

---

### FR-203: Notification System
**Priority**: P2
**Effort**: 9 days
**Dependencies**: FR-104 (User Authentication)
**Description**: In-app and push notifications

**Requirements**:
- [ ] In-app notification center
- [ ] Browser push notifications
- [ ] Email notifications (optional)
- [ ] Notification preferences
- [ ] Mark as read/unread
- [ ] Notification history

**Recommended Sub-Agent**: **backend-architect**
**Rationale**: Notification infrastructure, push service integration.

**Secondary Sub-Agent**: **frontend-architect**
**Rationale**: Notification UI components.

---

### FR-204: Custom Fields
**Priority**: P2
**Effort**: 12 days
**Dependencies**: None
**Description**: User-defined custom fields

**Requirements**:
- [ ] Define field types
- [ ] Add/remove fields
- [ ] Validation rules
- [ ] Display on cards
- [ ] Search by custom fields
- [ ] Export includes custom fields

**Recommended Sub-Agent**: **system-architect**
**Rationale**: Complex schema design and dynamic field system.

**Secondary Sub-Agent**: **backend-architect**
**Rationale**: Dynamic schema storage and validation.

---

### FR-205: Batch Operations
**Priority**: P2
**Effort**: 6 days
**Dependencies**: None
**Description**: Bulk actions on multiple corporations

**Requirements**:
- [ ] Multi-select UI
- [ ] Batch status change
- [ ] Batch tag assignment
- [ ] Batch delete
- [ ] Batch move to board
- [ ] Batch export

**Recommended Sub-Agent**: **frontend-architect**
**Rationale**: Multi-select UI patterns and bulk action interface.

**Secondary Sub-Agent**: **backend-architect**
**Rationale**: Batch operation API optimization.

---

## 💡 PLANNED TASKS - LOW PRIORITY (P3 - Phase 3)

### FR-301: Multi-language Support
**Priority**: P3
**Effort**: 8 days
**Dependencies**: None
**Description**: Internationalization support

**Recommended Sub-Agent**: **frontend-architect**
**Rationale**: i18n implementation and locale management.

---

### FR-302: Corporation Templates
**Priority**: P3
**Effort**: 7 days
**Dependencies**: None
**Description**: Predefined templates

**Recommended Sub-Agent**: **frontend-architect + backend-architect**
**Rationale**: Template UI and storage.

---

### FR-303: External System Integration
**Priority**: P3
**Effort**: 15 days
**Dependencies**: API versioning
**Description**: Third-party service integration

**Recommended Sub-Agent**: **devops-architect**
**Rationale**: Integration architecture, webhooks, API design.

**Secondary Sub-Agent**: **backend-architect**
**Rationale**: REST/GraphQL API implementation.

---

### FR-304: Advanced Analytics
**Priority**: P3
**Effort**: 20 days
**Dependencies**: FR-103 (Activity History)
**Description**: Deep insights and reporting

**Recommended Sub-Agent**: **backend-architect**
**Rationale**: Complex data aggregation, predictive analytics.

**Secondary Sub-Agent**: **frontend-architect**
**Rationale**: Advanced visualization components.

---

### FR-305: Collaboration Features
**Priority**: P3
**Effort**: 18 days
**Dependencies**: FR-104, Real-time sync
**Description**: Team collaboration capabilities

**Recommended Sub-Agent**: **system-architect**
**Rationale**: Real-time collaboration architecture.

**Secondary Sub-Agent**: **backend-architect**
**Rationale**: WebSocket infrastructure, conflict resolution.

---

## 🔧 NON-FUNCTIONAL REQUIREMENTS

### NFR-001: Test Coverage Implementation
**Priority**: High
**Effort**: 15 days
**Current**: ⚠️ No tests
**Target**: 70% coverage

**Recommended Sub-Agent**: **quality-engineer**
**Rationale**: Testing strategy, test implementation, coverage analysis.

**Implementation Plan**:
1. Set up Jest + React Testing Library
2. Write unit tests for utilities
3. Write component tests
4. Write integration tests for API routes
5. Set up E2E testing with Playwright
6. Configure coverage reporting

---

### NFR-002: Security Audit and Hardening
**Priority**: High
**Effort**: 10 days
**Current**: ⚠️ Basic security
**Target**: Production-grade security

**Recommended Sub-Agent**: **security-engineer**
**Rationale**: Security assessment, vulnerability scanning, hardening.

**Implementation Plan**:
1. Conduct security audit
2. Implement server-side validation
3. Add CSRF protection
4. Implement rate limiting
5. Security headers configuration
6. Penetration testing

---

### NFR-003: Performance Optimization
**Priority**: Medium
**Effort**: 8 days
**Current**: ✅ Good (108 KB)
**Target**: Excellent (<100 KB)

**Recommended Sub-Agent**: **performance-engineer**
**Rationale**: Bundle optimization, code splitting, caching strategies.

**Implementation Plan**:
1. Analyze bundle size
2. Implement code splitting
3. Optimize images
4. Add caching strategies
5. Lazy load components
6. Performance monitoring

---

### NFR-004: Automated Backup System
**Priority**: Medium
**Effort**: 5 days
**Current**: ⚠️ Manual backup
**Target**: Daily automated backup

**Recommended Sub-Agent**: **devops-architect**
**Rationale**: Backup infrastructure, scheduling, restoration.

**Implementation Plan**:
1. Design backup strategy
2. Implement scheduled export
3. Set up backup storage
4. Create restoration process
5. Add monitoring and alerts

---

### NFR-005: Comprehensive Documentation
**Priority**: Medium
**Effort**: 7 days
**Current**: ✅ Basic docs
**Target**: Complete technical docs

**Recommended Sub-Agent**: **technical-writer**
**Rationale**: Documentation structure, API docs, user guides.

**Implementation Plan**:
1. JSDoc for all functions
2. Component documentation
3. API endpoint documentation
4. User manual
5. Admin guide
6. Contributing guide

---

## 🤖 SUB-AGENT ALLOCATION MATRIX

### Available Sub-Agents

| Sub-Agent | Specialty | Best For |
|-----------|-----------|----------|
| **frontend-architect** | UI/UX, React, design systems | Dashboard, search UI, notifications UI |
| **backend-architect** | APIs, data architecture, integrations | Import/export, audit logs, APIs |
| **system-architect** | System design, architecture | Custom fields, real-time collaboration |
| **security-engineer** | Auth, security, compliance | Authentication, security audit, permissions |
| **quality-engineer** | Testing, validation, QA | Test coverage, validation logic |
| **performance-engineer** | Optimization, caching, monitoring | Performance optimization, bundle size |
| **devops-architect** | Deployment, infrastructure, automation | Backup system, CI/CD, integrations |
| **technical-writer** | Documentation, user guides | Documentation, API docs, user manuals |
| **refactoring-expert** | Code quality, tech debt | Code cleanup, refactoring |

---

## 📊 Sub-Agent Workload Distribution

### Phase 2 (Priority P1 + P2)

| Sub-Agent | Task Count | Total Days | Tasks |
|-----------|------------|------------|-------|
| **frontend-architect** | 4 | 25 days | FR-101, FR-105, FR-201, FR-205 |
| **backend-architect** | 5 | 37 days | FR-102, FR-103, FR-105, FR-203, FR-204 |
| **security-engineer** | 2 | 20 days | FR-104, NFR-002 |
| **quality-engineer** | 2 | 23 days | FR-102, NFR-001 |
| **system-architect** | 1 | 12 days | FR-204 |
| **devops-architect** | 1 | 5 days | NFR-004 |
| **performance-engineer** | 1 | 8 days | NFR-003 |
| **technical-writer** | 1 | 7 days | NFR-005 |

**Total Effort**: 137 developer days (~6-7 months with 1 developer)

---

## 🎯 Recommended Execution Strategy

### Parallel Track Approach

**Track 1: Feature Development** (frontend-architect + backend-architect)
- FR-101: Statistics Dashboard (5 days)
- FR-105: Advanced Search (5 days)
- FR-102: Bulk Import/Export (8 days)

**Track 2: Security & Quality** (security-engineer + quality-engineer)
- FR-104: User Authentication (10 days)
- NFR-002: Security Audit (10 days)
- NFR-001: Test Coverage (15 days)

**Track 3: Infrastructure** (devops-architect + performance-engineer)
- NFR-004: Backup System (5 days)
- NFR-003: Performance Optimization (8 days)
- NFR-005: Documentation (7 days)

**Track 4: Advanced Features** (After Track 1 & 2 complete)
- FR-103: Activity History (6 days) - Requires FR-104
- FR-203: Notifications (9 days) - Requires FR-104
- FR-201: Notes System (7 days) - Requires FR-104
- FR-205: Batch Operations (6 days)
- FR-202: Tag Management (4 days)

---

## 📅 Recommended Implementation Timeline

### Month 1: Foundation & Security
**Week 1-2**: Authentication (security-engineer)
**Week 3-4**: Security Audit + Test Setup (security-engineer + quality-engineer)

### Month 2: Core Features
**Week 1-2**: Statistics Dashboard (frontend-architect)
**Week 3-4**: Bulk Import/Export (backend-architect + quality-engineer)

### Month 3: Advanced Features
**Week 1**: Advanced Search (frontend-architect)
**Week 2-3**: Activity History (backend-architect)
**Week 4**: Batch Operations (frontend-architect)

### Month 4: Quality & Performance
**Week 1-2**: Test Coverage (quality-engineer)
**Week 3**: Performance Optimization (performance-engineer)
**Week 4**: Documentation (technical-writer)

### Month 5-6: Extended Features
- Notification System (backend-architect + frontend-architect)
- Notes System (frontend-architect)
- Tag Management (frontend-architect)
- Backup System (devops-architect)

---

## 🚀 Quick Start Guide for Development

### For Each Task:

1. **Analyze**: Review PRD requirements and acceptance criteria
2. **Plan**: Create detailed implementation plan
3. **Assign**: Use recommended sub-agent via `/sc:task`
4. **Implement**: Execute with sub-agent assistance
5. **Test**: Validate acceptance criteria
6. **Review**: Code review and quality check
7. **Document**: Update documentation
8. **Deploy**: Merge and deploy to production

### Sub-Agent Invocation Template:

```bash
/sc:task execute "[Task ID]: [Task Name]" --strategy systematic --delegate

# Example:
/sc:task execute "FR-101: Corporation Statistics Dashboard" --strategy systematic --delegate
```

---

## 📝 Notes and Recommendations

### Critical Path Items:
1. **FR-104 (Authentication)** - Blocks FR-103, FR-201, FR-203
2. **NFR-001 (Testing)** - Should run parallel to all development
3. **NFR-002 (Security)** - Must complete before production features

### Risk Mitigation:
- Start with authentication to unblock dependent features
- Run testing continuously alongside development
- Security audit early to avoid rework
- Performance optimization after feature completion

### Success Criteria:
- All P1 features completed within 4 months
- Test coverage >70% maintained
- Security audit passed
- Performance metrics maintained (<150KB bundle)
- Zero critical bugs in production

---

**Document End**

*This classification should be reviewed and updated quarterly as priorities shift.*
