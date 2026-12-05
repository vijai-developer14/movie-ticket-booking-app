CREATE DATABASE bookmyshow

CREATE TABLE movies (
    movie_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    language VARCHAR(50),
    duration_mins INT,
    rating DECIMAL(3,1),
    release_date DATE
);