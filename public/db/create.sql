DROP DATABASE IF EXISTS VMP;
CREATE database VMP;
USE VMP;
CREATE Table users (
id INT auto_increment primary key,
name VARCHAR(100) not null,
email VARCHAR(100) not null unique
);
