CREATE DATABASE IF NOT EXISTS busway
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE busway;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS payments, passengers, schedule_seats, bookings,
  dropping_points, boarding_points, seats, bus_schedules, buses,
  routes, bus_operators, users;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. users - customers AND admins; role decides what they can access
CREATE TABLE users (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name     VARCHAR(100) NOT NULL,
  email         VARCHAR(150) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  phone         VARCHAR(15),
  role          ENUM('customer','admin') NOT NULL DEFAULT 'customer',
  created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT uq_users_email UNIQUE (email)
) ENGINE=InnoDB;

-- 2. bus_operators
CREATE TABLE bus_operators (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  logo_url      VARCHAR(255),
  contact_email VARCHAR(150),
  contact_phone VARCHAR(15),
  CONSTRAINT uq_operator_name UNIQUE (name)
) ENGINE=InnoDB;

-- 3. routes - a city pair, not a specific trip
CREATE TABLE routes (
  id               INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  source_city      VARCHAR(100) NOT NULL,
  destination_city VARCHAR(100) NOT NULL,
  distance_km      DECIMAL(6,2),
  CONSTRAINT uq_route_pair UNIQUE (source_city, destination_city),
  INDEX idx_route_search (source_city, destination_city)
) ENGINE=InnoDB;

-- 4. buses - physical vehicles
CREATE TABLE buses (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  operator_id   INT UNSIGNED NOT NULL,
  bus_number    VARCHAR(20) NOT NULL,
  bus_type      ENUM('AC','Non-AC') NOT NULL,
  seat_category ENUM('Seater','Sleeper','Semi-Sleeper') NOT NULL,
  layout_code   VARCHAR(20) NOT NULL,
  total_seats   INT UNSIGNED NOT NULL,
  amenities     JSON,
  created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT uq_bus_number UNIQUE (bus_number),
  CONSTRAINT fk_bus_operator FOREIGN KEY (operator_id) REFERENCES bus_operators(id)
) ENGINE=InnoDB;

-- 5. bus_schedules - one specific trip: this bus, this route, this date
CREATE TABLE bus_schedules (
  id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  bus_id         INT UNSIGNED NOT NULL,
  route_id       INT UNSIGNED NOT NULL,
  journey_date   DATE NOT NULL,
  departure_time TIME NOT NULL,
  arrival_time   TIME NOT NULL,
  price_per_seat DECIMAL(8,2) NOT NULL,
  status         ENUM('scheduled','cancelled','completed') NOT NULL DEFAULT 'scheduled',
  created_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_schedule_bus FOREIGN KEY (bus_id) REFERENCES buses(id),
  CONSTRAINT fk_schedule_route FOREIGN KEY (route_id) REFERENCES routes(id),
  CONSTRAINT uq_bus_timeslot UNIQUE (bus_id, journey_date, departure_time),
  INDEX idx_schedule_search (route_id, journey_date)
) ENGINE=InnoDB;

-- 6. seats - the static seat map for one bus; doesn't change trip to trip
CREATE TABLE seats (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  bus_id       INT UNSIGNED NOT NULL,
  seat_number  VARCHAR(5) NOT NULL,
  deck         ENUM('Lower','Upper') NOT NULL DEFAULT 'Lower',
  seat_type    ENUM('Seater','Sleeper') NOT NULL,
  position_row TINYINT UNSIGNED NOT NULL,
  position_col TINYINT UNSIGNED NOT NULL
) ENGINE=InnoDB;

-- Note: Lines 91-152 omitted in source document screenshots (bookings, schedule_seats, boarding_points, dropping_points)
-- 11. passengers (lines 153-166)
CREATE TABLE passengers (
  id               INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  booking_id       INT UNSIGNED NOT NULL,
  schedule_seat_id INT UNSIGNED NOT NULL,
  full_name        VARCHAR(100) NOT NULL,
  age              TINYINT UNSIGNED NOT NULL,
  gender           ENUM('Male','Female','Other') NOT NULL,
  contact_number   VARCHAR(15),
  email            VARCHAR(150),
  CONSTRAINT fk_passenger_booking FOREIGN KEY (booking_id) REFERENCES bookings(id),
  CONSTRAINT fk_passenger_seat FOREIGN KEY (schedule_seat_id) REFERENCES schedule_seats(id),
  CONSTRAINT uq_passenger_booking_seat UNIQUE (booking_id, schedule_seat_id)
) ENGINE=InnoDB;

-- 12. payments
CREATE TABLE payments (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  booking_id      INT UNSIGNED NOT NULL,
  method          ENUM('UPI','Card','NetBanking') NOT NULL,
  amount          DECIMAL(9,2) NOT NULL,
  status          ENUM('success','failed') NOT NULL,
  transaction_ref VARCHAR(50),
  paid_at         TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_payment_booking FOREIGN KEY (booking_id) REFERENCES bookings(id),
  CONSTRAINT uq_payment_booking UNIQUE (booking_id)
) ENGINE=InnoDB;
