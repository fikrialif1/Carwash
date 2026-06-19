-- Buat Database
CREATE DATABASE IF NOT EXISTS carwash_db;
USE carwash_db;

-- Tabel Users
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('customer', 'admin') DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabel Services
CREATE TABLE IF NOT EXISTS services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabel Bookings
CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  vehicle_type VARCHAR(50) NOT NULL,
  service_id INT,
  user_id INT,
  booking_date DATETIME NOT NULL,
  status ENUM('pending', 'confirmed', 'completed', 'cancelled') DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE SET NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Insert Sample Data
-- Admin User
INSERT INTO users (name, email, password, role) VALUES 
('Admin CarWash', 'admin@carwash.com', '$2a$10$YIj0UXdL5L1qb1Q7Kd.C8eFp3N.wJQ5X9Z0Z0Z0Z0Z0Z0Z0Z0Z0Z0', 'admin');

-- Sample Services
INSERT INTO services (name, description, price) VALUES 
('Cuci Standar', 'Paket cuci dasar untuk mobil Anda dengan hasil yang memuaskan', 50000),
('Cuci Premium', 'Paket lengkap dengan perawatan ekstra untuk hasil maksimal', 100000),
('Coating Kaca', 'Proteksi kaca dari hujan, debu, dan polusi udara', 75000),
('Detailing Interior', 'Pembersihan interior menyeluruh untuk kenyamanan berkendara', 150000),
('Pole Mobil', 'Penghalusan cat untuk hasil yang lebih berkilau', 120000),
('Paket Lengkap', 'Kombinasi semua layanan dengan harga paket khusus', 350000);

-- Sample Bookings
INSERT INTO bookings (customer_name, phone, vehicle_type, service_id, booking_date, status, notes) VALUES 
('Budi Santoso', '081234567890', 'mobil', 1, '2024-06-20 10:00:00', 'pending', 'Mobil warna putih'),
('Siti Nurhaliza', '081298765432', 'suv', 2, '2024-06-20 14:00:00', 'confirmed', 'Urgent');
