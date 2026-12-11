CREATE DATABASE IF NOT EXISTS masjid_portal;
USE masjid_portal;

-- 1. Users (Roles: 'member' or 'admin')
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('member', 'admin') DEFAULT 'member',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Announcements & Events
CREATE TABLE announcements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    category ENUM('Announcement', 'Event', 'Jummah', 'Urgent') DEFAULT 'Announcement',
    content TEXT NOT NULL,
    event_date DATE NULL,
    image_url VARCHAR(500) NULL,
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- 3. Classes
CREATE TABLE classes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    teacher_name VARCHAR(100) NOT NULL,
    schedule_timing VARCHAR(100) NOT NULL,
    seat_limit INT NOT NULL,
    description TEXT,
    image_url VARCHAR(500) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Class Enrollments
CREATE TABLE enrollments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    class_id INT NOT NULL,
    enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_enrollment (user_id, class_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
);

-- 5. Event Volunteers (Group 11 table)
CREATE TABLE volunteers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    announcement_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_volunteer (user_id, announcement_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (announcement_id) REFERENCES announcements(id) ON DELETE CASCADE
);

-- 6. Finance Categories
CREATE TABLE finance_categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    type ENUM('donation', 'expense') NOT NULL
);

-- 7. Donations
CREATE TABLE donations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    donor_name VARCHAR(100) DEFAULT 'Anonymous',
    amount DECIMAL(10, 2) NOT NULL,
    category_id INT,
    donation_date DATE NOT NULL,
    notes VARCHAR(255),
    FOREIGN KEY (category_id) REFERENCES finance_categories(id) ON DELETE SET NULL
);

-- 8. Expenses
CREATE TABLE expenses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    category_id INT,
    expense_date DATE NOT NULL,
    notes VARCHAR(255),
    FOREIGN KEY (category_id) REFERENCES finance_categories(id) ON DELETE SET NULL
);

-- SEED DATA (10+ records in main tables for demo)
INSERT INTO finance_categories (name, type) VALUES
('General Sadaqah', 'donation'),
('Zakat Fund', 'donation'),
('Masjid Maintenance', 'donation'),
('Electricity & Gas Bills', 'expense'),
('Imam & Staff Stipend', 'expense'),
('Cleaning & Supplies', 'expense');

INSERT INTO announcements (title, category, content, event_date) VALUES
('Jummah Khutbah Topic: Patience in Hardship', 'Jummah', 'Khutbah starts at 1:15 PM sharp. Please arrive early for parking.', '2026-12-18'),
('Annual Seerah Conference', 'Event', 'Join us after Maghrib for talks by guest scholars. Volunteers needed for seating.', '2026-12-20'),
('Winter Blanket Drive', 'Event', 'Collecting warm blankets for needy families in Islamabad. Volunteers needed.', '2026-12-22'),
('Fajr Jamat Timing Update', 'Announcement', 'Starting Monday, Fajr Jamat will be held at 6:15 AM.', NULL),
('Water Cooler Maintenance Notice', 'Urgent', 'Main courtyard water cooler will be under repair tomorrow from 10 AM to 2 PM.', NULL),
('Community Iftar Planning Meeting', 'Event', 'Planning committee meeting in the library hall after Isha.', '2026-12-25'),
('New Quran Hifz Batch Admissions Open', 'Announcement', 'Registrations are now open for the evening Hifz class.', NULL),
('Youth Weekend Cleanup Campaign', 'Event', 'Help keep our masjid courtyard clean this Sunday morning.', '2026-12-27'),
('Weekly Tafseer Circle', 'Announcement', 'Every Thursday after Maghrib in the main prayer hall.', NULL),
('Eid-ul-Fitr Charity Box Collection', 'Urgent', 'Please deposit Zakat-ul-Fitr envelopes in the labeled green box.', NULL);

INSERT INTO classes (title, teacher_name, schedule_timing, seat_limit, description) VALUES
('Tajweed Ul Quran (Beginners)', 'Qari Abdul Basit', 'Mon & Wed - 5:00 PM', 20, 'Learn proper Makharij and basic Tajweed rules.'),
('Nazra Quran for Kids', 'Ustadh Bilal Ahmed', 'Mon to Fri - 4:00 PM', 25, 'Daily Quran reading practice for children aged 6-12.'),
('Tafseer Surah Al-Kahf', 'Mufti Tariq Mahmood', 'Saturday - After Maghrib', 40, 'Detailed verse-by-verse explanation and lessons.'),
('Arabic Grammar Basics', 'Ustadha Ayesha Siddiqua', 'Tue & Thu - 5:30 PM', 15, 'Understand Quranic Arabic vocabulary and sentence structure.'),
('Seerah of the Prophet (PBUH)', 'Sheikh Usman Ghani', 'Sunday - 11:00 AM', 50, 'Complete chronological study of the Prophetic biography.'),
('Hifz Revision Circle', 'Hafiz Hamza Tariq', 'Daily - After Fajr', 12, 'Structured memorization and revision for Huffaz.'),
('Fiqh of Salah & Purification', 'Mufti Tariq Mahmood', 'Friday - After Asr', 35, 'Practical rulings on Wudu, Ghusl, and daily prayers.'),
('Islamic Ethics & Character', 'Ustadha Zainab Bibi', 'Wednesday - 6:00 PM', 20, 'Building Islamic manners in family and community life.'),
('40 Hadith Nawawi Study', 'Sheikh Usman Ghani', 'Thursday - 7:30 PM', 30, 'Memorization and commentary of Imam Nawawi 40 Hadith.'),
('Ramadan Preparation Workshop', 'Qari Abdul Basit', 'Sunday - 4:30 PM', 45, 'Spiritual and practical guide to maximizing Ramadan.');

INSERT INTO donations (donor_name, amount, category_id, donation_date, notes) VALUES
('Ahmed Raza', 5000.00, 1, '2026-12-01', 'Monthly contribution'),
('Anonymous', 15000.00, 2, '2026-12-03', 'Zakat'),
('Fatima Tariq', 3000.00, 3, '2026-12-05', 'For carpet cleaning'),
('Usman Ali', 10000.00, 1, '2026-12-07', 'Jummah charity'),
('Anonymous', 2500.00, 1, '2026-12-10', 'Cash box');

INSERT INTO expenses (title, amount, category_id, expense_date, notes) VALUES
('IESCO Electricity Bill', 18500.00, 4, '2026-12-04', 'November bill'),
('SNGPL Gas Bill', 4200.00, 4, '2026-12-05', 'Geyser heating'),
('Cleaning Detergents & Mops', 2800.00, 6, '2026-12-08', 'Monthly supplies'),
('Sound System Mic Repair', 3500.00, 6, '2026-12-09', 'Main hall mic');