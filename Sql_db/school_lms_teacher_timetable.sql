-- MySQL dump 10.13  Distrib 8.0.44, for Win64 (x86_64)
--
-- Host: localhost    Database: school_lms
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
) ENGINE=InnoDB AUTO_INCREMENT=36 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `teacher_timetable`
--

LOCK TABLES `teacher_timetable` WRITE;
/*!40000 ALTER TABLE `teacher_timetable` DISABLE KEYS */;
INSERT INTO `teacher_timetable` VALUES (1,1,'Monday','Grade 10-A','Grade 10-A','Free','Grade 11-B','Grade 11-B','Interval','Grade 9-C','Grade 9-C','Free'),(2,1,'Tuesday','Free','Grade 12-A','Grade 12-A','Grade 10-A','Free','Interval','Grade 11-B','Grade 11-B','Free'),(3,1,'Wednesday','Grade 9-C','Grade 9-C','Free','Grade 12-A','Grade 12-A','Interval','Free','Grade 10-A','Grade 10-A'),(4,1,'Thursday','Grade 11-B','Grade 11-B','Grade 10-A','Grade 10-A','Free','Interval','Grade 9-C','Free','Grade 12-A'),(5,1,'Friday','Grade 12-A','Free','Grade 9-C','Grade 9-C','Grade 11-B','Interval','Grade 10-A','Grade 10-A','Free'),(6,2,'Monday','Grade 10-B','Grade 10-B','Free','Grade 9-A','Grade 9-A','Interval','Grade 11-C','Grade 11-C','Free'),(7,2,'Tuesday','Free','Grade 11-C','Grade 11-C','Grade 10-B','Free','Interval','Grade 9-A','Grade 9-A','Free'),(8,2,'Wednesday','Grade 9-A','Grade 9-A','Free','Grade 11-C','Grade 11-C','Interval','Free','Grade 10-B','Grade 10-B'),(9,2,'Thursday','Grade 11-C','Grade 11-C','Grade 10-B','Grade 10-B','Free','Interval','Grade 9-A','Free','Grade 11-C'),(10,2,'Friday','Grade 11-C','Free','Grade 9-A','Grade 9-A','Grade 11-C','Interval','Grade 10-B','Grade 10-B','Free'),(11,3,'Monday','Grade 12-A','Grade 12-A','Grade 10-C','Free','Grade 11-A','Interval','Grade 11-A','Free','Grade 10-C'),(12,3,'Tuesday','Grade 11-A','Grade 11-A','Free','Grade 12-A','Grade 12-A','Interval','Grade 10-C','Grade 10-C','Free'),(13,3,'Wednesday','Free','Grade 10-C','Grade 10-C','Grade 11-A','Grade 11-A','Interval','Grade 12-A','Grade 12-A','Free'),(14,3,'Thursday','Grade 10-C','Grade 10-C','Grade 12-A','Grade 12-A','Free','Interval','Free','Grade 11-A','Grade 11-A'),(15,3,'Friday','Grade 12-A','Grade 12-A','Free','Grade 10-C','Grade 10-C','Interval','Grade 11-A','Grade 11-A','Free'),(16,5,'Monday','Free','Grade 12-B','Grade 12-B','Grade 11-A','Grade 11-A','Interval','Free','Grade 10-A','Grade 10-A'),(17,5,'Tuesday','Grade 10-A','Grade 10-A','Free','Grade 12-B','Grade 12-B','Interval','Grade 11-A','Grade 11-A','Free'),(18,5,'Wednesday','Grade 11-A','Grade 11-A','Grade 10-A','Grade 10-A','Free','Interval','Grade 12-B','Grade 12-B','Free'),(19,5,'Thursday','Free','Grade 11-A','Grade 11-A','Free','Grade 10-A','Interval','Grade 10-A','Grade 12-B','Grade 12-B'),(20,5,'Friday','Grade 12-B','Grade 12-B','Free','Grade 11-A','Grade 11-A','Interval','Free','Grade 10-A','Grade 10-A'),(21,7,'Monday','Grade 9-B','Grade 9-B','Free','Grade 8-A','Grade 8-A','Interval','Grade 7-C','Grade 7-C','Free'),(22,7,'Tuesday','Free','Grade 7-C','Grade 7-C','Grade 9-B','Free','Interval','Grade 8-A','Grade 8-A','Free'),(23,7,'Wednesday','Grade 8-A','Grade 8-A','Free','Grade 7-C','Grade 7-C','Interval','Free','Grade 9-B','Grade 9-B'),(24,7,'Thursday','Grade 7-C','Grade 7-C','Grade 9-B','Grade 9-B','Free','Interval','Grade 8-A','Free','Grade 7-C'),(25,7,'Friday','Grade 7-C','Free','Grade 8-A','Grade 8-A','Grade 7-C','Interval','Grade 9-B','Grade 9-B','Free'),(26,8,'Monday','Grade 11-C','Grade 11-C','Free','Grade 12-C','Grade 12-C','Interval','Grade 10-B','Grade 10-B','Free'),(27,8,'Tuesday','Free','Grade 10-B','Grade 10-B','Grade 11-C','Free','Interval','Grade 12-C','Grade 12-C','Free'),(28,8,'Wednesday','Grade 12-C','Grade 12-C','Free','Grade 10-B','Grade 10-B','Interval','Free','Grade 11-C','Grade 11-C'),(29,8,'Thursday','Grade 10-B','Grade 10-B','Grade 11-C','Grade 11-C','Free','Interval','Grade 12-C','Free','Grade 10-B'),(30,8,'Friday','Grade 10-B','Free','Grade 12-C','Grade 12-C','Grade 10-B','Interval','Grade 11-C','Grade 11-C','Free'),(31,9,'Monday','Grade 4-A','Grade 4-A','Free','Grade 4-A','Grade 4-B','Interval','Grade 5-A','Grade 5-A','Free'),(32,9,'Tuesday','Grade 5-A','Grade 5-A','Free','Grade 4-A','Grade 4-A','Interval','Grade 4-B','Grade 4-B','Free'),(33,9,'Wednesday','Free','Grade 4-B','Grade 4-B','Grade 5-A','Grade 5-A','Interval','Grade 4-A','Grade 4-A','Free'),(34,9,'Thursday','Grade 4-B','Grade 4-B','Grade 4-A','Grade 4-A','Free','Interval','Free','Grade 5-A','Grade 5-A'),(35,9,'Friday','Grade 4-A','Grade 4-A','Free','Grade 5-A','Grade 5-A','Interval','Grade 4-B','Grade 4-B','Free');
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

-- Dump completed on 2026-05-02 19:38:21
