DROP TABLE IF EXISTS students;
DROP TABLE IF EXISTS streams;
DROP TABLE IF EXISTS colleges;

CREATE TABLE colleges (
    id INT PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);

CREATE TABLE streams (
    id INT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    college_id INT NOT NULL,
    FOREIGN KEY (college_id) REFERENCES colleges (id) ON DELETE CASCADE
);

CREATE TABLE students (
    id INT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    age INT NOT NULL,
    email VARCHAR(255) NOT NULL,
    gpa NUMERIC(3, 2) NOT NULL,
    graduation_year INT NOT NULL,
    stream_id INT NOT NULL,
    FOREIGN KEY (stream_id) REFERENCES streams (id) ON DELETE CASCADE
);
