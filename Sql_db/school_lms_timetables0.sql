-- MySQL dump 10.13  Distrib 8.0.44, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: school_lms
-- ------------------------------------------------------
-- Server version	8.0.44

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `timetables`
--

DROP TABLE IF EXISTS `timetables`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `timetables` (
  `id` int NOT NULL AUTO_INCREMENT,
  `section_name` varchar(50) NOT NULL,
  `day_of_week` varchar(20) NOT NULL,
  `start_time` varchar(20) NOT NULL,
  `class_id` varchar(100) DEFAULT NULL,
  `subject` varchar(100) DEFAULT NULL,
  `teacher_id` int DEFAULT NULL,
  `room_number` varchar(50) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `teacher_id` (`teacher_id`),
  CONSTRAINT `timetables_ibfk_1` FOREIGN KEY (`teacher_id`) REFERENCES `teachers` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=757 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `timetables`
--

LOCK TABLES `timetables` WRITE;
/*!40000 ALTER TABLE `timetables` DISABLE KEYS */;
INSERT INTO `timetables` VALUES (703,'11 - A','Monday','08:25','mathematics-11 - a','Mathematics',16,'Room-11 - A','2026-09-20 21:27:44'),(704,'11 - A','Monday','09:45','physics-11 - a','Physics',19,'Room-11 - A','2026-09-20 21:27:44'),(705,'11 - A','Monday','10:25','mathematics-11 - a','Mathematics',16,'Room-11 - A','2026-09-20 21:27:44'),(706,'11 - A','Monday','11:30','chemistry-11 - a','Chemistry',10,'Room-11 - A','2026-09-20 21:27:44'),(707,'11 - A','Monday','12:10','physics-11 - a','Physics',19,'Room-11 - A','2026-09-20 21:27:44'),(708,'11 - A','Tuesday','07:45','physics-11 - a','Physics',19,'Room-11 - A','2026-09-20 21:27:44'),(709,'11 - A','Tuesday','09:05','mathematics-11 - a','Mathematics',16,'Room-11 - A','2026-09-20 21:27:44'),(710,'11 - A','Tuesday','11:05','chemistry-11 - a','Chemistry',10,'Room-11 - A','2026-09-20 21:27:44'),(711,'11 - A','Tuesday','11:30','mathematics-11 - a','Mathematics',16,'Room-11 - A','2026-09-20 21:27:44'),(712,'11 - A','Tuesday','12:10','chemistry-11 - a','Chemistry',10,'Room-11 - A','2026-09-20 21:27:44'),(713,'11 - A','Wednesday','07:45','mathematics-11 - a','Mathematics',16,'Room-11 - A','2026-09-20 21:27:44'),(714,'11 - A','Wednesday','08:25','mathematics-11 - a','Mathematics',16,'Room-11 - A','2026-09-20 21:27:44'),(715,'11 - A','Wednesday','11:05','chemistry-11 - a','Chemistry',10,'Room-11 - A','2026-09-20 21:27:44'),(716,'11 - A','Wednesday','11:30','chemistry-11 - a','Chemistry',10,'Room-11 - A','2026-09-20 21:27:44'),(717,'11 - A','Thursday','09:45','physics-11 - a','Physics',19,'Room-11 - A','2026-09-20 21:27:44'),(718,'11 - A','Thursday','11:05','physics-11 - a','Physics',19,'Room-11 - A','2026-09-20 21:27:44'),(719,'11 - A','Friday','10:25','chemistry-11 - a','Chemistry',10,'Room-11 - A','2026-09-20 21:27:44'),(720,'11 - A','Friday','12:50','physics-11 - a','Physics',19,'Room-11 - A','2026-09-20 21:27:44'),(721,'10-A','Monday','08:25','physics-10-a','Physics',19,'Room-10-A','2026-09-20 21:27:44'),(722,'10-A','Monday','10:25','chemistry-10-a','Chemistry',10,'Room-10-A','2026-09-20 21:27:44'),(723,'10-A','Tuesday','07:45','mathematics-10-a','Mathematics',16,'Room-10-A','2026-09-20 21:27:44'),(724,'10-A','Tuesday','08:25','chemistry-10-a','Chemistry',10,'Room-10-A','2026-09-20 21:27:44'),(725,'10-A','Tuesday','12:10','mathematics-10-a','Mathematics',16,'Room-10-A','2026-09-20 21:27:44'),(726,'10-A','Wednesday','08:25','chemistry-10-a','Chemistry',10,'Room-10-A','2026-09-20 21:27:44'),(727,'10-A','Wednesday','09:05','chemistry-10-a','Chemistry',10,'Room-10-A','2026-09-20 21:27:44'),(728,'10-A','Wednesday','09:45','physics-10-a','Physics',19,'Room-10-A','2026-09-20 21:27:44'),(729,'10-A','Wednesday','12:50','physics-10-a','Physics',19,'Room-10-A','2026-09-20 21:27:44'),(730,'10-A','Thursday','07:45','chemistry-10-a','Chemistry',10,'Room-10-A','2026-09-20 21:27:44'),(731,'10-A','Thursday','08:25','chemistry-10-a','Chemistry',10,'Room-10-A','2026-09-20 21:27:44'),(732,'10-A','Thursday','09:05','physics-10-a','Physics',19,'Room-10-A','2026-09-20 21:27:44'),(733,'10-A','Thursday','09:45','mathematics-10-a','Mathematics',16,'Room-10-A','2026-09-20 21:27:44'),(734,'10-A','Thursday','12:10','mathematics-10-a','Mathematics',16,'Room-10-A','2026-09-20 21:27:44'),(735,'10-A','Friday','07:45','physics-10-a','Physics',19,'Room-10-A','2026-09-20 21:27:44'),(736,'10-A','Friday','09:05','mathematics-10-a','Mathematics',16,'Room-10-A','2026-09-20 21:27:44'),(737,'10-A','Friday','09:45','physics-10-a','Physics',19,'Room-10-A','2026-09-20 21:27:44'),(738,'10-A','Friday','11:05','mathematics-10-a','Mathematics',16,'Room-10-A','2026-09-20 21:27:44'),(739,'10-B','Monday','09:45','mathematics-10-b','Mathematics',16,'Room-10-B','2026-09-20 21:27:44'),(740,'10-B','Monday','10:25','physics-10-b','Physics',19,'Room-10-B','2026-09-20 21:27:44'),(741,'10-B','Monday','11:05','physics-10-b','Physics',19,'Room-10-B','2026-09-20 21:27:44'),(742,'10-B','Monday','12:50','mathematics-10-b','Mathematics',16,'Room-10-B','2026-09-20 21:27:44'),(743,'10-B','Tuesday','07:45','chemistry-10-b','Chemistry',10,'Room-10-B','2026-09-20 21:27:44'),(744,'10-B','Tuesday','09:05','chemistry-10-b','Chemistry',10,'Room-10-B','2026-09-20 21:27:44'),(745,'10-B','Tuesday','09:45','physics-10-b','Physics',19,'Room-10-B','2026-09-20 21:27:44'),(746,'10-B','Tuesday','11:05','mathematics-10-b','Mathematics',16,'Room-10-B','2026-09-20 21:27:44'),(747,'10-B','Tuesday','11:30','physics-10-b','Physics',19,'Room-10-B','2026-09-20 21:27:44'),(748,'10-B','Tuesday','12:50','mathematics-10-b','Mathematics',16,'Room-10-B','2026-09-20 21:27:44'),(749,'10-B','Wednesday','07:45','physics-10-b','Physics',19,'Room-10-B','2026-09-20 21:27:44'),(750,'10-B','Wednesday','09:45','chemistry-10-b','Chemistry',10,'Room-10-B','2026-09-20 21:27:44'),(751,'10-B','Wednesday','10:25','chemistry-10-b','Chemistry',10,'Room-10-B','2026-09-20 21:27:44'),(752,'10-B','Wednesday','11:05','mathematics-10-b','Mathematics',16,'Room-10-B','2026-09-20 21:27:44'),(753,'10-B','Wednesday','12:50','mathematics-10-b','Mathematics',16,'Room-10-B','2026-09-20 21:27:44'),(754,'10-B','Thursday','08:25','physics-10-b','Physics',19,'Room-10-B','2026-09-20 21:27:44'),(755,'10-B','Thursday','09:05','chemistry-10-b','Chemistry',10,'Room-10-B','2026-09-20 21:27:44'),(756,'10-B','Thursday','12:50','chemistry-10-b','Chemistry',10,'Room-10-B','2026-09-20 21:27:44');
/*!40000 ALTER TABLE `timetables` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-09-22 15:22:01
