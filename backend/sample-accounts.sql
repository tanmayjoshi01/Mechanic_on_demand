-- Sample Accounts for Mechanic On Demand Project
-- Run this after starting your Spring Boot application

USE mechanicondemand;

-- Sample Admin Account
INSERT INTO users (name, email, password, role, created_at, is_enabled) 
VALUES ('Admin User', 'admin@mechanic.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', 'ADMIN', NOW(), true);

-- Sample Customer Accounts
INSERT INTO users (name, email, password, role, created_at, is_enabled) 
VALUES 
('John Smith', 'john.customer@email.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', 'CUSTOMER', NOW(), true),
('Sarah Johnson', 'sarah.customer@email.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', 'CUSTOMER', NOW(), true),
('Mike Wilson', 'mike.customer@email.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', 'CUSTOMER', NOW(), true);

-- Sample Mechanic Accounts
INSERT INTO users (name, email, password, role, created_at, is_enabled) 
VALUES 
('David Mechanic', 'david.mechanic@email.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', 'MECHANIC', NOW(), true),
('Lisa Auto', 'lisa.mechanic@email.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', 'MECHANIC', NOW(), true),
('Tom Repair', 'tom.mechanic@email.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', 'MECHANIC', NOW(), true);

-- Sample Bookings
INSERT INTO booking (customer_id, mechanic_id, service_type, description, status, created_at) 
VALUES 
(2, 5, 'Oil Change', 'Regular oil change service', 'PENDING', NOW()),
(3, 6, 'Brake Repair', 'Front brake pads replacement', 'ACCEPTED', NOW()),
(4, 7, 'Engine Check', 'Engine diagnostic and tune-up', 'IN_PROGRESS', NOW());

-- View all users
SELECT id, name, email, role, created_at, is_enabled FROM users ORDER BY role, name;

-- View all bookings
SELECT b.id, c.name as customer_name, m.name as mechanic_name, 
       b.service_type, b.status, b.created_at 
FROM booking b 
JOIN users c ON b.customer_id = c.id 
JOIN users m ON b.mechanic_id = m.id 
ORDER BY b.created_at DESC;




