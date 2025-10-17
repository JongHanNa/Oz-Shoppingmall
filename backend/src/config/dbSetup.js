const mysql = require('mysql2/promise');

const setupDatabase = async () => {
  try {
    // Create connection without database
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD
    });

    console.log('📦 Connected to MySQL server');

    // Create database if not exists
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
    console.log(`✅ Database '${process.env.DB_NAME}' created or already exists`);

    // Use the database
    await connection.query(`USE ${process.env.DB_NAME}`);

    // Create users table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT PRIMARY KEY AUTO_INCREMENT,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        name VARCHAR(100) NOT NULL,
        phone VARCHAR(20),
        address TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Users table created');

    // Create products table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS products (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        price DECIMAL(10, 2) NOT NULL,
        image_url VARCHAR(500),
        stock INT DEFAULT 0,
        category VARCHAR(50),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Products table created');

    // Create cart table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS cart (
        id INT PRIMARY KEY AUTO_INCREMENT,
        user_id INT NOT NULL,
        product_id INT NOT NULL,
        quantity INT DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
        UNIQUE KEY unique_user_product (user_id, product_id)
      )
    `);
    console.log('✅ Cart table created');

    // Check if products table is empty
    const [products] = await connection.query('SELECT COUNT(*) as count FROM products');

    if (products[0].count === 0) {
      // Insert sample products
      await connection.query(`
        INSERT INTO products (name, description, price, image_url, stock, category) VALUES
        ('Premium 노트북', '고성능 프로세서와 대용량 메모리를 갖춘 프리미엄 노트북', 1299000, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500', 15, 'electronics'),
        ('무선 이어폰', '노이즈 캔슬링 기능이 탑재된 고음질 무선 이어폰', 189000, 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500', 50, 'electronics'),
        ('스마트 워치', '건강 관리와 알림 기능을 제공하는 스마트 워치', 349000, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', 30, 'electronics'),
        ('백팩', '튼튼하고 실용적인 데일리 백팩', 79000, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500', 25, 'fashion'),
        ('운동화', '편안한 착화감의 러닝 슈즈', 129000, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', 40, 'fashion'),
        ('텀블러', '보온/보냉 기능이 뛰어난 스테인리스 텀블러', 35000, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500', 100, 'lifestyle'),
        ('책상 램프', 'LED 조명으로 눈의 피로를 줄여주는 스탠드', 59000, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500', 35, 'lifestyle'),
        ('기계식 키보드', '타건감이 좋은 게이밍 키보드', 159000, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500', 20, 'electronics')
      `);
      console.log('✅ Sample products inserted');
    }

    await connection.end();
    console.log('🎉 Database setup completed successfully!\n');
  } catch (error) {
    console.error('❌ Database setup error:', error.message);
    throw error;
  }
};

module.exports = setupDatabase;
