
CREATE DATABASE IF NOT EXISTS attendance_tracker;

USE attendance_tracker;

CREATE TABLE IF NOT EXISTS Attendance (
  id INT AUTO_INCREMENT PRIMARY KEY,
  employeeName VARCHAR(255) NOT NULL,
  employeeID VARCHAR(50) NOT NULL,
  date DATE NOT NULL,
  status ENUM('Present', 'Absent') NOT NULL
);
