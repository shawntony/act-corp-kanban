# 추천 명령어

## 개발 명령어
```bash
# 로컬 개발 서버 실행
npm run dev                 # 기본 개발 서버 (localhost:3000)
npm run dev:local          # 로컬 환경변수로 개발 서버
npm run dev:nas            # NAS 환경변수로 개발 서버 (0.0.0.0 바인딩)

# 빌드 및 프로덕션
npm run build              # 프로덕션 빌드
npm run start              # 프로덕션 서버 시작
npm run start:nas          # NAS에서 프로덕션 서버 (0.0.0.0 바인딩)

# 코드 품질
npm run lint               # ESLint 실행

# 환경 전환
npm run switch:local       # 로컬 환경으로 전환 (.env.local → .env)
npm run switch:nas         # NAS 환경으로 전환 (.env.nas → .env)

# 유틸리티
npm run sync:environments  # 환경 동기화 스크립트 실행
```

## Windows 시스템 명령어
```bash
# 디렉토리 탐색
dir                        # 현재 디렉토리 파일 목록
cd <directory>             # 디렉토리 이동
cd ..                      # 상위 디렉토리 이동

# 파일 검색
findstr /s /i "text" *.ts  # 파일 내용 검색
dir /s /b *.tsx            # 파일명 검색

# 프로세스 관리
netstat -ano | findstr :3000  # 포트 사용 확인
taskkill /PID <pid> /F     # 프로세스 종료

# Git 명령어
git status                 # 변경사항 확인
git add .                  # 모든 변경사항 스테이징
git commit -m "message"    # 커밋
git push                   # 원격 저장소에 푸시
git pull                   # 원격 저장소에서 풀
```

## 환경 설정
```bash
# Google Sheets API 설정
# 1. .env.local 파일 생성
cp .env.local.example .env.local

# 2. 환경변수 설정
GOOGLE_CLIENT_EMAIL=your-service-account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEET_ID=your-spreadsheet-id
```

## 개발 워크플로우
1. **개발 시작**: `npm run dev:local` 실행
2. **코드 수정**: VS Code 또는 선호 IDE 사용
3. **린팅**: `npm run lint` 실행
4. **빌드 테스트**: `npm run build` 실행
5. **커밋**: 변경사항 확인 후 Git 커밋

## 배포
```bash
# Vercel 배포
vercel                     # Vercel CLI로 배포
# 또는 Git push 후 자동 배포

# NAS 배포
npm run switch:nas         # NAS 환경으로 전환
npm run build              # 빌드
npm run start:nas          # NAS에서 서버 시작
```

## 문제 해결
```bash
# 포트 충돌 해결
netstat -ano | findstr :3000  # 프로세스 ID 확인
taskkill /PID <pid> /F        # 프로세스 종료

# 의존성 재설치
rm -rf node_modules package-lock.json
npm install

# 빌드 캐시 삭제
rm -rf .next
npm run build
```
