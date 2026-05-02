-- --------------------------------------------------------
-- Clean import file for school_lms
-- --------------------------------------------------------

CREATE DATABASE IF NOT EXISTS `school_lms`;
USE `school_lms`;

-- --------------------------------------------------------
-- Table: teachers (create first due to FK in classes)
-- --------------------------------------------------------
DROP TABLE IF EXISTS `teachers`;
CREATE TABLE `teachers` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `subject_specialty` varchar(100) DEFAULT NULL,
  `role` varchar(20) DEFAULT 'teacher',
  `status` varchar(20) DEFAULT 'Active',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `teachers` VALUES
(1,'Mr. Anderson','anderson@school.edu','Mathematics','teacher','Active'),
(2,'Mrs. Sarah Connor','connor@school.edu','Physics','teacher','Active'),
(3,'Dr. Emily White','white@school.edu','Chemistry','teacher','Active');

-- --------------------------------------------------------
-- Table: classes
-- --------------------------------------------------------
DROP TABLE IF EXISTS `classes`;
CREATE TABLE `classes` (
  `id` int NOT NULL AUTO_INCREMENT,
  `class_name` varchar(50) NOT NULL,
  `room_number` varchar(20) DEFAULT NULL,
  `teacher_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `class_name` (`class_name`),
  KEY `teacher_id` (`teacher_id`),
  CONSTRAINT `classes_ibfk_1` FOREIGN KEY (`teacher_id`) REFERENCES `teachers` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `classes` VALUES
(1,'Grade 10-A','Rm-101',1),
(2,'Grade 10-B','Rm-102',2),
(3,'Grade 11-A','Rm-201',3);

-- --------------------------------------------------------
-- Table: students
-- --------------------------------------------------------
DROP TABLE IF EXISTS `students`;
CREATE TABLE `students` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `enrolled_class` varchar(50) DEFAULT NULL,
  `grade` varchar(20) DEFAULT NULL,
  `gpa` decimal(3,2) DEFAULT NULL,
  `status` varchar(20) DEFAULT 'Active',
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `students` VALUES
(1,'Alice Johnson','alice@school.edu','Grade 10-A','Grade 10',3.80,'Active'),
(2,'Bob Smith','bob@school.edu','Grade 10-A','Grade 10',3.20,'Active'),
(3,'Charlie Brown','charlie@school.edu',NULL,'Grade 11',2.90,'Active'),
(4,'David Lee','david@school.edu',NULL,'Grade 10',3.50,'Active'),
(5,'Eva Green','eva@school.edu','Grade 11-A','Grade 11',4.00,'Active');

-- --------------------------------------------------------
-- Table: users
-- --------------------------------------------------------
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` varchar(20) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `users` VALUES
(1,'admin@school.edu','admin123','principal','Principal Skinner'),
(2,'teacher@school.edu','teach123','teacher','Mrs. Krabappel');
