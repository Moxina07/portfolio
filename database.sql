CREATE DATABASE IF NOT EXISTS portfolio_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE portfolio_db;

CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category VARCHAR(50) NOT NULL,
    badge_text VARCHAR(50) NOT NULL,
    badge_class VARCHAR(50) DEFAULT '',
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    tech_stack VARCHAR(150) NOT NULL,
    project_url VARCHAR(255) DEFAULT '#',
    image_url VARCHAR(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    message_code VARCHAR(20) NOT NULL UNIQUE,
    sender_name VARCHAR(150) NOT NULL,
    sender_email VARCHAR(150) NOT NULL,
    subject VARCHAR(200) NOT NULL,
    message_text TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO projects (category, badge_text, badge_class, title, description, tech_stack, project_url, image_url) VALUES
('web', 'Web Sayt', '', 'Grand Registon Hotel', 'Mehmonxona xizmatlari va xonalarni onlayn bron qilish tizimi. PHP va MySQL bazasiga ulangan.', 'HTML, CSS, JS, PHP, MySQL', '#', 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'),
('web', 'Web Sayt', '', 'Edu-Kutubxona Tizimi', 'Elektron va an’anaviy kutubxona katalogi, kitoblarni onlayn band qilish va qoldiqni hisoblash.', 'HTML, CSS, JS, PHP, MySQL', '#', 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80'),
('desktop', 'Desktop (C++)', 'badge-gold', 'Sport Mashg‘ulotlari Kundaligi', 'Qt Creator va C++ yordamida yaratilgan shaxsiy mashg‘ulotlar va natijalarni kuzatish dasturi.', 'C++, Qt 6, SQLite', '#', 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80'),
('cyber', 'Kiberxavfsizlik', 'badge-cyber', 'Network & PE Analyzer Lab', 'Tarmoq portlarini tahlil qilish va binar fayllarni reverse-engineering qilish bo‘yicha laboratoriya ishlari.', 'Linux, Nmap, IDA, C', '#', 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80');
