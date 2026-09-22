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
-- Table structure for table `teachers`
--

DROP TABLE IF EXISTS `teachers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `teachers` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `subject_specialty` varchar(100) DEFAULT NULL,
  `assigned_class` varchar(50) DEFAULT NULL,
  `employment_type` enum('Full-Time','Part-Time') DEFAULT 'Full-Time',
  `status` enum('Active','On Leave') DEFAULT 'Active',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=31 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `teachers`
--

LOCK TABLES `teachers` WRITE;
/*!40000 ALTER TABLE `teachers` DISABLE KEYS */;
INSERT INTO `teachers` VALUES (1,'Mr. Robert Chen','robert@school.edu','Mathematics','Grade 11-A','Full-Time','Active'),(2,'Ms. Sarah Williams','sarah@school.edu','Science','Grade 10-B','Full-Time','Active'),(3,'Mr. James Smith','james@school.edu','History','Grade 12-A','Part-Time','Active'),(5,'Dr. asdw','awda@gmail.com','Physics',NULL,'Full-Time','Active'),(7,'John aDoe','jasohn@school.edu','wdawd',NULL,'Full-Time','Active'),(8,'miyuru','miawdyuru@gmail.com','Physics',NULL,'Full-Time','Active'),(9,'Mrs. Krabappel','teacher@school.edu','English','Grade 4-A','Full-Time','Active'),(10,'Ms. Marie Curie','marie.c@school.edu','Chemistry',NULL,'Full-Time','Active'),(11,'Mr. Charles Darwin','charles.d@school.edu','Biology',NULL,'Full-Time','Active'),(12,'Dr. Alan Turing','alan.t@school.edu','Computer Science',NULL,'Full-Time','Active'),(13,'Mrs. Frida Kahlo','frida.k@school.edu','Art',NULL,'Full-Time','Active'),(14,'Mr. Usain Bolt','usain.b@school.edu','Physical Education',NULL,'Full-Time','Active'),(15,'Ms. Amelia Earhart','amelia.e@school.edu','Geography',NULL,'Full-Time','Active'),(16,'Ms. Ada Lovelace','ada.l@school.edu','Mathematics',NULL,'Full-Time','Active'),(17,'Mr. William Shakespeare','william.s@school.edu','English',NULL,'Full-Time','Active'),(18,'Dr. Jane Goodall','jane.g@school.edu','Science',NULL,'Full-Time','Active'),(19,'Mr. Albert Einstein','albert.e@school.edu','Physics',NULL,'Part-Time','Active');
/*!40000 ALTER TABLE `teachers` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-09-22 15:22:02
