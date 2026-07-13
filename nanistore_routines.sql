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
-- Temporary view structure for view `vista_carrito_completo`
--

DROP TABLE IF EXISTS `vista_carrito_completo`;
/*!50001 DROP VIEW IF EXISTS `vista_carrito_completo`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `vista_carrito_completo` AS SELECT 
 1 AS `id`,
 1 AS `usuario_id`,
 1 AS `producto_id`,
 1 AS `talla`,
 1 AS `cantidad`,
 1 AS `created_at`,
 1 AS `updated_at`,
 1 AS `producto_nombre`,
 1 AS `precio`,
 1 AS `imagen_principal`,
 1 AS `categoria_nombre`,
 1 AS `subtotal`*/;
SET character_set_client = @saved_cs_client;

--
-- Temporary view structure for view `vista_productos_completos`
--

DROP TABLE IF EXISTS `vista_productos_completos`;
/*!50001 DROP VIEW IF EXISTS `vista_productos_completos`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `vista_productos_completos` AS SELECT 
 1 AS `id`,
 1 AS `nombre`,
 1 AS `descripcion`,
 1 AS `precio`,
 1 AS `precio_original`,
 1 AS `categoria_id`,
 1 AS `categoria_nombre`,
 1 AS `marca`,
 1 AS `material`,
 1 AS `color`,
 1 AS `imagen_principal`,
 1 AS `destacado`,
 1 AS `activo`,
 1 AS `tallas_stock`*/;
SET character_set_client = @saved_cs_client;

--
-- Final view structure for view `vista_carrito_completo`
--

/*!50001 DROP VIEW IF EXISTS `vista_carrito_completo`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `vista_carrito_completo` AS select `cc`.`id` AS `id`,`cc`.`usuario_id` AS `usuario_id`,`cc`.`producto_id` AS `producto_id`,`cc`.`talla` AS `talla`,`cc`.`cantidad` AS `cantidad`,`cc`.`created_at` AS `created_at`,`cc`.`updated_at` AS `updated_at`,`p`.`nombre` AS `producto_nombre`,`p`.`precio` AS `precio`,`p`.`imagen_principal` AS `imagen_principal`,`c`.`nombre` AS `categoria_nombre`,(`cc`.`cantidad` * `p`.`precio`) AS `subtotal` from ((`carrito_compras` `cc` join `productos` `p` on((`cc`.`producto_id` = `p`.`id`))) join `categorias` `c` on((`p`.`categoria_id` = `c`.`id`))) */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `vista_productos_completos`
--

/*!50001 DROP VIEW IF EXISTS `vista_productos_completos`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `vista_productos_completos` AS select `p`.`id` AS `id`,`p`.`nombre` AS `nombre`,`p`.`descripcion` AS `descripcion`,`p`.`precio` AS `precio`,`p`.`precio_original` AS `precio_original`,`p`.`categoria_id` AS `categoria_id`,`c`.`nombre` AS `categoria_nombre`,`p`.`marca` AS `marca`,`p`.`material` AS `material`,`p`.`color` AS `color`,`p`.`imagen_principal` AS `imagen_principal`,`p`.`destacado` AS `destacado`,`p`.`activo` AS `activo`,group_concat(json_object('talla',`pt`.`talla`,'stock',`pt`.`stock`) separator ',') AS `tallas_stock` from ((`productos` `p` left join `categorias` `c` on((`p`.`categoria_id` = `c`.`id`))) left join `producto_tallas` `pt` on((`p`.`id` = `pt`.`producto_id`))) group by `p`.`id` */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-07-12 21:35:51
