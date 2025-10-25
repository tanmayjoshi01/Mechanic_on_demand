-- Sample Data for Mechanic On Demand Project
-- Run this in MySQL Command Line Client

USE mechanicondemand;

-- Insert sample users
INSERT INTO users (name, email, password, role, created_at, is_enabled) VALUES 
('Admin User', 'admin@mechanic.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', 'ADMIN', NOW(), true),
('John Customer', 'john@email.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', 'CUSTOMER', NOW(), true),
('Sarah Customer', 'sarah@email.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', 'CUSTOMER', NOW(), true),
('David Mechanic', 'david@mechanic.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', 'MECHANIC', NOW(), true),
('Lisa Mechanic', 'lisa@mechanic.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', 'MECHANIC', NOW(), true);

-- Insert sample bookings
INSERT INTO bookings (customer_id, mechanic_id, service_type, issue_description, customer_address, customer_phone, scheduled_date, estimated_duration, status, created_at) VALUES 
(2, 4, 'Oil Change', 'Regular oil change service needed', '123 Main St, City', '555-0101', '2025-01-15 10:00:00', 30, 'PENDING', NOW()),
(3, 5, 'Brake Repair', 'Front brake pads making noise', '456 Oak Ave, City', '555-0102', '2025-01-16 14:00:00', 120, 'ACCEPTED', NOW()),
(2, 5, 'Engine Diagnostic', 'Car wont start in the morning', '123 Main St, City', '555-0101', '2025-01-17 09:00:00', 60, 'ON_THE_WAY', NOW());

-- View all users
SELECT id, name, email, role, created_at FROM users ORDER BY role, name;

-- View all bookings with user names
SELECT b.id, c.name as customer_name, m.name as mechanic_name, 
       b.service_type, b.status, b.scheduled_date, b.total_cost
FROM bookings b 
JOIN users c ON b.customer_id = c.id 
JOIN users m ON b.mechanic_id = m.id 
ORDER BY b.created_at DESC;




