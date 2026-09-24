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
-- Table structure for table `teacher_timetable`
--

DROP TABLE IF EXISTS `teacher_timetable`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `teacher_timetable` (
  `id` int NOT NULL AUTO_INCREMENT,
  `teacher_id` int DEFAULT NULL,
  `day_of_week` varchar(10) NOT NULL,
  `7:45 - 8:25 AM` varchar(100) DEFAULT NULL,
  `8:25 - 9:05 AM` varchar(100) DEFAULT NULL,
  `9:05 - 9:45 AM` varchar(100) DEFAULT NULL,
  `9:45 - 10:25 AM` varchar(100) DEFAULT NULL,
  `10:25 - 11:05 AM` varchar(100) DEFAULT NULL,
  `11:05 - 11:30 AM` varchar(100) DEFAULT 'Interval',
  `11:30 - 12:10 PM` varchar(100) DEFAULT NULL,
  `12:10 - 12:50 PM` varchar(100) DEFAULT NULL,
  `12:50 - 1:30 PM` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_teacher_timetable_teacher` (`teacher_id`),
  CONSTRAINT `fk_teacher_timetable_teacher` FOREIGN KEY (`teacher_id`) REFERENCES `teachers` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=47 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `teacher_timetable`
--

LOCK TABLES `teacher_timetable` WRITE;
/*!40000 ALTER TABLE `teacher_timetable` DISABLE KEYS */;
INSERT INTO `teacher_timetable` VALUES (31,16,'Monday','Free','11 - A','Free','10-B','11 - A','Interval','Free','Free','10-B'),(32,19,'Monday','Free','10-A','Free','11 - A','10-B','10-B','Free','11 - A','Free'),(33,10,'Monday','Free','Free','Free','Free','10-A','Interval','11 - A','Free','Free'),(34,19,'Tuesday','11 - A','Free','Free','10-B','Free','Interval','10-B','Free','Free'),(35,16,'Tuesday','10-A','Free','11 - A','Free','Free','10-B','11 - A','10-A','10-B'),(36,10,'Tuesday','10-B','10-A','10-B','Free','Free','11 - A','Free','11 - A','Free'),(37,16,'Wednesday','11 - A','11 - A','Free','Free','Free','10-B','Free','Free','10-B'),(38,10,'Wednesday','Free','On Leave','On Leave','On Leave','On Leave','On Leave','On Leave','Free','Free'),(39,19,'Thursday','Free','10-B','10-A','11 - A','Free','11 - A','Free','Free','Free'),(40,10,'Friday','Free','Free','Free','Free','11 - A','Interval','Free','Free','Free'),(41,19,'Friday','10-A','Free','Free','10-A','Free','Interval','Free','Free','11 - A'),(42,19,'Wednesday','10-B','Free','Free','10-A','Free','Interval','Free','Free','10-A'),(43,10,'Thursday','10-A','10-A','10-B','Free','Free','Interval','Free','Free','10-B'),(44,16,'Thursday','Free','Free','Free','10-A','Free','Interval','Free','10-A','Free'),(45,16,'Friday','Free','Free','10-A','Free','Free','10-A','Free','Free','Free'),(46,12,'Wednesday','Free','Relief: 10-A','Relief: 10-A','Relief: 10-B','Relief: 10-B','Relief: 11 - A','Relief: 11 - A','Free','Free');
/*!40000 ALTER TABLE `teacher_timetable` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-09-25  4:01:37
