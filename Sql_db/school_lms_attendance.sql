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
-- Table structure for table `attendance`
--

DROP TABLE IF EXISTS `attendance`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `attendance` (
  `id` int NOT NULL AUTO_INCREMENT,
  `student_id` int NOT NULL,
  `date` date NOT NULL,
  `status` enum('present','absent','late') NOT NULL,
  `recorded_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_attendance` (`student_id`,`date`),
  CONSTRAINT `attendance_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=148 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `attendance`
--

LOCK TABLES `attendance` WRITE;
/*!40000 ALTER TABLE `attendance` DISABLE KEYS */;
INSERT INTO `attendance` VALUES (1,1,'2026-02-10','present','2026-02-09 20:21:59'),(2,2,'2026-02-10','present','2026-02-09 20:21:59'),(37,3,'2026-02-10','present','2026-02-10 09:33:05'),(63,5,'2026-02-10','present','2026-02-10 11:19:18'),(64,7,'2026-02-10','absent','2026-02-10 11:19:18'),(65,9,'2026-02-10','absent','2026-02-10 11:19:19'),(68,4,'2026-02-10','present','2026-02-10 11:19:54'),(72,6,'2026-02-10','absent','2026-02-10 11:58:24'),(74,8,'2026-02-10','absent','2026-02-10 11:58:27'),(78,4,'2026-05-01','present','2026-05-01 13:33:59'),(79,5,'2026-05-01','present','2026-05-01 13:34:01'),(80,6,'2026-05-01','present','2026-05-01 13:34:02'),(81,7,'2026-05-01','present','2026-05-01 13:34:04'),(82,8,'2026-05-01','present','2026-05-01 13:34:05'),(83,9,'2026-05-01','present','2026-05-01 13:34:09'),(84,4,'2026-05-02','absent','2026-05-02 17:34:45'),(85,5,'2026-05-02','absent','2026-05-02 17:34:47'),(86,6,'2026-05-02','present','2026-05-02 17:34:48'),(87,7,'2026-05-02','absent','2026-05-02 17:34:50'),(88,8,'2026-05-02','present','2026-05-02 17:34:51'),(89,9,'2026-05-02','present','2026-05-02 17:34:52'),(106,1,'2026-07-09','late','2026-07-09 16:04:32'),(110,4,'2026-07-09','absent','2026-07-09 16:44:20'),(111,5,'2026-07-09','present','2026-07-09 16:44:20'),(112,6,'2026-07-09','present','2026-07-09 16:44:23'),(113,7,'2026-07-09','present','2026-07-09 16:44:23'),(114,8,'2026-07-09','present','2026-07-09 16:44:23'),(115,9,'2026-07-09','present','2026-07-09 16:44:23'),(121,1,'2026-07-22','present','2026-07-22 03:58:16'),(122,4,'2026-07-22','absent','2026-07-22 03:58:16'),(123,5,'2026-07-22','present','2026-07-22 03:58:16'),(124,6,'2026-07-22','present','2026-07-22 03:58:16'),(125,7,'2026-07-22','absent','2026-07-22 03:58:16'),(126,8,'2026-07-22','present','2026-07-22 03:58:16'),(127,9,'2026-07-22','present','2026-07-22 03:58:16'),(130,11,'2026-09-24','present','2026-09-24 22:09:22'),(139,1,'2026-09-10','present','2026-09-24 22:20:10'),(140,4,'2026-09-10','absent','2026-09-24 22:20:12'),(141,5,'2026-09-10','present','2026-09-24 22:20:13'),(142,6,'2026-09-10','present','2026-09-24 22:20:13'),(143,7,'2026-09-10','present','2026-09-24 22:20:14'),(144,8,'2026-09-10','present','2026-09-24 22:20:14'),(145,9,'2026-09-10','present','2026-09-24 22:20:15');
/*!40000 ALTER TABLE `attendance` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-09-25  4:01:36
