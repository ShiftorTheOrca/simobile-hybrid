-- MySQL Workbench Forward Engineering

SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0;
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

-- -----------------------------------------------------
-- Schema mydb
-- -----------------------------------------------------
-- -----------------------------------------------------
-- Schema hybrid_160423030
-- -----------------------------------------------------

-- -----------------------------------------------------
-- Schema hybrid_160423030
-- -----------------------------------------------------
CREATE SCHEMA IF NOT EXISTS `hybrid_160423030` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci ;
USE `hybrid_160423030` ;

-- -----------------------------------------------------
-- Table `hybrid_160423030`.`master_user`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `hybrid_160423030`.`master_user` (
  `username` VARCHAR(30) NOT NULL,
  `password` VARCHAR(255) NULL DEFAULT NULL,
  `fullname` VARCHAR(255) NULL DEFAULT NULL,
  PRIMARY KEY (`username`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `hybrid_160423030`.`pasta_instruction`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `hybrid_160423030`.`pasta_instruction` (
  `pasta_id` INT NOT NULL,
  `step` INT NOT NULL,
  `instruction` VARCHAR(2000) NOT NULL)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `hybrid_160423030`.`pastas`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `hybrid_160423030`.`pastas` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(50) NOT NULL,
  `url` VARCHAR(200) NOT NULL,
  `description` VARCHAR(500) NOT NULL,
  `price` INT NOT NULL,
  PRIMARY KEY (`id`))
ENGINE = InnoDB
AUTO_INCREMENT = 23
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `hybrid_160423030`.`position`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `hybrid_160423030`.`position` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `coor_x` DOUBLE NOT NULL,
  `coor_y` DOUBLE NOT NULL,
  `timestamp` TIMESTAMP NOT NULL,
  PRIMARY KEY (`id`))
ENGINE = InnoDB
AUTO_INCREMENT = 34
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `hybrid_160423030`.`sim_categories`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `hybrid_160423030`.`sim_categories` (
  `id_category` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(50) NULL DEFAULT NULL,
  PRIMARY KEY (`id_category`))
ENGINE = InnoDB
AUTO_INCREMENT = 14
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `hybrid_160423030`.`sim_products`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `hybrid_160423030`.`sim_products` (
  `id_product` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NULL DEFAULT NULL,
  `id_category` INT NOT NULL,
  `description` TEXT NULL DEFAULT NULL,
  `purchase_price` DOUBLE NULL DEFAULT NULL,
  `sale_price` DOUBLE NULL DEFAULT NULL,
  `stock` INT NULL DEFAULT NULL,
  `url` TEXT NULL DEFAULT NULL,
  PRIMARY KEY (`id_product`),
  INDEX `fk_products_categories_idx` (`id_category` ASC) VISIBLE,
  CONSTRAINT `fk_products_categories`
    FOREIGN KEY (`id_category`)
    REFERENCES `hybrid_160423030`.`sim_categories` (`id_category`))
ENGINE = InnoDB
AUTO_INCREMENT = 11
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `hybrid_160423030`.`sim_transaksi`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `hybrid_160423030`.`sim_transaksi` (
  `id_transaksi` INT NOT NULL AUTO_INCREMENT,
  `tanggal` TIMESTAMP NULL DEFAULT NULL,
  `total` DOUBLE NULL DEFAULT NULL,
  PRIMARY KEY (`id_transaksi`))
ENGINE = InnoDB
AUTO_INCREMENT = 11
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `hybrid_160423030`.`sim_detail_transaksi`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `hybrid_160423030`.`sim_detail_transaksi` (
  `id_transaksi` INT NOT NULL,
  `id_product` INT NOT NULL,
  `jumlah` INT NULL DEFAULT NULL,
  `harga_jual` DOUBLE NULL DEFAULT NULL,
  PRIMARY KEY (`id_transaksi`, `id_product`),
  INDEX `fk_transaksi_has_products_products1_idx` (`id_product` ASC) VISIBLE,
  INDEX `fk_transaksi_has_products_transaksi1_idx` (`id_transaksi` ASC) VISIBLE,
  CONSTRAINT `fk_transaksi_has_products_products1`
    FOREIGN KEY (`id_product`)
    REFERENCES `hybrid_160423030`.`sim_products` (`id_product`),
  CONSTRAINT `fk_transaksi_has_products_transaksi1`
    FOREIGN KEY (`id_transaksi`)
    REFERENCES `hybrid_160423030`.`sim_transaksi` (`id_transaksi`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `hybrid_160423030`.`sim_user`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `hybrid_160423030`.`sim_user` (
  `username` VARCHAR(50) NOT NULL,
  `password` VARCHAR(255) NULL DEFAULT NULL,
  `fullname` VARCHAR(50) NULL,
  PRIMARY KEY (`username`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


SET SQL_MODE=@OLD_SQL_MODE;
SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS;
SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS;
