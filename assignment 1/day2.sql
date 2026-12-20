-- ASSIGNMENT - 1 (MYSQL)
-- Q1. Create database and select it

CREATE DATABASE mern_web_db;

USE mern_web_db;


-- Create departments table

CREATE TABLE departments (
    department_id INT PRIMARY KEY AUTO_INCREMENT,
    department_name VARCHAR(50) UNIQUE NOT NULL,
    location VARCHAR(50) NOT NULL
);


-- Create users table

CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15) UNIQUE,
    city VARCHAR(50) NOT NULL,
    role ENUM('ADMIN', 'STAFF') DEFAULT 'STAFF',
    is_active BOOLEAN DEFAULT TRUE,
    department_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (department_id)
    REFERENCES departments(department_id)
);

-- Q2. Insert records into both tables

-- Insert departments

INSERT INTO departments
(department_id, department_name, location)
VALUES
(1, 'IT', 'Pune'),
(2, 'HR', 'Mumbai'),
(3, 'Finance', 'Nashik'),
(4, 'Marketing', 'Nagpur'),
(5, 'Sales', 'Kolhapur');


-- Insert users

INSERT INTO users
(first_name, last_name, email, phone, city, role, department_id)
VALUES
('Rahul', 'Patil', 'rahul@example.com', '9000000001', 'Pune', 'ADMIN', 1),
('Priya', 'Sharma', 'priya@example.com', '9000000002', 'Mumbai', 'STAFF', 2),
('Amit', 'Deshmukh', 'amit@example.com', '9000000003', 'Pune', 'STAFF', 1),
('Sneha', 'Joshi', 'sneha@example.com', '9000000004', 'Nashik', 'STAFF', 3),
('Rohan', 'Shinde', 'rohan@example.com', '9000000005', 'Mumbai', 'ADMIN', 2),
('Neha', 'Pawar', 'neha@example.com', '9000000006', 'Pune', 'STAFF', 1),
('Akash', 'Kadam', 'akash@example.com', '9000000007', 'Nagpur', 'STAFF', 4),
('Pooja', 'Jadhav', 'pooja@example.com', '9000000008', 'Kolhapur', 'STAFF', 5),
('Aditya', 'More', 'aditya@example.com', '9000000009', 'Pune', 'STAFF', 1),
('Sakshi', 'Kulkarni', 'sakshi@example.com', '9000000010', 'Mumbai', 'ADMIN', 2);

-- Q3. Display all records from both tables

SELECT * FROM users;

SELECT * FROM departments;

-- Q4. Display first name, last name, email and phone

SELECT first_name, last_name, email, phone FROM users;

-- Q5. Display all users belonging to Pune

SELECT *
FROM users
WHERE city = 'Pune';


-- Q6. Display active STAFF members belonging to Pune

SELECT *
FROM users
WHERE city = 'Pune'
AND role = 'STAFF'
AND is_active = TRUE;

-- Q7. Display users belonging to Mumbai or Nashik

SELECT *
FROM users
WHERE city IN ('Mumbai', 'Nashik');

-- Q8. Display users in ascending order of first name

SELECT *
FROM users
ORDER BY first_name ASC;

-- Q9. Display five most recently added users based on ID

SELECT *
FROM users
ORDER BY id DESC
LIMIT 5;

-- Q10. Display first name, last name and department name

SELECT
    u.first_name,
    u.last_name,
    d.department_name
FROM users u
INNER JOIN departments d
ON u.department_id = d.department_id;

-- Q11. Display users working in IT department

SELECT
    u.first_name,
    u.last_name,
    u.email
FROM users u
INNER JOIN departments d
ON u.department_id = d.department_id
WHERE d.department_name = 'IT';

-- Q12. Display users working in departments located in Mumbai

SELECT
    u.first_name,
    u.last_name,
    d.location
FROM users u
INNER JOIN departments d
ON u.department_id = d.department_id
WHERE d.location = 'Mumbai';

-- Q13. Display ADMIN users with their departments

SELECT
    u.first_name,
    u.last_name,
    d.department_name
FROM users u
INNER JOIN departments d
ON u.department_id = d.department_id
WHERE u.role = 'ADMIN';

-- Q14. Display first name, last name, user city and department name of users belonging to Pune

SELECT
    u.first_name,
    u.last_name,
    u.city,
    d.department_name
FROM users u
INNER JOIN departments d
ON u.department_id = d.department_id
WHERE u.city = 'Pune';

-- Q15. Display all users with department names, sorted alphabetically by department name


SELECT
    u.*,
    d.department_name
FROM users u
INNER JOIN departments d
ON u.department_id = d.department_id
ORDER BY d.department_name ASC;