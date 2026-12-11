-- Optional: the Spring Boot app creates the database and table automatically
-- (createDatabaseIfNotExist=true + spring.jpa.hibernate.ddl-auto=update).
-- Use this script only if you prefer to set up MySQL manually.

CREATE DATABASE IF NOT EXISTS employee_db;
USE employee_db;

CREATE TABLE IF NOT EXISTS employees (
    id            BIGINT       NOT NULL AUTO_INCREMENT,
    first_name    VARCHAR(100) NOT NULL,
    last_name     VARCHAR(100) NOT NULL,
    email         VARCHAR(150) NOT NULL,
    phone         VARCHAR(20),
    department    VARCHAR(100) NOT NULL,
    job_title     VARCHAR(100) NOT NULL,
    salary        DOUBLE       NOT NULL,
    joining_date  DATE         NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uk_employees_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO employees (first_name, last_name, email, phone, department, job_title, salary, joining_date) VALUES
('Aarav', 'Sharma', 'aarav.sharma@example.com', '9876543210', 'Engineering',     'Software Engineer', 850000, '2023-04-10'),
('Priya', 'Verma',  'priya.verma@example.com',  '9876501234', 'Human Resources', 'HR Manager',        720000, '2022-08-01'),
('Rohan', 'Gupta',  'rohan.gupta@example.com',  '9812345678', 'Finance',         'Accountant',        600000, '2024-01-15'),
('Sneha', 'Iyer',   'sneha.iyer@example.com',   '9900112233', 'Marketing',       'Marketing Lead',    780000, '2021-11-22');
