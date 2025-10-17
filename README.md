# 🛒 모두의 쇼핑몰 (Shopping Mall Project)

완전한 기능을 갖춘 풀스택 전자상거래 웹 애플리케이션

## 📋 프로젝트 개요

이 프로젝트는 Node.js/Express 백엔드와 Next.js 프론트엔드를 사용한 현대적인 쇼핑몰 애플리케이션입니다.

### 주요 기능

- ✅ 사용자 인증 (회원가입/로그인)
- ✅ 상품 목록 조회 및 상세 보기
- ✅ 장바구니 관리 (추가/수정/삭제)
- ✅ 사용자 프로필 관리
- ✅ 반응형 웹 디자인
- ✅ JWT 기반 보안 인증

### 기술 스택

**백엔드:**
- Node.js
- Express.js
- MySQL
- JWT (JSON Web Tokens)
- bcrypt (비밀번호 암호화)

**프론트엔드:**
- Next.js 15
- TypeScript
- Tailwind CSS
- Zustand (상태 관리)

---

## 🚀 시작하기

### 필수 요구사항

- Node.js v18 이상
- MySQL 8.0 이상
- npm 또는 yarn

### 설치 및 실행

#### 1. 저장소 클론

```bash
git clone <repository-url>
cd Oz-Shoppingmall
```

#### 2. 백엔드 설정 및 실행

```bash
# 백엔드 디렉토리로 이동
cd backend

# 의존성 설치
npm install

# 환경 변수 설정
# .env 파일을 열고 MySQL 비밀번호 수정
# DB_PASSWORD=your_mysql_password

# MySQL 서비스 시작 확인
# macOS: brew services start mysql
# Windows: MySQL Workbench에서 서비스 확인

# 개발 서버 실행 (포트 3001)
npm run dev
```

서버가 시작되면 다음이 자동으로 실행됩니다:
- 데이터베이스 생성 (shopping_mall)
- 테이블 생성 (users, products, cart)
- 샘플 상품 데이터 삽입

#### 3. 프론트엔드 설정 및 실행

**새 터미널 창을 열어주세요**

```bash
# 프론트엔드 디렉토리로 이동
cd frontend

# 의존성 설치
npm install

# 개발 서버 실행 (포트 3000)
npm run dev
```

#### 4. 애플리케이션 접속

브라우저에서 다음 주소로 접속:
- **프론트엔드**: http://localhost:3000
- **백엔드 API**: http://localhost:3001

---

## 📁 프로젝트 구조

```
Oz-Shoppingmall/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js              # MySQL 연결 설정
│   │   │   └── dbSetup.js         # 데이터베이스 초기화
│   │   ├── controllers/
│   │   │   ├── authController.js   # 인증 컨트롤러
│   │   │   ├── cartController.js   # 장바구니 컨트롤러
│   │   │   ├── productController.js # 상품 컨트롤러
│   │   │   └── userController.js   # 사용자 컨트롤러
│   │   ├── middlewares/
│   │   │   └── authMiddleware.js   # JWT 인증 미들웨어
│   │   ├── routes/
│   │   │   ├── authRoutes.js       # 인증 라우트
│   │   │   ├── cartRoutes.js       # 장바구니 라우트
│   │   │   ├── productRoutes.js    # 상품 라우트
│   │   │   └── userRoutes.js       # 사용자 라우트
│   │   ├── services/
│   │   │   ├── authService.js      # 인증 비즈니스 로직
│   │   │   ├── cartService.js      # 장바구니 비즈니스 로직
│   │   │   ├── productService.js   # 상품 비즈니스 로직
│   │   │   └── userService.js      # 사용자 비즈니스 로직
│   │   └── index.js               # Express 서버 엔트리
│   ├── .env                       # 환경 변수
│   ├── .gitignore
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── cart/
    │   │   │   └── page.tsx         # 장바구니 페이지
    │   │   ├── login/
    │   │   │   └── page.tsx         # 로그인 페이지
    │   │   ├── my-page/
    │   │   │   └── page.tsx         # 마이페이지
    │   │   ├── products/
    │   │   │   └── page.tsx         # 상품 목록 페이지
    │   │   ├── signup/
    │   │   │   └── page.tsx         # 회원가입 페이지
    │   │   ├── layout.tsx           # 루트 레이아웃
    │   │   ├── page.tsx             # 홈페이지
    │   │   └── globals.css          # 전역 스타일
    │   ├── components/
    │   │   ├── forms/
    │   │   │   ├── LoginForm.tsx    # 로그인 폼
    │   │   │   └── SignupForm.tsx   # 회원가입 폼
    │   │   ├── layout/
    │   │   │   ├── Navbar.tsx       # 네비게이션 바
    │   │   │   └── Footer.tsx       # 푸터
    │   │   ├── pages/
    │   │   │   ├── CartClient.tsx   # 장바구니 클라이언트 컴포넌트
    │   │   │   ├── MyPageClient.tsx # 마이페이지 클라이언트
    │   │   │   └── ProductsClient.tsx # 상품 목록 클라이언트
    │   │   └── ui/
    │   │       ├── Button.tsx       # 재사용 가능한 버튼
    │   │       ├── Input.tsx        # 재사용 가능한 인풋
    │   │       └── ProductCard.tsx  # 상품 카드
    │   ├── lib/
    │   │   ├── api.ts               # API 클라이언트
    │   │   └── helpers.ts           # 헬퍼 함수들
    │   └── store/
    │       ├── authStore.ts         # 인증 상태 관리
    │       └── cartStore.ts         # 장바구니 상태 관리
    └── package.json
```

