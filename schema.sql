-- Create Database
CREATE DATABASE IF NOT EXISTS user_management_db;
USE user_management_db;

-- Table: status
CREATE TABLE IF NOT EXISTS status (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL
);

-- Table: leads
CREATE TABLE IF NOT EXISTS leads (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    phone VARCHAR(20),
    status_id INT,
    FOREIGN KEY (status_id) REFERENCES status(id)
);

-- Initial Data
INSERT IGNORE INTO status (id, name) VALUES (1, 'New'), (2, 'Contacted'), (3, 'Qualified'), (4, 'Lost');

-- Stored Procedures

-- 1. Get All Leads
DELIMITER //
CREATE PROCEDURE get_leads()
BEGIN
    SELECT l.*, s.name AS status_name 
    FROM leads l
    LEFT JOIN status s ON l.status_id = s.id;
END //
DELIMITER ;

-- 2. Get All Statuses
DELIMITER //
CREATE PROCEDURE get_status()
BEGIN
    SELECT * FROM status;
END //
DELIMITER ;

-- 3. Save Lead (Insert or Update)
DELIMITER //
CREATE PROCEDURE save_lead(
    IN p_id INT,
    IN p_name VARCHAR(100),
    IN p_email VARCHAR(100),
    IN p_phone VARCHAR(20),
    IN p_status_id INT
)
BEGIN
    IF p_id IS NULL OR p_id = 0 THEN
        INSERT INTO leads (name, email, phone, status_id)
        VALUES (p_name, p_email, p_phone, p_status_id);
    ELSE
        UPDATE leads 
        SET name = p_name, email = p_email, phone = p_phone, status_id = p_status_id
        WHERE id = p_id;
    END IF;
END //
DELIMITER ;

-- 4. Delete Lead
DELIMITER //
CREATE PROCEDURE delete_lead(IN p_id INT)
BEGIN
    DELETE FROM leads WHERE id = p_id;
END //
DELIMITER ;
