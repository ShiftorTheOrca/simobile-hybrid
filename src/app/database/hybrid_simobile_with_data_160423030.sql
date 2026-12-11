-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: hybrid_160423030
-- ------------------------------------------------------
-- Server version	8.0.46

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
-- Table structure for table `master_user`
--

DROP TABLE IF EXISTS `master_user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `master_user` (
  `username` varchar(30) NOT NULL,
  `password` varchar(255) DEFAULT NULL,
  `fullname` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `master_user`
--

LOCK TABLES `master_user` WRITE;
/*!40000 ALTER TABLE `master_user` DISABLE KEYS */;
INSERT INTO `master_user` VALUES ('s160423030','160423030','Leonardo Sanjaya'),('user1','ubaya','User One'),('user2','ubaya','User Two'),('user3','ubaya','User Three');
/*!40000 ALTER TABLE `master_user` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pasta_instruction`
--

DROP TABLE IF EXISTS `pasta_instruction`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pasta_instruction` (
  `pasta_id` int NOT NULL,
  `step` int NOT NULL,
  `instruction` varchar(2000) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pasta_instruction`
--

LOCK TABLES `pasta_instruction` WRITE;
/*!40000 ALTER TABLE `pasta_instruction` DISABLE KEYS */;
INSERT INTO `pasta_instruction` VALUES (1,1,'Marinade the salmon fillet for about 10 minutes with mixed herbs and a few drops of lemon juice.'),(1,2,'Mince garlic.'),(1,3,'Glaze salmon with 1 tbsp olive oil and grill in oven for about 8 minutes or until salmon is no longer \"translucent\".'),(1,4,'Cook angel hair pasta in a pot of boiling water for about 2 minutes (until al dente).'),(1,5,'While pasta is cooking, heat the rest of the olive oil over a medium flame and add garlic and chilli flakes.'),(1,6,'When garlic becomes fragrant, turn off the fire.'),(1,7,'Drain pasta and mix it into the olive oil mixture.'),(1,8,'Sprinkle salt and mix.'),(1,9,'Pour pasta onto plates and top with grilled salmon.'),(1,10,'Smear butter on top of salmon and let it melt.'),(1,11,'Garnish with whole chillis and serve.'),(2,1,'Cook Noodles in salted water according to package directions, approx 10-15 minutes.'),(2,2,'Drain well and place in a container (chafing dish or skillet) large enough to allow enough room to toss slippery noodles without accident.'),(2,3,'Place over low heat or sterno.'),(2,4,'Add butter in several hunks to the noodles and stir gently until it melts and coats them well.'),(2,5,'Add the cream and stir in a generous amount of black pepper.'),(2,6,'(Use a peppermill here if you have one).'),(2,7,'Add the cheese, saving a small amount for later use on top of portions (Cheese is sometimes grated into the dish, but I like to have mine ready).'),(2,8,'Stir as mixture thickens and clings to noodles.'),(2,9,'Serve immediately.'),(2,10,'Pass the remaining cheese.'),(3,1,'Preheat oven to 350 degrees.'),(3,2,'In a pan cook butter, salt, pepper and flour and stir until smooth.'),(3,3,'Remove from heat add milk, return to heat and bring to a boil.'),(3,4,'Boil 1 minute.'),(3,5,'Remove from heat and add cheese, stir until melted.'),(3,6,'Pour over elbows, sprinkle with breadcrumbs and bake at 350 degrees for 30 minutes.'),(4,1,'Preheat the oven to 350°.'),(4,2,'Spread the hazelnuts in a pie plate and bake for about 12 minutes, or until the nuts are fragrant and the skins blister. Let cool, then transfer the nuts to a kitchen towel and rub to remove the skins.'),(4,3,'Transfer the nuts to a food processor and pulse until finely ground. Transfer the nuts to a bowl and wipe out the food processor.'),(4,4,'In the food processor, combine the ricotta, goat cheese, mustard and truffle oil and process until smooth and creamy, scraping down the sides of the bowl.'),(4,5,'Transfer the dip to a serving bowl and stir in the hazelnuts.'),(4,6,'Season with salt and white pepper, add a little more truffle oil, if needed, and serve.'),(5,1,'In a large bowl, mix the tobiko, mayonnaise and cream gently until well combined. Set aside.'),(5,2,'Boil a pot of water and cook the pasta according to the instructions on the packet. Drain and run it under cold water to make sure they don’t stick together. Set is aside.'),(5,3,'In a heavy based pan or pot, add the butter and allow it to melt completely before adding the chopped onions and garlic. Fry till fragrant, with caution not to burn it or it will taste bitter.'),(5,4,'Add the salmon marinara and mix it well to make sure it is coated with the buttery onion and garlic mixture. Add the fish stock and allow it simmer for 15 minutes or until the salmon is completely cooked through'),(5,5,'Use a strainer to take the salmon out and place them in the creamy tobiko mixture, reserving the liquid in the pot.  '),(5,6,'To serve, place some pasta and salmon on a plate, and add some mentaiko sauce. Top the pasta with a soft boil egg and sprinkle with some shredded nori. Cut through the egg and allow the egg yolk to flavour and thicken the sauce. ENJOY!'),(0,12,''),(0,1,'Test add instruction 1'),(0,12,'aaa'),(0,12,''),(0,12,''),(0,12,'asasas'),(1,12,'aaaa'),(4,7,'Test add instruction'),(6,12,''),(6,0,'asas'),(6,1,''),(6,1,'ddd'),(6,1,''),(6,1,''),(1,13,'ins no. 13'),(17,1,'[Manual Add] Marinade the salmon fillet for about 10 minutes with mixed herbs and a few drops of lemon juice.'),(17,2,'[Manual Add] Mince garlic.'),(17,3,'[Manual Add] Glaze salmon with 1 tbsp olive oil and grill in oven for about 8 minutes or until salmon is no longer \"translucent\".'),(19,1,'[Manual Add] Marinade the salmon fillet for about 10 minutes with mixed herbs and a few drops of lemon juice.'),(19,2,'[Manual Add] Mince garlic.'),(19,3,'[Manual Add] Glaze salmon with 1 tbsp olive oil and grill in oven for about 8 minutes or until salmon is no longer \"translucent\".'),(19,4,'[Manual Add] Cook angel hair pasta in a pot of boiling water for about 2 minutes (until al dente).'),(19,5,'[Manual Add] While pasta is cooking, heat the rest of the olive oil over a medium flame and add garlic and chilli flakes.'),(19,6,'[Manual Add] When garlic becomes fragrant, turn off the fire.'),(19,7,'[Manual Add] Drain pasta and mix it into the olive oil mixture.'),(19,8,'[Manual Add] Sprinkle salt and mix.'),(19,9,'[Manual Add] Pour pasta onto plates and top with grilled salmon.'),(19,10,'[Manual Add] Smear butter on top of salmon and let it melt.\')'),(19,11,'[Manual Add] Garnish with whole chillis and serve.'),(19,12,'[Manual Add] ^ ya, semua di atas di-add secara manual melalui \'Add new instruction\' di bawah ini'),(6,7,'Test'),(8,1,'Test 1'),(8,2,'Test 2'),(2,11,'[Test Add Instruction API] Test'),(21,1,'Ambil foto'),(21,2,'Upload foto');
/*!40000 ALTER TABLE `pasta_instruction` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pastas`
--

DROP TABLE IF EXISTS `pastas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pastas` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(50) NOT NULL,
  `url` varchar(200) NOT NULL,
  `description` varchar(500) NOT NULL,
  `price` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pastas`
--

LOCK TABLES `pastas` WRITE;
/*!40000 ALTER TABLE `pastas` DISABLE KEYS */;
INSERT INTO `pastas` VALUES (2,'CLASSIC FETTUCCINE','https://iambaker.net/wp-content/uploads/2015/04/alfredo-2-800x879.jpg','Pasta Fettuccine, Daging Ayam Asap, Saus Creamy dengan Chicken Strip dibalur Cream Cheese Mayo dan Beef Bits',35000),(3,'CHEESE LAVA','https://i.pinimg.com/736x/ef/7a/05/ef7a05077502aacd9747d3c971d7bdf9.jpg','Pasta Fusilli, Pepperoni Sapi, Saus Keju Cheddar, Beef Bits dengan Saus Cheese Fondue',38000),(4,'[Test Edit API 3] CREAMY TRUFFLE','https://vikalinka.com/wp-content/uploads/2021/02/Truffle-Oil-Pasta-1.jpg','Pasta Penne, Sosis Beef Chorizo,Bayam, Saus Alfredo, dan Truffle Oil',42000),(5,'SALMON MENTAIKO','https://media-cdn.tripadvisor.com/media/photo-s/14/25/1b/0b/salmon-ikura-mentaiko.jpg','Pasta Spaghetti, Ikan Salmon Fillet, Saus Mayo Mentai, dan Nori.',56000),(6,'[Test API Add & Edit 1] SHRIMP SCAMPI','http://unos.com/wp-content/uploads/2025/07/Pasta_ShrimpScampi_8-20_300.jpg','[Test API Add & Edit 1] Shrimp sautéed with garlic, diced tomatoes and basil in a white wine sauce on vermicelli with parmesan',42000),(8,'[Test Edit API 2] CREAMY WHITE SAUCE PASTA','https://www.cookwithkushi.com/wp-content/uploads/2016/07/best_white_sauce_pasta_bechamel_sauce-500x500.jpg','a quick, classic dish made with a butter, flour, and milk base, tossed with short pasta and customized vegetables',30000),(18,'[Test Add API 2] CHICKEN SPINOCCOLI','http://unos.com/wp-content/uploads/2025/07/Pasta_ChickenSpinoccoli_8-20_300.jpg','Our housemade chicken roulade filled with mozzarella, feta, broccoli, spinach, tomatoes, garlic and basil, on top of penne tossed with sautéed pesto, alfredo and our chunky vine-ripened tomato sauce.',36000),(19,'[Test Add & Edit API 3] SALMON AGLIO OLIO','https://shiokmanrecipes.com/wp-content/uploads/2021/03/Shiokman-Recipes-2-1.png','Pasta Spaghetti, Cabai, Paprika Hijau, Bawang Putih dengan Salmon Panggang',38000),(20,'test camera','','asas',38000),(21,'test camera 2','https://ubaya.cloud/hybrid/160423030/images/test camera 2.png','aa',42000),(22,'Test Add Pasta 3','https://ubaya.fun/hybrid/160423030/images/Test Add Pasta 3.png','Ya',36000);
/*!40000 ALTER TABLE `pastas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `position`
--

DROP TABLE IF EXISTS `position`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `position` (
  `id` int NOT NULL AUTO_INCREMENT,
  `coor_x` double NOT NULL,
  `coor_y` double NOT NULL,
  `timestamp` timestamp NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=34 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `position`
--

LOCK TABLES `position` WRITE;
/*!40000 ALTER TABLE `position` DISABLE KEYS */;
INSERT INTO `position` VALUES (1,-7.280403,112.782478,'2026-11-25 06:48:58'),(2,-7.280305141118976,112.78216192156013,'2026-11-25 06:48:58'),(3,-7.280305141118976,112.78216192156013,'2026-11-25 06:48:58'),(4,-7.280305141118976,112.78216192156013,'2026-11-25 06:48:58'),(5,-7.280305141118976,112.78216192156013,'2026-11-25 06:48:58'),(6,-7.280685,112.785619,'2026-11-25 06:48:58'),(7,-7.280685,112.785619,'2026-11-25 06:48:58'),(8,-7.280685,112.785619,'2026-11-25 06:48:58'),(9,-7.280685,112.785619,'2026-11-25 06:48:58'),(10,-7.279859,112.78897,'2026-11-25 06:48:58'),(11,-7.279859,112.78897,'2026-11-25 06:48:58'),(12,-7.279859,112.78897,'2026-11-25 06:48:58'),(13,-7.279859,112.78897,'2026-11-25 06:48:58'),(14,-7.271637,112.773677,'2026-11-25 06:48:58'),(15,-7.271637,112.773677,'2026-11-25 06:48:58'),(16,-7.271637,112.773677,'2026-11-25 06:48:58');
/*!40000 ALTER TABLE `position` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sim_categories`
--

DROP TABLE IF EXISTS `sim_categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sim_categories` (
  `id_category` int NOT NULL AUTO_INCREMENT,
  `name` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`id_category`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sim_categories`
--

LOCK TABLES `sim_categories` WRITE;
/*!40000 ALTER TABLE `sim_categories` DISABLE KEYS */;
INSERT INTO `sim_categories` VALUES (1,'Makanan Segar'),(2,'Makanan Olahan dan Kemasan'),(3,'Minuman'),(4,'Barang Rumah Tangga'),(5,'Pakaian dan Perlengkapan Pribadi'),(6,'Peralatan Elektronik dan Barang-Barang Rumah Tangg'),(7,'Perlengkapan Bayi dan Anak-Anak'),(8,'Alat Tulis dan Perlengkapan Kantor'),(9,'Kecantikan dan Perawatan Pribadi'),(10,'Obat-Obatan dan Produk Kesehatan'),(11,'Hewan Peliharaan'),(12,'Produk Organik dan Kesehatan'),(13,'Lain-lain');
/*!40000 ALTER TABLE `sim_categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sim_detail_transaksi`
--

DROP TABLE IF EXISTS `sim_detail_transaksi`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sim_detail_transaksi` (
  `id_transaksi` int NOT NULL,
  `id_product` int NOT NULL,
  `jumlah` int DEFAULT NULL,
  `harga_jual` double DEFAULT NULL,
  PRIMARY KEY (`id_transaksi`,`id_product`),
  KEY `fk_transaksi_has_products_products1_idx` (`id_product`),
  KEY `fk_transaksi_has_products_transaksi1_idx` (`id_transaksi`),
  CONSTRAINT `fk_transaksi_has_products_products1` FOREIGN KEY (`id_product`) REFERENCES `sim_products` (`id_product`),
  CONSTRAINT `fk_transaksi_has_products_transaksi1` FOREIGN KEY (`id_transaksi`) REFERENCES `sim_transaksi` (`id_transaksi`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sim_detail_transaksi`
--

LOCK TABLES `sim_detail_transaksi` WRITE;
/*!40000 ALTER TABLE `sim_detail_transaksi` DISABLE KEYS */;
INSERT INTO `sim_detail_transaksi` VALUES (1,4,3,13000),(1,6,3,2000),(1,10,1,10000),(2,6,2,2000),(2,7,2,50000),(2,9,2,5000),(3,2,1,32000),(3,3,1,31000),(3,8,1,30000),(4,5,2,15000),(4,6,2,2000),(4,10,2,10000),(5,1,3,30000),(5,10,2,10000),(6,4,2,13000),(6,6,2,2000),(6,9,2,5000),(7,6,1,2000),(7,7,1,50000),(7,10,1,10000),(8,2,2,32000),(8,8,1,30000),(8,9,1,5000),(9,4,1,13000),(9,5,3,15000),(9,6,3,2000),(9,9,4,5000),(10,1,2,30000),(10,9,2,5000);
/*!40000 ALTER TABLE `sim_detail_transaksi` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sim_products`
--

DROP TABLE IF EXISTS `sim_products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sim_products` (
  `id_product` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) DEFAULT NULL,
  `id_category` int NOT NULL,
  `description` text,
  `purchase_price` double DEFAULT NULL,
  `sale_price` double DEFAULT NULL,
  `stock` int DEFAULT NULL,
  `url` text,
  PRIMARY KEY (`id_product`),
  KEY `fk_products_categories_idx` (`id_category`),
  CONSTRAINT `fk_products_categories` FOREIGN KEY (`id_category`) REFERENCES `sim_categories` (`id_category`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sim_products`
--

LOCK TABLES `sim_products` WRITE;
/*!40000 ALTER TABLE `sim_products` DISABLE KEYS */;
INSERT INTO `sim_products` VALUES (1,'Banoffee Original',2,'ini coba nulis deskripsi sg ga terlalu panjang.',12000,30000,40,'https://www.foodandwine.com/thmb/yboQhtuPBJ9aw0TmrZwEOUHguqc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/banofee-pie-FT-RECIPE0325-d3b7ade5ed654806904775dcfe0f99cb.jpg'),(2,'Banoffee Oreo',2,'deskripsi lagi sg rodok lebih panjang dari sebelum e, tapi ak gatau mau nulis apa. ',15000,32000,25,NULL),(3,'Banoffee Extra Coffee',2,'jadi ceritanya ini harus e mau nyoba nulis deskripsi (lagi) sg paling panjang. Masalah e, ak ga pinter dalam ngarang sesuatu sg panjang (see more: nilai KBI-ku C dengan NA 59). Jadi aku nulis tulisan rodok gblg kek gini biar panjang. ',13000,31000,10,NULL),(4,'Ayam Geprek',1,'Geprek\'e Marita oenak tpi skrg mahal',9000,13000,50,'https://i.gojekapi.com/darkroom/gofood-indonesia/v2/images/uploads/83af0095-1626-4b1f-b0a0-11562bfbde8f_ebd9b4c9-fc38-4703-ad5b-a194a494760f_Go-Biz_20190920_090856.jpeg'),(5,'Cumi Hytam Pak Kris',1,'ea beli film bajakan ya?',12000,15000,35,'https://preview.redd.it/self-explanatory-v0-feghu776ydf81.jpg?width=640&crop=smart&auto=webp&s=b1782492ae492927093d7b2e6816f4cac78ad5d3'),(6,'Nasi Putih',1,'niSi piTiH',1000,2000,100,'https://akcdn.detik.net.id/visual/2019/07/09/5eb5d75b-7eae-4e9c-8a94-1b3a536891ec_169.jpeg'),(7,'Rendang',1,'gnadneR',30000,50000,20,'https://www.astronauts.id/blog/wp-content/uploads/2023/03/Resep-Rendang-Daging-Sapi-Untuk-Lebaran-Gurih-dan-Nikmat-1024x683.jpg'),(8,'Strawfee',2,'ze forbiden straufi',25000,30000,5,NULL),(9,'Teh Botol',3,'the',2000,5000,10,NULL),(10,'Kopi Instant',3,'banoffee gapake pisang, karamel, regal, tapi ditambahin air',7000,10000,75,NULL);
/*!40000 ALTER TABLE `sim_products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sim_transaksi`
--

DROP TABLE IF EXISTS `sim_transaksi`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sim_transaksi` (
  `id_transaksi` int NOT NULL AUTO_INCREMENT,
  `tanggal` timestamp NULL DEFAULT NULL,
  `total` double DEFAULT NULL,
  PRIMARY KEY (`id_transaksi`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sim_transaksi`
--

LOCK TABLES `sim_transaksi` WRITE;
/*!40000 ALTER TABLE `sim_transaksi` DISABLE KEYS */;
INSERT INTO `sim_transaksi` VALUES (1,'2026-08-29 13:40:00',55000),(2,'2026-08-30 19:50:00',114000),(3,'2026-09-02 18:30:00',93000),(4,'2026-09-03 12:20:00',54000),(5,'2026-09-03 15:10:00',110000),(6,'2026-09-05 18:45:00',40000),(7,'2026-09-04 09:00:00',62000),(8,'2026-09-04 11:30:00',99000),(9,'2026-09-04 13:15:00',84000),(10,'2026-09-06 10:25:00',70000);
/*!40000 ALTER TABLE `sim_transaksi` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sim_user`
--

DROP TABLE IF EXISTS `sim_user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sim_user` (
  `username` varchar(50) NOT NULL,
  `password` varchar(255) DEFAULT NULL,
  `fullname` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sim_user`
--

LOCK TABLES `sim_user` WRITE;
/*!40000 ALTER TABLE `sim_user` DISABLE KEYS */;
INSERT INTO `sim_user` VALUES ('s160423005','160423005','Louis Januardy Citra'),('s160423030','160423030','Leonardo Sanjaya'),('s160423077','160423077','Nelson Ahli'),('s160423085','160423085','Steven Gunawan');
/*!40000 ALTER TABLE `sim_user` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-11 23:23:04
