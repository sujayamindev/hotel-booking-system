-- MySQL dump 10.13  Distrib 8.0.42, for Win64 (x86_64)
--
-- Host: localhost    Database: room_db
-- ------------------------------------------------------
-- Server version	9.3.0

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
-- Current Database: `room_db`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `room_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `room_db`;

--
-- Table structure for table `hotels`
--

DROP TABLE IF EXISTS `hotels`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hotels` (
  `hotel_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `city` varchar(50) NOT NULL,
  `address` varchar(255) DEFAULT NULL,
  `rating` decimal(2,1) DEFAULT NULL,
  PRIMARY KEY (`hotel_id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hotels`
--

LOCK TABLES `hotels` WRITE;
/*!40000 ALTER TABLE `hotels` DISABLE KEYS */;
INSERT INTO `hotels` VALUES (1,'Sapphire Coast','Galle','123 Beachside Rd, Galle, Sri Lanka',4.3),(2,'Sapphire Heights','Nuwara Eliya','45 Lake View St, Nuwara Eliya, Sri Lanka',4.5),(3,'Sapphire Central','Colombo','88 City Center Ave, Colombo, Sri Lanka',4.2),(4,'Sapphire Sands','Negombo','200 Palm Grove Lane, Negombo, Sri Lanka',4.1),(5,'Sapphire Heritage','Anuradhapura','10 Ancient City Rd, Anuradhapura',4.6),(6,'Sapphire Bay','Trincomalee','77 Ocean Drive, Trincomalee, Sri Lanka',4.4);
/*!40000 ALTER TABLE `hotels` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `room_types`
--

DROP TABLE IF EXISTS `room_types`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `room_types` (
  `room_type_id` int NOT NULL AUTO_INCREMENT,
  `hotel_id` int NOT NULL,
  `type` varchar(255) NOT NULL,
  `capacity` int NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `total_rooms` int NOT NULL DEFAULT '0',
  `description` text,
  `bed_type` varchar(100) DEFAULT NULL,
  `room_size_sqft` int DEFAULT NULL,
  `has_ac` tinyint(1) DEFAULT '0',
  `has_wifi` tinyint(1) DEFAULT '0',
  `has_tv` tinyint(1) DEFAULT '0',
  `has_minibar` tinyint(1) DEFAULT '0',
  `has_balcony` tinyint(1) DEFAULT '0',
  `has_kitchenette` tinyint(1) DEFAULT '0',
  `has_jacuzzi` tinyint(1) DEFAULT '0',
  `has_safe` tinyint(1) DEFAULT '0',
  `view_type` varchar(100) DEFAULT NULL,
  `image_url` text,
  PRIMARY KEY (`room_type_id`),
  KEY `hotel_id` (`hotel_id`),
  CONSTRAINT `room_types_ibfk_1` FOREIGN KEY (`hotel_id`) REFERENCES `hotels` (`hotel_id`)
) ENGINE=InnoDB AUTO_INCREMENT=37 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `room_types`
--

LOCK TABLES `room_types` WRITE;
/*!40000 ALTER TABLE `room_types` DISABLE KEYS */;
INSERT INTO `room_types` VALUES (1,1,'Standard Room',2,75.00,10,'Comfortable standard accommodation with essential amenities for a pleasant stay','Queen Bed',300,1,1,1,0,0,0,0,1,'City View','https://images.unsplash.com/photo-1711059985570-4c32ed12a12c'),(2,1,'Deluxe Room',2,95.00,8,'Upgraded room with premium furnishings and enhanced comfort features','King Bed',400,1,1,1,1,0,0,0,1,'City View','https://images.unsplash.com/photo-1629140727571-9b5c6f6267b4'),(3,1,'Family Suite',4,140.00,5,'Spacious suite perfect for families with separate living area and multiple beds','2 Queen Beds',600,1,1,1,1,0,1,0,1,'City View','https://images.unsplash.com/photo-1630999295881-e00725e1de45'),(4,1,'Ocean View Suite',3,120.00,6,'Luxurious suite with breathtaking ocean views and premium amenities','King Bed',500,1,1,1,1,1,0,0,1,'Ocean View','https://images.unsplash.com/photo-1688065177980-926d65bd548c'),(5,1,'Presidential Suite',4,200.00,2,'Ultimate luxury accommodation with exclusive amenities and personalized service','King Bed + Sofa Bed',800,1,1,1,1,1,1,1,1,'Ocean View','https://images.unsplash.com/photo-1663811397335-a51ddde7c3bb'),(6,2,'Standard Room',2,70.00,10,'Comfortable standard accommodation with essential amenities for a pleasant stay','Queen Bed',300,1,1,1,0,0,0,0,1,'City View','https://images.unsplash.com/photo-1711059985570-4c32ed12a12c'),(7,2,'Deluxe Room',2,90.00,9,'Upgraded room with premium furnishings and enhanced comfort features','King Bed',400,1,1,1,1,0,0,0,1,'City View','https://images.unsplash.com/photo-1629140727571-9b5c6f6267b4'),(8,2,'Triple Room',3,110.00,6,'Spacious room with three beds perfect for groups or families','3 Single Beds',420,1,1,1,1,0,0,0,1,'City View','https://images.unsplash.com/photo-1742039953129-e4edcc82d319'),(9,2,'Family Suite',4,135.00,4,'Spacious suite perfect for families with separate living area and multiple beds','2 Queen Beds',600,1,1,1,1,0,1,0,1,'City View','https://images.unsplash.com/photo-1630999295881-e00725e1de45'),(10,2,'Honeymoon Suite',2,160.00,2,'Romantic suite designed for couples with intimate ambiance and luxury features','King Bed',450,1,1,1,1,1,0,1,1,'Garden View','https://images.unsplash.com/photo-1605978354193-4926fa5295f0'),(11,3,'Compact Single',1,50.00,5,'Efficient single occupancy room with all essential amenities','Single Bed',200,1,1,1,0,0,0,0,1,'City View','https://images.unsplash.com/photo-1649369365908-a0d1225e0b05'),(12,3,'Standard Double',2,80.00,2,'Comfortable double occupancy room with modern amenities','Double Bed',320,1,1,1,0,0,0,0,1,'City View','https://images.unsplash.com/photo-1687168296922-b27772fbbb12'),(13,3,'Executive Room',2,110.00,6,'Business-oriented room with work desk and premium amenities','King Bed',380,1,1,1,1,0,0,0,1,'City View','https://images.unsplash.com/photo-1645619179966-1647b5591f80'),(14,3,'Junior Suite',3,130.00,3,'Compact suite with separate seating area and enhanced comfort','Queen Bed',450,1,1,1,1,0,0,0,1,'City View','https://images.unsplash.com/photo-1630660664869-c9d3cc676880'),(15,3,'Penthouse Suite',4,210.00,1,'Top-floor luxury suite with panoramic views and exclusive amenities','King Bed',900,1,1,1,1,1,1,1,1,'Panoramic View','https://images.unsplash.com/photo-1688302740554-74635f1025fb'),(16,4,'Budget Room',1,45.00,10,'Economical accommodation with basic amenities for budget-conscious travelers','Single Bed',180,1,1,1,0,0,0,0,1,'City View','https://images.unsplash.com/photo-1742039953129-e4edcc82d319'),(17,4,'Standard Room',2,70.00,7,'Comfortable standard accommodation with essential amenities for a pleasant stay','Queen Bed',300,1,1,1,0,0,0,0,1,'City View','https://images.unsplash.com/photo-1711059985570-4c32ed12a12c'),(18,4,'Deluxe King',2,100.00,4,'Premium king room with luxury amenities and superior comfort','King Bed',380,1,1,1,1,0,0,0,1,'City View','https://images.unsplash.com/photo-1723468358937-1428820d4982'),(19,4,'Beachfront Suite',3,150.00,2,'Beachfront suite with direct beach access and stunning ocean views','King Bed',550,1,1,1,1,1,0,0,1,'Beach View','https://images.unsplash.com/photo-1611501239910-81bc09b19e80'),(20,4,'Presidential Suite',4,220.00,1,'Ultimate luxury accommodation with exclusive amenities and personalized service','King Bed + Sofa Bed',800,1,1,1,1,1,1,1,1,'Ocean View','https://images.unsplash.com/photo-1663811397335-a51ddde7c3bb'),(21,5,'Standard Room',2,68.00,6,'Comfortable standard accommodation with essential amenities for a pleasant stay','Queen Bed',300,1,1,1,0,0,0,0,1,'City View','https://images.unsplash.com/photo-1711059985570-4c32ed12a12c'),(22,5,'Deluxe Room',2,88.00,8,'Upgraded room with premium furnishings and enhanced comfort features','King Bed',400,1,1,1,1,0,0,0,1,'City View','https://images.unsplash.com/photo-1629140727571-9b5c6f6267b4'),(23,5,'Family Suite',4,125.00,5,'Spacious suite perfect for families with separate living area and multiple beds','2 Queen Beds',600,1,1,1,1,0,1,0,1,'City View','https://images.unsplash.com/photo-1630999295881-e00725e1de45'),(24,5,'Temple View Suite',3,135.00,3,'Suite with views of historic temples and cultural landmarks','King Bed',520,1,1,1,1,1,0,0,1,'Temple View','https://images.unsplash.com/photo-1594927100512-2510da91509d'),(25,5,'Royal Suite',4,195.00,2,'Regal suite with opulent furnishings and exclusive royal treatment','King Bed + Sofa Bed',750,1,1,1,1,1,1,1,1,'City View','https://images.unsplash.com/photo-1612320743558-020669ff20e8'),(26,6,'Standard Room',2,72.00,7,'Comfortable standard accommodation with essential amenities for a pleasant stay','Queen Bed',300,1,1,1,0,0,0,0,1,'City View','https://images.unsplash.com/photo-1711059985570-4c32ed12a12c'),(27,6,'Deluxe Room',2,92.00,8,'Upgraded room with premium furnishings and enhanced comfort features','King Bed',400,1,1,1,1,0,0,0,1,'City View','https://images.unsplash.com/photo-1629140727571-9b5c6f6267b4'),(28,6,'Double Queen',3,115.00,4,'Spacious room with two queen beds for comfortable group accommodation','2 Queen Beds',400,1,1,1,1,0,0,0,1,'City View','https://images.unsplash.com/photo-1577791465291-35b823edfeba'),(29,6,'Horizon Suite',3,145.00,3,'Suite with panoramic views and premium comfort features','King Bed',480,1,1,1,1,1,0,0,1,'Horizon View','https://images.unsplash.com/photo-1631483143232-ce807c87960f'),(30,6,'Luxury Penthouse',4,225.00,1,'Top-floor luxury suite with panoramic views and exclusive amenities','King Bed',900,1,1,1,1,1,1,1,1,'Panoramic View','https://images.unsplash.com/photo-1688302740554-74635f1025fb');
/*!40000 ALTER TABLE `room_types` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `rooms`
--

DROP TABLE IF EXISTS `rooms`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `rooms` (
  `room_id` int NOT NULL AUTO_INCREMENT,
  `hotel_id` int DEFAULT NULL,
  `room_type_id` int NOT NULL,
  `room_number` varchar(20) NOT NULL,
  `status` enum('available','booked','maintenance','out_of_order') DEFAULT 'available',
  PRIMARY KEY (`room_id`),
  UNIQUE KEY `unique_room_number_per_type` (`room_type_id`,`room_number`),
  UNIQUE KEY `unique_room_number_per_hotel` (`hotel_id`,`room_number`),
  CONSTRAINT `fk_room_hotel` FOREIGN KEY (`hotel_id`) REFERENCES `hotels` (`hotel_id`),
  CONSTRAINT `rooms_ibfk_1` FOREIGN KEY (`room_type_id`) REFERENCES `room_types` (`room_type_id`)
) ENGINE=InnoDB AUTO_INCREMENT=157 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `rooms`
--

LOCK TABLES `rooms` WRITE;
/*!40000 ALTER TABLE `rooms` DISABLE KEYS */;
INSERT INTO `rooms` VALUES (1,1,1,'101','available'),(2,1,1,'102','available'),(3,1,1,'103','available'),(4,1,1,'104','available'),(5,1,1,'105','available'),(6,1,1,'201','available'),(7,1,1,'202','available'),(8,1,1,'203','available'),(9,1,1,'204','available'),(10,1,1,'205','available'),(11,1,2,'106','available'),(12,1,2,'107','available'),(13,1,2,'108','available'),(14,1,2,'109','available'),(15,1,2,'206','available'),(16,1,2,'207','available'),(17,1,2,'208','available'),(18,1,2,'209','available'),(19,1,3,'301','available'),(20,1,3,'302','available'),(21,1,3,'303','available'),(22,1,3,'304','available'),(23,1,3,'305','available'),(24,1,4,'401','available'),(25,1,4,'402','available'),(26,1,4,'403','available'),(27,1,4,'404','available'),(28,1,4,'405','available'),(29,1,4,'406','available'),(30,1,5,'501','available'),(31,1,5,'502','available'),(32,2,6,'101','available'),(33,2,6,'102','available'),(34,2,6,'103','available'),(35,2,6,'104','available'),(36,2,6,'105','available'),(37,2,6,'201','available'),(38,2,6,'202','available'),(39,2,6,'203','available'),(40,2,6,'204','available'),(41,2,6,'205','available'),(42,2,7,'106','available'),(43,2,7,'107','available'),(44,2,7,'108','available'),(45,2,7,'109','available'),(46,2,7,'110','available'),(47,2,7,'206','available'),(48,2,7,'207','available'),(49,2,7,'208','available'),(50,2,7,'209','available'),(51,2,8,'301','available'),(52,2,8,'302','available'),(53,2,8,'303','available'),(54,2,8,'304','available'),(55,2,8,'305','available'),(56,2,8,'306','available'),(57,2,9,'401','available'),(58,2,9,'402','available'),(59,2,9,'403','available'),(60,2,9,'404','available'),(61,2,10,'501','available'),(62,2,10,'502','available'),(63,3,11,'101','available'),(64,3,11,'102','available'),(65,3,11,'103','available'),(66,3,11,'104','available'),(67,3,11,'105','available'),(68,3,12,'201','available'),(69,3,12,'202','available'),(70,3,12,'203','available'),(71,3,12,'204','available'),(72,3,12,'301','available'),(73,3,12,'302','available'),(74,3,12,'303','available'),(75,3,12,'304','available'),(76,3,13,'401','available'),(77,3,13,'402','available'),(78,3,13,'403','available'),(79,3,13,'404','available'),(80,3,13,'405','available'),(81,3,13,'406','available'),(82,3,14,'501','available'),(83,3,14,'502','available'),(84,3,14,'503','available'),(85,3,15,'601','available'),(86,4,16,'101','available'),(87,4,16,'102','available'),(88,4,16,'103','available'),(89,4,16,'104','available'),(90,4,16,'105','available'),(91,4,16,'201','available'),(92,4,16,'202','available'),(93,4,16,'203','available'),(94,4,16,'204','available'),(95,4,16,'205','available'),(96,4,17,'106','available'),(97,4,17,'107','available'),(98,4,17,'108','available'),(99,4,17,'206','available'),(100,4,17,'207','available'),(101,4,17,'208','available'),(102,4,17,'209','available'),(103,4,18,'301','available'),(104,4,18,'302','available'),(105,4,18,'303','available'),(106,4,18,'304','available'),(107,4,19,'401','available'),(108,4,19,'402','available'),(109,4,20,'501','available'),(110,5,21,'101','available'),(111,5,21,'102','available'),(112,5,21,'103','available'),(113,5,21,'201','available'),(114,5,21,'202','available'),(115,5,21,'203','available'),(116,5,22,'104','available'),(117,5,22,'105','available'),(118,5,22,'106','available'),(119,5,22,'107','available'),(120,5,22,'204','available'),(121,5,22,'205','available'),(122,5,22,'206','available'),(123,5,22,'207','available'),(124,5,23,'301','available'),(125,5,23,'302','available'),(126,5,23,'303','available'),(127,5,23,'304','available'),(128,5,23,'305','available'),(129,5,24,'401','available'),(130,5,24,'402','available'),(131,5,24,'403','available'),(132,5,25,'501','available'),(133,5,25,'502','available'),(134,6,26,'101','available'),(135,6,26,'102','available'),(136,6,26,'103','available'),(137,6,26,'104','available'),(138,6,26,'201','available'),(139,6,26,'202','available'),(140,6,26,'203','available'),(141,6,27,'105','available'),(142,6,27,'106','available'),(143,6,27,'107','available'),(144,6,27,'108','available'),(145,6,27,'204','available'),(146,6,27,'205','available'),(147,6,27,'206','available'),(148,6,27,'207','available'),(149,6,28,'301','available'),(150,6,28,'302','available'),(151,6,28,'303','available'),(152,6,28,'304','available'),(153,6,29,'401','available'),(154,6,29,'402','available'),(155,6,29,'403','available'),(156,6,30,'501','available');
/*!40000 ALTER TABLE `rooms` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Current Database: `user_db`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `user_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `user_db`;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `first_name` varchar(50) NOT NULL,
  `last_name` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `phone_number` varchar(20) NOT NULL,
  `address_line1` varchar(100) NOT NULL,
  `address_line2` varchar(100) DEFAULT NULL,
  `city` varchar(50) NOT NULL,
  `state` varchar(50) NOT NULL,
  `postal_code` varchar(20) NOT NULL,
  `country` varchar(50) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `user_type` varchar(45) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email_address` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'admin','admin','admin@sapphirehotels.com','+94123456789','Main Street',NULL,'Colombo','Western','0001','Sri Lanka','266db7a413a2576adcedefcab8de718fa999ba5b0722ea560786635d12bb53f7','admin','2025-06-29 11:33:10','2025-07-05 06:20:57'),(2,'Sarah','Johnson','sarah.johnson@email.com','+15559876543','456 Oak Avenue',NULL,'Los Angeles','California','90210','United States','3fb0dd4f4a414b467328146a4a2e4227102694c9f503c13cc0ffcc2a8d2665db','guest','2025-06-28 12:42:15','2025-07-05 06:20:57'),(6,'test','user','test@user.com','071701690','123, 1st Street',NULL,'Colombo','Western','1','Sri Lanka','99aa460f46130f4b41e001726e539169f25fa171d2efed4fdec786b7f0188a56','guest','2025-07-09 15:02:49','2025-07-09 15:02:49');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Current Database: `payment_db`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `payment_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `payment_db`;

--
-- Table structure for table `payments`
--

DROP TABLE IF EXISTS `payments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payments` (
  `payment_id` int NOT NULL AUTO_INCREMENT,
  `booking_id` int DEFAULT NULL,
  `user_id` int DEFAULT NULL,
  `card_holder_name` varchar(255) DEFAULT NULL,
  `payment_status` varchar(20) DEFAULT NULL,
  `amount` decimal(10,2) DEFAULT NULL,
  `payment_date` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`payment_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payments`
--

LOCK TABLES `payments` WRITE;
/*!40000 ALTER TABLE `payments` DISABLE KEYS */;
/*!40000 ALTER TABLE `payments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Current Database: `booking_db`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `booking_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `booking_db`;

--
-- Table structure for table `bookings`
--

DROP TABLE IF EXISTS `bookings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `bookings` (
  `booking_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `hotel_id` int NOT NULL,
  `room_type_id` int NOT NULL,
  `check_in` date NOT NULL,
  `check_out` date NOT NULL,
  `guests` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`booking_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bookings`
--

LOCK TABLES `bookings` WRITE;
/*!40000 ALTER TABLE `bookings` DISABLE KEYS */;
/*!40000 ALTER TABLE `bookings` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-07-09 23:33:29
