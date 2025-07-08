-- Create booking_status table
CREATE TABLE IF NOT EXISTS `booking_status` (
  `status_id` int(11) NOT NULL AUTO_INCREMENT,
  `status_name` varchar(50) NOT NULL,
  `status_description` text,
  `color` varchar(20) DEFAULT '#666666',
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`status_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert default booking statuses
INSERT INTO `booking_status` (`status_name`, `status_description`, `color`) VALUES
('pending', 'รอการยืนยัน', '#FFA500'),
('confirmed', 'ยืนยันแล้ว', '#28A745'),
('completed', 'เสร็จสิ้น', '#17A2B8'),
('cancelled', 'ยกเลิก', '#DC3545'),
('in_progress', 'กำลังดำเนินการ', '#007BFF');

-- Create booking_payments table
CREATE TABLE IF NOT EXISTS `booking_payments` (
  `payment_id` int(11) NOT NULL AUTO_INCREMENT,
  `booking_id` int(11) NOT NULL,
  `payment_method` enum('credit_card','bank_transfer','promptpay','cash') NOT NULL,
  `payment_amount` decimal(10,2) NOT NULL,
  `payment_status` enum('pending','paid','failed','refunded') DEFAULT 'pending',
  `transaction_id` varchar(100),
  `payment_date` datetime,
  `notes` text,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`payment_id`),
  KEY `fk_booking_payment` (`booking_id`),
  CONSTRAINT `fk_booking_payment` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`booking_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Create booking_addons table
CREATE TABLE IF NOT EXISTS `booking_addons` (
  `addon_id` int(11) NOT NULL AUTO_INCREMENT,
  `booking_id` int(11) NOT NULL,
  `addon_type` varchar(50) NOT NULL,
  `addon_name` varchar(100) NOT NULL,
  `addon_price` decimal(10,2) NOT NULL,
  `quantity` int(11) DEFAULT 1,
  `total_price` decimal(10,2) NOT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`addon_id`),
  KEY `fk_booking_addon` (`booking_id`),
  CONSTRAINT `fk_booking_addon` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`booking_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Create promotions table
CREATE TABLE IF NOT EXISTS `promotions` (
  `promotion_id` int(11) NOT NULL AUTO_INCREMENT,
  `code` varchar(20) NOT NULL UNIQUE,
  `name` varchar(100) NOT NULL,
  `description` text,
  `discount_type` enum('percentage','fixed') NOT NULL,
  `discount_value` decimal(10,2) NOT NULL,
  `min_amount` decimal(10,2) DEFAULT 0,
  `max_discount` decimal(10,2),
  `usage_limit` int(11) DEFAULT NULL,
  `used_count` int(11) DEFAULT 0,
  `start_date` date NOT NULL,
  `expiry_date` date NOT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`promotion_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert sample promotions
INSERT INTO `promotions` (`code`, `name`, `description`, `discount_type`, `discount_value`, `min_amount`, `max_discount`, `usage_limit`, `start_date`, `expiry_date`) VALUES
('SAVE10', 'ส่วนลด 10%', 'ส่วนลด 10% สำหรับการจองรถ', 'percentage', 10.00, 1000.00, 500.00, 100, '2024-01-01', '2024-12-31'),
('SAVE20', 'ส่วนลด 20%', 'ส่วนลด 20% สำหรับการจองรถ', 'percentage', 20.00, 2000.00, 1000.00, 50, '2024-01-01', '2024-12-31'),
('NEWUSER', 'ส่วนลดสำหรับลูกค้าใหม่', 'ส่วนลด 500 บาทสำหรับลูกค้าใหม่', 'fixed', 500.00, 1000.00, 500.00, 200, '2024-01-01', '2024-12-31');

-- Create booking_promotions table (for tracking which promotions were used)
CREATE TABLE IF NOT EXISTS `booking_promotions` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `booking_id` int(11) NOT NULL,
  `promotion_id` int(11) NOT NULL,
  `discount_amount` decimal(10,2) NOT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_booking_promotion_booking` (`booking_id`),
  KEY `fk_booking_promotion_promotion` (`promotion_id`),
  CONSTRAINT `fk_booking_promotion_booking` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`booking_id`) ON DELETE CASCADE,
  CONSTRAINT `fk_booking_promotion_promotion` FOREIGN KEY (`promotion_id`) REFERENCES `promotions` (`promotion_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Add booking_code column to bookings table if not exists
ALTER TABLE `bookings` ADD COLUMN IF NOT EXISTS `booking_code` varchar(11) NOT NULL AFTER `booking_id`;

-- Add unique index on booking_code
ALTER TABLE `bookings` ADD UNIQUE INDEX IF NOT EXISTS `idx_booking_code` (`booking_code`);

-- Update existing bookings with booking codes if they don't have one
UPDATE `bookings` SET `booking_code` = CONCAT('BK', LPAD(booking_id, 6, '0')) WHERE `booking_code` IS NULL OR `booking_code` = ''; 