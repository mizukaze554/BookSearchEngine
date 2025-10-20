CREATE DATABASE IF NOT EXISTS booksdb;
USE booksdb;

CREATE TABLE IF NOT EXISTS library (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  description TEXT,
  year INT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO library (title, author, description, year) VALUES
('To Kill a Mockingbird', 'Harper Lee', 'A novel about racial injustice in the Deep South.', 1960),
('1984', 'George Orwell', 'A dystopian novel set in a totalitarian society.', 1949),
('The Great Gatsby', 'F. Scott Fitzgerald', 'A story of wealth, love, and the American Dream.', 1925);

INSERT INTO users (name, email) VALUES
('Lin Htet', 'linhtetln67@gmail.com'),
('Mizui', 'lin@re-view.co.jp');
