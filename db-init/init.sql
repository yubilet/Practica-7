CREATE DATABASE IF NOT EXISTS holadb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE holadb;

CREATE TABLE IF NOT EXISTS saludos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  mensaje VARCHAR(255) NOT NULL
);

INSERT INTO saludos (mensaje) VALUES ('¡Hola Mundo desde MySQL!');
