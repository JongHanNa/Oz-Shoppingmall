# Shopping Mall Backend

Express.js backend for the shopping mall application.

## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment Variables
Edit `.env` file and update with your MySQL credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password  # Update this!
DB_NAME=shopping_mall
JWT_SECRET=your_super_secret_key_change_this_in_production
PORT=3001
```

### 3. Start MySQL
Make sure MySQL is running:
```bash
# macOS
brew services start mysql

# Or check if already running
brew services list | grep mysql
```

### 4. Run the Server
The database will be automatically created and populated with sample data on first run:
```bash
npm run dev
```

Server will start on http://localhost:3001

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/category/:category` - Get products by category

### Cart (Protected)
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart` - Update cart item quantity
- `DELETE /api/cart/:productId` - Remove item from cart
- `DELETE /api/cart` - Clear cart

### User (Protected)
- `GET /api/users/me` - Get user profile
- `PUT /api/users/me` - Update user profile

## Testing with Postman

### 1. Signup
```
POST http://localhost:3001/api/auth/signup
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@test.com",
  "password": "123456"
}
```

### 2. Login
```
POST http://localhost:3001/api/auth/login
Content-Type: application/json

{
  "email": "test@test.com",
  "password": "123456"
}
```

Copy the token from the response and use it for protected routes:
```
Authorization: Bearer <your-token-here>
```
