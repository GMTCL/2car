-- Table structure for table `users`
CREATE TABLE `users` (
  `user_id` int(11) NOT NULL AUTO_INCREMENT,
  `first_name` varchar(255) NOT NULL,
  `last_name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `phone` varchar(15) DEFAULT NULL,
  `profile_image` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

-- Add sample users (password is "password123" hashed with bcrypt)
INSERT INTO `users` (`first_name`, `last_name`, `email`, `password`, `phone`, `is_active`) VALUES
('สมชาย', 'ใจดี', 'somchai@example.com', '$2a$10$eCc5PSNerz5DgqQ34NjWFu6e9zR1ypf7Qg1ZefcCM1fCUIRy9Rpcy', '0891234567', 1),
('วิสาลี', 'มีสุข', 'visalee@example.com', '$2a$10$eCc5PSNerz5DgqQ34NjWFu6e9zR1ypf7Qg1ZefcCM1fCUIRy9Rpcy', '0851234567', 1); 