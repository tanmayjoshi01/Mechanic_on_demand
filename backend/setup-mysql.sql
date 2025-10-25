-- MySQL Setup Script for Mechanic On Demand Project
-- Run this script to create the database and user

-- Create database
CREATE DATABASE IF NOT EXISTS mechanicondemand CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create user (adjust username and password as needed)
CREATE USER IF NOT EXISTS 'mechanicuser'@'localhost' IDENTIFIED BY 'mechanicpass';

-- Grant privileges
GRANT ALL PRIVILEGES ON mechanicondemand.* TO 'mechanicuser'@'localhost';

-- Flush privileges
FLUSH PRIVILEGES;

-- Use the database
USE mechanicondemand;

-- Show tables (will be created by Hibernate)
SHOW TABLES;
