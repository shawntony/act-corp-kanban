# Google OAuth 2.0 설정 가이드

## 1. Google Cloud Console 설정

### Step 1: 프로젝트 선택
1. [Google Cloud Console](https://console.cloud.google.com/) 접속
2. 기존 프로젝트 선택 (또는 새 프로젝트 생성)

### Step 2: OAuth 동의 화면 구성
1. 좌측 메뉴: **API 및 서비스** → **OAuth 동의 화면**
2. **User Type**:
   - 내부 사용자만: **Internal** 선택
   - 외부 사용자 포함: **External** 선택
3. **앱 정보 입력**:
   - 앱 이름: `법인 관리 칸반보드`
   - 사용자 지원 이메일: 본인 이메일
   - 개발자 연락처: 본인 이메일
4. **범위(Scopes)**: 기본값 사용
5. 저장 및 계속

### Step 3: OAuth 2.0 클라이언트 ID 생성
1. 좌측 메뉴: **사용자 인증 정보**
2. **+ 사용자 인증 정보 만들기** → **OAuth 클라이언트 ID**
3. **애플리케이션 유형**: **웹 애플리케이션**
4. **이름**: `Act Corp Kanban Web Client`
5. **승인된 자바스크립트 원본**:
   ```
   http://localhost:3000
   https://your-domain.vercel.app
   ```
6. **승인된 리디렉션 URI**:
   ```
   http://localhost:3000/api/auth/callback/google
   https://your-domain.vercel.app/api/auth/callback/google
   ```
7. **만들기** 클릭

### Step 4: 클라이언트 ID 및 시크릿 복사
- 생성 완료 후 **클라이언트 ID**와 **클라이언트 보안 비밀** 복사
- 안전한 곳에 저장

---

## 2. 환경 변수 설정

### 로컬 개발 환경 (.env.local)
프로젝트 루트에 `.env.local` 파일을 생성하고 다음 내용 추가:

```env
# 기존 Google Sheets API 설정 유지
GOOGLE_CLIENT_EMAIL=your-service-account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEET_ID=your-spreadsheet-id

# NextAuth.js - Google OAuth 설정 (새로 추가)
GOOGLE_OAUTH_CLIENT_ID=123456789-abcdefg.apps.googleusercontent.com
GOOGLE_OAUTH_CLIENT_SECRET=GOCSPX-your-client-secret-here

# NextAuth 설정
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-random-secret-key-32-characters-minimum
```

### NEXTAUTH_SECRET 생성 방법
터미널에서 다음 명령어 실행:

```bash
# Option 1: OpenSSL 사용
openssl rand -base64 32

# Option 2: Node.js 사용
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# Option 3: 온라인 생성기
# https://generate-secret.vercel.app/32
```

---

## 3. Vercel 프로덕션 배포

### Vercel Dashboard 설정
1. Vercel 프로젝트 → **Settings** → **Environment Variables**
2. 다음 변수들 추가:

| Key | Value | Environment |
|-----|-------|-------------|
| `GOOGLE_OAUTH_CLIENT_ID` | (클라이언트 ID) | Production, Preview, Development |
| `GOOGLE_OAUTH_CLIENT_SECRET` | (클라이언트 시크릿) | Production, Preview, Development |
| `NEXTAUTH_URL` | `https://your-domain.vercel.app` | Production |
| `NEXTAUTH_URL` | `https://your-preview.vercel.app` | Preview |
| `NEXTAUTH_SECRET` | (생성한 시크릿 키) | Production, Preview, Development |

---

## 4. 테스트

### 로컬 테스트
```bash
npm run dev
```

브라우저에서:
1. `http://localhost:3000/login` 접속
2. "Google로 로그인" 버튼 클릭
3. Google 계정 선택
4. 권한 허용
5. 메인 페이지로 리다이렉트 확인

### 확인 사항
- ✅ 로그인 성공
- ✅ 사용자 정보 표시 (이름, 이메일, 아바타)
- ✅ 세션 유지 (페이지 새로고침 후에도 로그인 상태)
- ✅ 보호된 페이지 접근 (`/settings`)
- ✅ 로그아웃 기능

---

## 5. 문제 해결

### 오류: "Redirect URI mismatch"
- Google Cloud Console에서 승인된 리디렉션 URI 확인
- 정확히 일치하는지 확인 (끝에 `/` 없어야 함)
- 변경 후 5-10분 대기

### 오류: "Access blocked: This app's request is invalid"
- OAuth 동의 화면이 올바르게 구성되었는지 확인
- 필수 정보(앱 이름, 이메일)가 입력되었는지 확인

### 세션이 유지되지 않음
- `NEXTAUTH_SECRET`이 설정되었는지 확인
- 쿠키가 차단되지 않았는지 확인
- HTTPS 사용 확인 (프로덕션 환경)

---

## 6. 보안 권장사항

### 환경 변수 보안
- ✅ `.env.local` 파일은 `.gitignore`에 포함
- ✅ 시크릿 키는 절대 커밋하지 않음
- ✅ Vercel 환경 변수는 암호화됨

### OAuth 설정 보안
- ✅ 프로덕션 URL만 승인된 리디렉션 URI에 추가
- ✅ 클라이언트 시크릿은 안전하게 보관
- ✅ 정기적으로 시크릿 키 교체 (분기별)

---

## 완료! 🎉

이제 Google OAuth 2.0 인증이 설정되었습니다!

로그인 페이지: `http://localhost:3000/login`
