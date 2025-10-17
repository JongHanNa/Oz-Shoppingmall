# 🚀 Quick Start Guide

빠르게 쇼핑몰 프로젝트를 실행하는 가이드입니다.

## 📋 체크리스트

시작하기 전에 다음이 설치되어 있는지 확인하세요:

- [ ] Node.js v18 이상
- [ ] MySQL 8.0 이상
- [ ] npm

## ⚡ 5분 안에 시작하기

### 1단계: MySQL 시작

```bash
# macOS
brew services start mysql

# 또는 상태 확인
brew services list | grep mysql
```

### 2단계: 백엔드 실행 (터미널 1)

```bash
# 백엔드 디렉토리로 이동
cd backend

# 의존성 설치
npm install

# 환경 변수 설정 (중요!)
# .env 파일을 열고 다음 줄을 수정하세요:
# DB_PASSWORD=your_mysql_password

# 서버 시작
npm run dev
```

✅ **성공 메시지**:
```
✅ Database 'shopping_mall' created or already exists
✅ Users table created
✅ Products table created
✅ Cart table created
✅ Sample products inserted
🎉 Database setup completed successfully!
🚀 Server running on port 3001
```

### 3단계: 프론트엔드 실행 (새 터미널 2)

```bash
# 프론트엔드 디렉토리로 이동
cd frontend

# 의존성 설치
npm install

# 개발 서버 시작
npm run dev
```

✅ **성공 메시지**:
```
  ▲ Next.js 15.x.x
  - Local:        http://localhost:3000
```

### 4단계: 브라우저에서 확인

브라우저를 열고 http://localhost:3000 으로 접속하세요!

## 🎯 첫 테스트

### 1. 회원가입
1. 우측 상단 "회원가입" 클릭
2. 정보 입력 후 가입
3. 자동으로 로그인 페이지로 이동

### 2. 로그인
1. 방금 만든 계정으로 로그인
2. 상품 목록 페이지로 자동 이동

### 3. 쇼핑하기
1. 상품 카드에서 "장바구니 담기" 클릭
2. 상단의 "장바구니" 클릭
3. 수량 조절 및 주문 확인

### 4. 프로필 수정
1. 상단의 "마이페이지" 클릭
2. "프로필 수정" 버튼 클릭
3. 전화번호, 주소 입력 후 저장

## 🐛 문제 해결

### "Database connection failed"
```bash
# MySQL이 실행 중인지 확인
brew services list | grep mysql

# MySQL 비밀번호 확인
cat backend/.env
```

### "Port 3001 is already in use"
```bash
# 다른 프로세스 종료
lsof -ti:3001 | xargs kill -9
```

### "Module not found"
```bash
# node_modules 삭제 후 재설치
rm -rf node_modules package-lock.json
npm install
```

## 📚 다음 단계

프로젝트가 실행되면:
1. 📖 [README.md](README.md) - 전체 프로젝트 문서
2. 📁 [프로젝트 구조](README.md#-프로젝트-구조)
3. 🔌 [API 문서](README.md#-api-엔드포인트)

## 💡 개발 팁

### 터미널 2개 사용
- **터미널 1**: 백엔드 (포트 3001)
- **터미널 2**: 프론트엔드 (포트 3000)

### Hot Reload
- 백엔드: `nodemon`이 자동으로 변경 감지
- 프론트엔드: Next.js가 자동으로 리로드

### 개발자 도구
- **F12**: 브라우저 개발자 도구
- **Network 탭**: API 호출 확인
- **Console 탭**: 에러 메시지 확인

## 🎉 완료!

이제 쇼핑몰 애플리케이션이 실행 중입니다!

코드를 수정하면서 자유롭게 탐험해보세요. 🚀
