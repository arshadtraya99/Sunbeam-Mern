create DATABASE if not EXISTS mern_web_db;

use mern_web_db;

create table if not EXISTS Departments(
    dept_id int PRIMARY KEY AUTO_INCREMENT,
    location VARCHAR(50) not null,
    dept_name VARCHAR(50) UNIQUE not NULL
);


create table if not EXISTS User (
    id int PRIMARY key AUTO_INCREMENT,
    first_name varchar(50) not null,
    last_name VARCHAR(50) not null,
    email varchar(50) unique not null,
    phone varchar(10) unique,
    city varchar(50) not null,
    role ENUM('Admin' , 'Staff') DEFAULT 'staff',
    is_active BOOLEAN DEFAULT true,
    dept_id int ,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(dept_id) REFERENCES Departments(dept_id)
);


INSERT INTO departments (dept_id, dept_name, location) VALUES
(1, 'IT', 'Pune'),
(2, 'HR', 'Mumbai'),
(3, 'Finance', 'Nashik'),
(4, 'Marketing', 'Nagpur'),
(5, 'Sales', 'Kolhapur');


INSERT INTO user (first_name, last_name, email, phone, city, role, dept_id) VALUES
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




-- Display all records from both the users and departments tables.
select * from Departments;
SELECT * from user;

-- Q4. Display only the first name, last name, email and phone number of all users.
select first_name , last_name , email , phone from user;

-- Q5. Display all users belonging to Pune.
select * from user 
where city = 'pune';

-- Q7. Display all users belonging to either Mumbai or Nashik.
select * from user 
where city like 'mumbai' or city like 'nashik';

-- Q8. Display all users in ascending order of their first name.
select * from User
ORDER BY first_name;

-- Q9. Display the five most recently added users based on their ID.
select * from user 
order by id 
limit 5;

-- Q10. Display the first name, last name and department name of all users along with their respective
-- departments.

select u.first_name , u.last_name , d.dept_name 
from user u
join departments d 
on u.dept_id = d.dept_id; 

-- Q11. Display the first name, last name and email of all users working in the IT department.

select u.first_name , u.last_name , d.dept_name 
from user u
join departments d 
on u.dept_id = d.dept_id
where dept_name = 'IT';

-- Q12. Display the first name, last name and department location of all users working in departments located in Mumbai.
select u.first_name , u.last_name , d.dept_name 
from user u
join departments d 
on u.dept_id = d.dept_id
where location = 'Mumbai';

-- Q13. Display the first name, last name and department name of all users having the ADMIN role along with their respective departments.
select u.first_name , u.last_name , d.dept_name 
from user u
join departments d 
on u.dept_id = d.dept_id
where role = 'Admin';

-- Q14. Display the first name, last name, user city and department name of all users belonging to Pune.
select u.first_name , u.last_name , u.city ,d.dept_name 
from user u
join departments d 
on u.dept_id = d.dept_id
where role = 'Admin';

-- Q15. Display all users along with their department names, sorted alphabetically by department name.
select u.* , d.dept_name 
from user u
join departments d 
on u.dept_id = d.dept_id
ORDER BY dept_name;


