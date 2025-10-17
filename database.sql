-- Database: mahasiswa_db
-- Buat database terlebih dahulu dengan perintah:
-- CREATE DATABASE mahasiswa_db;

-- Kemudian koneksi ke database dan jalankan script ini

-- Tabel mahasiswa
CREATE TABLE IF NOT EXISTS mahasiswa (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    nim VARCHAR(20) UNIQUE NOT NULL,
    jurusan VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index untuk pencarian lebih cepat
CREATE INDEX IF NOT EXISTS idx_mahasiswa_nama ON mahasiswa(nama);
CREATE INDEX IF NOT EXISTS idx_mahasiswa_nim ON mahasiswa(nim);
CREATE INDEX IF NOT EXISTS idx_mahasiswa_jurusan ON mahasiswa(jurusan);

-- Sample data (opsional)
INSERT INTO mahasiswa (nama, nim, jurusan, email) VALUES
    ('Ahmad Fauzi', '2021001', 'Teknik Informatika', 'ahmad.fauzi@example.com'),
    ('Siti Nurhaliza', '2021002', 'Sistem Informasi', 'siti.nurhaliza@example.com'),
    ('Budi Santoso', '2021003', 'Teknik Komputer', 'budi.santoso@example.com')
ON CONFLICT (nim) DO NOTHING;
