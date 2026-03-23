-- MySQL schema for blowing_it_stories table
-- Run this in phpMyAdmin first, before running seed-stories.sql

CREATE TABLE blowing_it_stories (
  id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
  title VARCHAR(255) NOT NULL,
  category VARCHAR(50) NOT NULL,
  failure TEXT NOT NULL,
  lesson_learned TEXT NOT NULL,
  anonymous BOOLEAN NOT NULL DEFAULT FALSE,
  username VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_created_at (created_at DESC),
  INDEX idx_category (category)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