---

## 🔌 API 엔드포인트

### 인증 (Authentication)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/signup` | 회원가입 | ❌ |
| POST | `/api/auth/login` | 로그인 | ❌ |

### 상품 (Products)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/products` | 모든 상품 조회 | ❌ |
| GET | `/api/products/:id` | 특정 상품 조회 | ❌ |
| GET | `/api/products/category/:category` | 카테고리별 상품 조회 | ❌ |

### 장바구니 (Cart)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/cart` | 장바구니 조회 | ✅ |
| POST | `/api/cart` | 장바구니에 상품 추가 | ✅ |
| PUT | `/api/cart` | 장바구니 상품 수량 변경 | ✅ |
| DELETE | `/api/cart/:productId` | 장바구니에서 상품 삭제 | ✅ |
| DELETE | `/api/cart` | 장바구니 비우기 | ✅ |

### 사용자 (User)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/users/me` | 내 프로필 조회 | ✅ |
| PUT | `/api/users/me` | 내 프로필 수정 | ✅ |

---

## 🗄️ 데이터베이스 스키마

### users 테이블

```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### products 테이블

```sql
CREATE TABLE products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image_url VARCHAR(500),
  stock INT DEFAULT 0,
  category VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### cart 테이블

```sql
CREATE TABLE cart (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_product (user_id, product_id)
);
```

---

## 🧪 테스트 방법

### 1. 회원가입 테스트

1. http://localhost:3000/signup 접속
2. 이름, 이메일, 비밀번호 입력
3. "회원가입" 버튼 클릭

### 2. 로그인 테스트

1. http://localhost:3000/login 접속
2. 등록한 이메일과 비밀번호 입력
3. "로그인" 버튼 클릭

### 3. 상품 둘러보기

1. 상단 네비게이션에서 "상품 목록" 클릭
2. 다양한 상품 카드 확인
3. "장바구니 담기" 버튼으로 상품 추가

### 4. 장바구니 관리

1. 상단 네비게이션에서 "장바구니" 클릭
2. 수량 조절 버튼 (+/-) 사용
3. 삭제 버튼(✕)으로 상품 제거

### 5. 프로필 수정

1. 상단 네비게이션에서 "마이페이지" 클릭
2. "프로필 수정" 버튼 클릭
3. 전화번호, 주소 등 수정
4. "저장" 버튼 클릭

---

## 🔐 보안 기능

- **비밀번호 암호화**: bcrypt를 사용한 해시화 (salt rounds: 10)
- **JWT 인증**: 1시간 유효한 토큰 기반 인증
- **Protected Routes**: 인증이 필요한 페이지 보호
- **환경 변수**: 민감한 정보는 .env 파일로 관리

---

## 🎨 UI/UX 특징

- **반응형 디자인**: 모바일, 태블릿, 데스크톱 지원
- **Tailwind CSS**: 유틸리티 우선 CSS 프레임워크
- **사용자 친화적**: 직관적인 네비게이션과 폼 검증
- **로딩 상태**: 모든 비동기 작업에 로딩 인디케이터
- **에러 처리**: 명확한 에러 메시지 표시

---

## 📝 추가 개발 아이디어

- [ ] 결제 시스템 통합
- [ ] 주문 내역 페이지
- [ ] 상품 검색 및 필터링
- [ ] 상품 리뷰 시스템
- [ ] 위시리스트 기능
- [ ] 관리자 페이지
- [ ] 이메일 인증
- [ ] 소셜 로그인 (Google, Kakao 등)
- [ ] 실시간 재고 알림
- [ ] 쿠폰/할인 시스템

---

## 🐛 문제 해결

### 백엔드가 시작되지 않는 경우

1. MySQL이 실행 중인지 확인
   ```bash
   brew services list | grep mysql
   ```

2. .env 파일의 DB 비밀번호 확인

3. MySQL 연결 테스트
   ```bash
   mysql -u root -p
   ```

### 프론트엔드에서 API 호출 실패

1. 백엔드가 3001 포트에서 실행 중인지 확인
2. CORS 설정 확인
3. 브라우저 콘솔에서 에러 메시지 확인

### 장바구니가 비어있는 경우

1. 로그인 상태 확인
2. localStorage에 토큰이 있는지 확인 (개발자 도구)
3. API 요청 헤더에 Authorization 토큰 포함 여부 확인

---

## 👥 기여

이 프로젝트는 학습 목적으로 만들어졌습니다. 개선 사항이나 버그 리포트는 언제나 환영합니다!

---

## 📄 라이선스

MIT License

---

## 📞 문의

프로젝트 관련 질문이나 피드백은 이슈로 남겨주세요.

**Happy Shopping! 🛍️**
