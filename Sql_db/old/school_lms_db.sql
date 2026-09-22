-- --------------------------------------------------------
-- Clean import file for school_lms_db
-- --------------------------------------------------------

CREATE DATABASE IF NOT EXISTS `school_lms_db`;
USE `school_lms_db`;

-- --------------------------------------------------------
-- Table: activity_logs
-- --------------------------------------------------------
DROP TABLE IF EXISTS `activity_logs`;
CREATE TABLE `activity_logs` (
  `id` int NOT NULL AUTO_INCREMENT,
  `type` enum('placement','timetable','faculty','system') NOT NULL,
  `message` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `activity_logs` VALUES
(1,'placement','Completed student placement for Grade 10-B','2026-02-09 20:15:58'),
(2,'timetable','Updated timetable for Science section','2026-02-09 19:25:58'),
(3,'faculty','New teacher onboarded: Ms. Sarah Williams','2026-02-09 18:25:58'),
(4,'placement','Completed student placement for Grade 10-B','2026-02-09 20:16:57'),
(5,'timetable','Updated timetable for Science section','2026-02-09 19:26:57'),
(6,'faculty','New teacher onboarded: Ms. Sarah Williams','2026-02-09 18:26:57');

-- --------------------------------------------------------
-- Table: teachers (create before classes & attendance due to FK)
-- --------------------------------------------------------
DROP TABLE IF EXISTS `teachers`;
CREATE TABLE `teachers` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `subject_specialty` varchar(100) DEFAULT NULL,
  `assigned_class` varchar(50) DEFAULT NULL,
  `employment_type` enum('Full-Time','Part-Time') DEFAULT 'Full-Time',
  `status` enum('Active','On Leave') DEFAULT 'Active',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `teachers` VALUES
(1,'Mr. Robert Chen','robert@school.edu','Mathematics','Grade 11-A','Full-Time','Active'),
(2,'Ms. Sarah Williams','sarah@school.edu','Science','Grade 10-B','Full-Time','Active'),
(3,'Mr. James Smith','james@school.edu','History','Grade 12-A','Part-Time','Active'),
(5,'Dr. asdw','awda@gmail.com','Physics',NULL,'Full-Time','Active'),
(7,'John aDoe','jasohn@school.edu','wdawd',NULL,'Full-Time','Active'),
(8,'miyuru','miawdyuru@gmail.com','Physics',NULL,'Full-Time','Active');

-- --------------------------------------------------------
-- Table: classes
-- --------------------------------------------------------
DROP TABLE IF EXISTS `classes`;
CREATE TABLE `classes` (
  `id` int NOT NULL AUTO_INCREMENT,
  `class_name` varchar(20) NOT NULL,
  `homeroom_teacher_id` int DEFAULT NULL,
  `room_number` varchar(10) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `class_name` (`class_name`),
  KEY `homeroom_teacher_id` (`homeroom_teacher_id`),
  CONSTRAINT `classes_ibfk_1` FOREIGN KEY (`homeroom_teacher_id`) REFERENCES `teachers` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `classes` VALUES
(1,'Grade 10-A',1,'Rm-101'),
(3,'Grade 10',3,'10'),
(7,'Grade 11 - A',NULL,'Rm 204');

-- --------------------------------------------------------
-- Table: students
-- --------------------------------------------------------
DROP TABLE IF EXISTS `students`;
CREATE TABLE `students` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `enrolled_class` varchar(50) DEFAULT NULL,
  `status` enum('active','inactive','pending') DEFAULT 'active',
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `students` VALUES
(1,'John Doe','john@school.edu','Grade 10','active'),
(2,'Malindu','malindu@gmail.com','Grade 11 - A','active'),
(3,'miyuru','miyuru@gmail.com','Grade 11 - A','active'),
(4,'A','a@gmail.com','Grade 10-A','active'),
(5,'awdwda','adwad@gmail.com','Grade 10-A','active'),
(6,'adawd','qweqwe@gmail.com','Grade 10-A','active'),
(7,'hoe','hoe@gmail.com','Grade 10-A','active'),
(8,'aw','wddw@gmail.com','Grade 10-A','active'),
(9,'asdad','dassd@gmail.com','Grade 10-A','active');

-- --------------------------------------------------------
-- Table: attendance
-- --------------------------------------------------------
DROP TABLE IF EXISTS `attendance`;
CREATE TABLE `attendance` (
  `id` int NOT NULL AUTO_INCREMENT,
  `student_id` int NOT NULL,
  `date` date NOT NULL,
  `status` enum('present','absent','late') NOT NULL,
  `recorded_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_attendance` (`student_id`,`date`),
  CONSTRAINT `attendance_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `attendance` VALUES
(1,1,'2026-02-10','present','2026-02-09 20:21:59'),
(2,2,'2026-02-10','present','2026-02-09 20:21:59'),
(37,3,'2026-02-10','present','2026-02-10 09:33:05'),
(63,5,'2026-02-10','present','2026-02-10 11:19:18'),
(64,7,'2026-02-10','absent','2026-02-10 11:19:18'),
(65,9,'2026-02-10','absent','2026-02-10 11:19:19'),
(68,4,'2026-02-10','present','2026-02-10 11:19:54'),
(72,6,'2026-02-10','absent','2026-02-10 11:58:24'),
(74,8,'2026-02-10','absent','2026-02-10 11:58:27');

-- --------------------------------------------------------
-- Table: school_settings
-- --------------------------------------------------------
DROP TABLE IF EXISTS `school_settings`;
CREATE TABLE `school_settings` (
  `id` int NOT NULL,
  `academic_year` varchar(20) DEFAULT NULL,
  `start_date` varchar(20) DEFAULT NULL,
  `end_date` varchar(20) DEFAULT NULL,
  `total_working_days` int DEFAULT NULL,
  `holidays` int DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `school_settings` VALUES
(1,'2025-2026','Aug 15, 2025','June 30, 2026',210,35);

-- --------------------------------------------------------
-- Table: student_focus_areas
-- --------------------------------------------------------
DROP TABLE IF EXISTS `student_focus_areas`;
CREATE TABLE `student_focus_areas` (
  `id` int NOT NULL AUTO_INCREMENT,
  `student_id` int DEFAULT NULL,
  `topic` varchar(100) DEFAULT NULL,
  `confidence` enum('low','medium','high') DEFAULT NULL,
  `priority` enum('low','medium','high') DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `student_id` (`student_id`),
  CONSTRAINT `student_focus_areas_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `student_focus_areas` VALUES
(1,1,'Calculus - Integration','low','high'),
(2,1,'Essay Structure','medium','high'),
(3,1,'Organic Chemistry','medium','medium');

-- --------------------------------------------------------
-- Table: student_gpa_history
-- --------------------------------------------------------
DROP TABLE IF EXISTS `student_gpa_history`;
CREATE TABLE `student_gpa_history` (
  `id` int NOT NULL AUTO_INCREMENT,
  `student_id` int DEFAULT NULL,
  `semester` varchar(50) DEFAULT NULL,
  `gpa` decimal(3,2) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `student_id` (`student_id`),
  CONSTRAINT `student_gpa_history_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `student_gpa_history` VALUES
(1,1,'Fall 2024',3.20),
(2,1,'Spring 2025',3.50),
(3,1,'Summer 2025',3.70),
(4,1,'Fall 2025',3.90);

-- --------------------------------------------------------
-- Table: student_subjects
-- --------------------------------------------------------
DROP TABLE IF EXISTS `student_subjects`;
CREATE TABLE `student_subjects` (
  `id` int NOT NULL AUTO_INCREMENT,
  `student_id` int DEFAULT NULL,
  `subject` varchar(50) DEFAULT NULL,
  `score` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `student_id` (`student_id`),
  CONSTRAINT `student_subjects_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `student_subjects` VALUES
(1,1,'Math',85),
(2,1,'Science',92),
(3,1,'English',78),
(4,1,'History',88),
(5,1,'Art',95),
(6,1,'PE',82);

-- --------------------------------------------------------
-- Table: timetables
-- --------------------------------------------------------
DROP TABLE IF EXISTS `timetables`;
CREATE TABLE `timetables` (
  `id` int NOT NULL AUTO_INCREMENT,
  `class_id` int DEFAULT NULL,
  `day_of_week` enum('Monday','Tuesday','Wednesday','Thursday','Friday') DEFAULT NULL,
  `period_number` int DEFAULT NULL,
  `subject` varchar(50) DEFAULT NULL,
  `teacher_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `class_id` (`class_id`),
  KEY `teacher_id` (`teacher_id`),
  CONSTRAINT `timetables_ibfk_1` FOREIGN KEY (`class_id`) REFERENCES `classes` (`id`) ON DELETE CASCADE,
  CONSTRAINT `timetables_ibfk_2` FOREIGN KEY (`teacher_id`) REFERENCES `teachers` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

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
(2,'teacher@school.edu','teach123','teacher','Mrs. Krabappel'),
(5,'abc@abc.com','123','admin','abc');
