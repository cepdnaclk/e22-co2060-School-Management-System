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
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` varchar(20) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=38 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'admin@school.edu','$2b$10$wdAE4jWBWAUkVFePKqmi1e/N5NwtiHuNRci96iUTXKfjC6Byojmny','principal','Principal Skinner'),(2,'teacher@school.edu','$2b$10$wNVnBsTApFMYH.9bLJ0y6e7kOT1KfLCjEAeW7tGQNgE/GMIle7GiG','teacher','Mrs. Krabappel'),(5,'abc@abc.com','$2b$10$wXfIBiD20i1cwZfaRF3js.GzDbtYL/NBIcHaRfhja7bHjpI5FLUFK','admin','abc'),(6,'robert@school.edu','$2b$10$9AixTK3EtofkXenjRh9WX.JKD5XgGBB.k8.hh6suWpVB.1C2gwtcm','teacher','Robert Chen'),(7,'sarah@school.edu','$2b$10$sxXH7xK6PdDErJ.d1FF2f.XvPoebtxDVqaM6W6yV3afrkhVz6G9B.','teacher','Sarah Williams'),(23,'james@school.edu','$2b$10$IathkrWyXeCMFsXbR.9d1OoV2mD66Hhqxg9MDHWHVv3weNGLy1GEy','teacher','Mr. James Smith'),(24,'awda@gmail.com','$2b$10$c00X4VWMA/y7NGW9Ik8m7usmEY4xJDomIX.UW8OehjrrxPPAVZJfS','teacher','Dr. asdw'),(25,'jasohn@school.edu','$2b$10$vqiNgiNRIqGgZ2oPrvt7VONUeIFqe/PPg6t0oEhPpuzL93SUGcppa','teacher','John aDoe'),(26,'miawdyuru@gmail.com','$2b$10$HOo9qFx5M7qAA3F9A.FLPOulAq6C9iSPqxeR2O5.pQqhvsDA633/q','teacher','miyuru'),(27,'marie.c@school.edu','$2b$10$rqG5ocYvwG4.9ea/kVsiDOQWUWxrCQ/h1ivfhW5x3BYfRs.2zwBXW','teacher','Ms. Marie Curie'),(28,'charles.d@school.edu','$2b$10$.8vlNGBLjhH4Q3xvNRoSW.tX4mrpp7bNvTzm2UK/nsmGi3d8P56Qy','teacher','Mr. Charles Darwin'),(29,'alan.t@school.edu','$2b$10$LSzT3CGRJRqNOPqlvkv5rOLjQ1nH.QMQYXEZCM1ykOyNZHPI5qB8S','teacher','Dr. Alan Turing'),(30,'frida.k@school.edu','$2b$10$DmIsmcCCKJlFksqo/SmdpO50W9ufCoM9gDEfa3mVeQWi30lHBngdW','teacher','Mrs. Frida Kahlo'),(31,'usain.b@school.edu','$2b$10$.8KHFbKstNjIEZ8nTZ1VeOGI/5uFUs8fj8A91SAI1BJ4SehPYMUoi','teacher','Mr. Usain Bolt'),(32,'amelia.e@school.edu','$2b$10$K23memhWSKhKdmQ.JFlO5u09e3A0xoKMKnM9bUJd9ZYtTCtmAnURi','teacher','Ms. Amelia Earhart'),(33,'ada.l@school.edu','$2b$10$zx.z0mjzkSbc5FRbCU4D9uXLTwhzlAM2FfDJlkU9Ci46dOU.l7bHC','teacher','Ms. Ada Lovelace'),(34,'william.s@school.edu','$2b$10$Pjleapw1kVMsddjsNHZeheo2lZ/Ia4tLZZFYadzD3xOCmEfPDQpXu','teacher','Mr. William Shakespeare'),(35,'jane.g@school.edu','$2b$10$wheOrrAyLAX74T/IL8Kfc.p2edMo5vm3IY5XjaVTMFHl.fKWgpJ4i','teacher','Dr. Jane Goodall'),(36,'albert.e@school.edu','$2b$10$.hlEZS42BnUGKDVD5dDequXxhoNBi6JG7cB5moF64u16ZTVx/FRWm','teacher','Mr. Albert Einstein');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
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
