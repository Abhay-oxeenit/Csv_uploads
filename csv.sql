-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 27, 2025 at 10:14 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `csv_project`
--
CREATE DATABASE IF NOT EXISTS `csv_project` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `csv_project`;

-- --------------------------------------------------------

--
-- Table structure for table `master_data`
--

CREATE TABLE `master_data` (
  `id` int(250) NOT NULL,
  `Owner` text DEFAULT NULL,
  `Shipment Created Date/Time` text DEFAULT NULL,
  `Planned PickUp Date` text DEFAULT NULL,
  `LinkEx SO` text DEFAULT NULL,
  `IBLoadID` text DEFAULT NULL,
  `Trailer` text DEFAULT NULL,
  `Shipment ID` text DEFAULT NULL,
  `Shipment Service Option` text DEFAULT NULL,
  `TCN` text DEFAULT NULL,
  `Piece Count of TCN` text DEFAULT NULL,
  `Weight of TCN` text DEFAULT NULL,
  `Is Hazmat` text DEFAULT NULL,
  `Origin Name` text DEFAULT NULL,
  `Origin Addr1` text DEFAULT NULL,
  `Origin Addr2` text DEFAULT NULL,
  `Origin City` text DEFAULT NULL,
  `Origin State` text DEFAULT NULL,
  `Origin Zip` text DEFAULT NULL,
  `Origin Ctry` text DEFAULT NULL,
  `Dest Name` text DEFAULT NULL,
  `Dest Addr1` text DEFAULT NULL,
  `Dest Addr2` text DEFAULT NULL,
  `Dest City` text DEFAULT NULL,
  `Dest State` text DEFAULT NULL,
  `Dest Zip` text DEFAULT NULL,
  `Dest Ctry` text DEFAULT NULL,
  `Note Type` text DEFAULT NULL,
  `Subject` text DEFAULT NULL,
  `Comments` text DEFAULT NULL,
  `Item Id` text DEFAULT NULL,
  `Actual Qty UOM` text DEFAULT NULL,
  `Actual Length` text DEFAULT NULL,
  `Actual Width` text DEFAULT NULL,
  `Actual Height` text DEFAULT NULL,
  `Description` text DEFAULT NULL,
  `OID` text DEFAULT NULL,
  `Shipment Final Destination State` text DEFAULT NULL,
  `Late Pickup Date/Time` text DEFAULT NULL,
  `Inbound Load ID` text DEFAULT NULL,
  `Outbound Load ID` text DEFAULT NULL,
  `Outbound Load Service ID` text DEFAULT NULL,
  `Outbound Load TCN` text DEFAULT NULL,
  `Outbound Load Carrier` text DEFAULT NULL,
  `Outbound Load Last Stop Number` text DEFAULT NULL,
  `MDD` text DEFAULT NULL,
  `Outbound Load Location ID` text DEFAULT NULL,
  `Outbound Load Next Stop Location` text DEFAULT NULL,
  `Optimizer Queue ID` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `master_data`
--

INSERT INTO `master_data` (`id`, `Owner`, `Shipment Created Date/Time`, `Planned PickUp Date`, `LinkEx SO`, `IBLoadID`, `Trailer`, `Shipment ID`, `Shipment Service Option`, `TCN`, `Piece Count of TCN`, `Weight of TCN`, `Is Hazmat`, `Origin Name`, `Origin Addr1`, `Origin Addr2`, `Origin City`, `Origin State`, `Origin Zip`, `Origin Ctry`, `Dest Name`, `Dest Addr1`, `Dest Addr2`, `Dest City`, `Dest State`, `Dest Zip`, `Dest Ctry`, `Note Type`, `Subject`, `Comments`, `Item Id`, `Actual Qty UOM`, `Actual Length`, `Actual Width`, `Actual Height`, `Description`, `OID`, `Shipment Final Destination State`, `Late Pickup Date/Time`, `Inbound Load ID`, `Outbound Load ID`, `Outbound Load Service ID`, `Outbound Load TCN`, `Outbound Load Carrier`, `Outbound Load Last Stop Number`, `MDD`, `Outbound Load Location ID`, `Outbound Load Next Stop Location`, `Optimizer Queue ID`) VALUES
(1, NULL, '11/17/2025 14:26', NULL, NULL, NULL, NULL, '610469240417663', 'T1', NULL, '1', '153', '', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'MI', '11/18/2025 23:30', '1576658', '1576710', 'LTL', 'W56HZW5303H797XXX', 'ESTES EXPRESS LINES', 'NULL', '24-11-2025 22:40', 'W801KK-49738', 'W801KK-49738-W8V4 MI ARNG MATES 1', '228097'),
(2, NULL, '11/18/2025 14:26', NULL, NULL, NULL, NULL, '610469240417663', 'T1', NULL, '1', '153', '', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'MI', '11/18/2025 23:30', '1576658', '1576710', 'LTL', 'W56HZW5303H797XXX', 'ESTES EXPRESS LINES', 'NULL', '24-11-2025 22:40', 'W801KK-49738', 'W801KK-49738-W8V4 MI ARNG MATES 1', '228097'),
(3, 'CGS001', '18-11-2025 02:27', '18-11-2025 23:30', 'SO636671', '1576712', 'AV1-AV1', '610469240217663', 'T1', 'W80J2D31010002LXX', '1', '152', 'FALSE', 'SW3120-36201-DLA DISTRIBUTION ANNISTON TRANS OFFICER 256-676', '7 FRANKFORD AVE BLDG 362', '', 'ANNISTON', 'AL', '36201', 'US', 'Crowley Consolidation ATL? LinkEx c/o ZipShip', '3290 PANTHERSVILLE RD', '', 'DECATUR', 'GA', '30034', 'US', 'Internal', 'Final Address', '17-11-2025 00:00', '610469240217663-W80J2D31010002LXX', 'PLT', '48', '40', '15', 'KIT,POWER SUPPLY', '36628429101', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `master_data`
--
ALTER TABLE `master_data`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `master_data`
--
ALTER TABLE `master_data`
  MODIFY `id` int(250) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
