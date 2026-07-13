-- MySQL dump 10.13  Distrib 8.0.38, for Win64 (x86_64)
--
-- Host: localhost    Database: nanistore
-- ------------------------------------------------------
-- Server version	8.0.39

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
-- Table structure for table `productos`
--

DROP TABLE IF EXISTS `productos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `productos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(255) NOT NULL,
  `descripcion` text,
  `precio` decimal(10,2) NOT NULL,
  `precio_original` decimal(10,2) DEFAULT NULL,
  `categoria_id` int DEFAULT NULL,
  `marca` varchar(100) DEFAULT NULL,
  `material` varchar(100) DEFAULT NULL,
  `color` varchar(50) DEFAULT NULL,
  `imagen_principal` varchar(500) DEFAULT NULL,
  `imagens` text,
  `destacado` tinyint(1) DEFAULT '0',
  `activo` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `categoria_id` (`categoria_id`),
  CONSTRAINT `productos_ibfk_1` FOREIGN KEY (`categoria_id`) REFERENCES `categorias` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `productos`
--

LOCK TABLES `productos` WRITE;
/*!40000 ALTER TABLE `productos` DISABLE KEYS */;
INSERT INTO `productos` VALUES (1,'Jeans Slim Fit Negro','Jeans ajustados de corte slim en color negro. Ideal para looks casuales y formales.',45.99,55.99,1,'Levi\'s','Algodón','Negro','https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400',NULL,1,1,'2025-11-06 23:15:20','2025-11-06 23:15:20'),(2,'Vestido Floral Verano','Vestido ligero con estampado floral perfecto para el verano. Tela suave y cómoda.',65.50,79.99,2,'Zara','Algodón','Multicolor','https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400',NULL,1,1,'2025-11-06 23:15:20','2025-11-06 23:15:20'),(3,'Blusa de Seda Elegante','Blusa de seda natural para ocasiones especiales. Corte elegante y sofisticado.',35.75,45.00,3,'Mango','Seda','Blanco','https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=400',NULL,0,1,'2025-11-06 23:15:20','2025-11-06 23:15:20'),(4,'Camiseta Básica Algodón','Camiseta básica de algodón 100%. Cómoda y versátil para uso diario.',15.99,19.99,4,'H&M','Algodón','Negro','https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',NULL,0,1,'2025-11-06 23:15:20','2025-11-06 23:15:20'),(5,'Shorts Denim Casual','Shorts de mezclilla para looks casuales. Perfectos para el verano.',28.99,35.00,5,'American Eagle','Denim','Azul','https://images.unsplash.com/photo-1506629905607-e48b0e67d879?w=400',NULL,0,1,'2025-11-06 23:15:20','2025-11-06 23:15:20'),(6,'Collar Dorado Elegante','Collar en baño de oro con diseño minimalista. Ideal para complementar cualquier outfit.',22.50,30.00,6,'Pandora','Oro','Dorado','https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',NULL,1,1,'2025-11-06 23:15:20','2025-11-06 23:15:20'),(7,'Zapatos Deportivos Running','Zapatos deportivos para running con tecnología de amortiguación. Máxima comodidad.',89.99,110.00,7,'Nike','Textil','Negro','https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',NULL,1,1,'2025-11-06 23:15:20','2025-11-06 23:15:20'),(8,'Bolso de Cuero Negro','Bolso de cuero genuino con correa ajustable. Espacioso y elegante.',75.00,95.00,8,'Michael Kors','Cuero','Negro','https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',NULL,0,1,'2025-11-06 23:15:20','2025-11-06 23:15:20'),(9,'Jeans Boyfriend Desgastado','Jeans estilo boyfriend con efecto desgastado. Corte relajado y cómodo.',49.99,65.00,1,'Lee','Algodón','Azul','https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=400',NULL,0,1,'2025-11-06 23:15:20','2025-11-06 23:15:20'),(10,'Vestido Negro Cocktail','Vestido negro para ocasiones especiales. Corte A-line y escote en V.',55.00,70.00,2,'Mango','Poliéster','Negro','https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400',NULL,1,1,'2025-11-06 23:15:20','2025-11-06 23:15:20');
/*!40000 ALTER TABLE `productos` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-07-12 21:35:50
