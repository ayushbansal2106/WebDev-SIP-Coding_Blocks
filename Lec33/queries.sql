-- Lec 33 - SQL CRUD Queries

-- ===== 1: CREATE TABLE =====

CREATE TABLE students (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    age INT,
    course VARCHAR(50),
    marks INT DEFAULT 0,
    city VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE courses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    duration VARCHAR(20),
    fee INT
);


-- ===== 2: INSERT - Add data =====

-- insert one row
INSERT INTO students (name, age, course, marks, city)
VALUES ('Ayush', 20, 'B.Tech CSE', 85, 'Chandigarh');

-- insert multiple rows
INSERT INTO students (name, age, course, marks, city)
VALUES
    ('Priya', 22, 'MCA', 92, 'Delhi'),
    ('Rahul', 21, 'BCA', 67, 'Mumbai'),
    ('Neha', 20, 'B.Tech CSE', 78, 'Chandigarh'),
    ('Amit', 23, 'MCA', 45, 'Pune');

-- insert into courses table
INSERT INTO courses (name, duration, fee)
VALUES
    ('B.Tech CSE', '4 Years', 120000),
    ('BCA', '3 Years', 80000),
    ('MCA', '2 Years', 90000);


-- ===== 3: SELECT - Read data =====

-- get all students
SELECT * FROM students;

-- get only name and marks
SELECT name, marks FROM students;

-- get students from Chandigarh
SELECT * FROM students WHERE city = 'Chandigarh';

-- get students with marks above 70
SELECT * FROM students WHERE marks > 70;

-- get students in B.Tech CSE with marks above 60
SELECT * FROM students
WHERE course = 'B.Tech CSE' AND marks > 60;

-- sort by marks (highest first)
SELECT * FROM students ORDER BY marks DESC;

-- get top 3 students
SELECT * FROM students ORDER BY marks DESC LIMIT 3;

-- count students
SELECT COUNT(*) AS total_students FROM students;

-- average marks
SELECT AVG(marks) AS average_marks FROM students;

-- count students per course
SELECT course, COUNT(*) AS count
FROM students
GROUP BY course;


-- ===== 4: UPDATE - Modify data =====

-- update one student's marks
UPDATE students SET marks = 55 WHERE name = 'Amit';

-- update city
UPDATE students SET city = 'Bangalore' WHERE name = 'Rahul';

-- increase all marks by 5
UPDATE students SET marks = marks + 5;


-- ===== 5: DELETE - Remove data =====

-- delete one student
DELETE FROM students WHERE name = 'Amit';

-- delete students with marks below 50
DELETE FROM students WHERE marks < 50;


-- ===== 6: JOIN - Combine tables =====

-- inner join to get student with course details
SELECT s.name, s.marks, c.name AS course_name, c.fee
FROM students s
INNER JOIN courses c ON s.course = c.name;


-- ===== 7: Other useful queries =====

-- search with LIKE (pattern matching)
SELECT * FROM students WHERE name LIKE 'A%';

-- IN operator
SELECT * FROM students WHERE city IN ('Delhi', 'Mumbai', 'Chandigarh');

-- BETWEEN
SELECT * FROM students WHERE marks BETWEEN 60 AND 90;

-- alias
SELECT name AS student_name, marks AS score FROM students;
