# CRUD Application dengan PostgreSQL

Aplikasi CRUD (Create, Read, Update, Delete) sederhana menggunakan:
- **Frontend**: HTML, CSS, JavaScript Vanilla
- **Backend**: Node.js, Express
- **Database**: PostgreSQL

## Prerequisites

Pastikan sudah terinstal:
- Node.js (v14 atau lebih baru)
- PostgreSQL (v12 atau lebih baru)
- npm atau yarn

## Instalasi

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Setup Database PostgreSQL**
   
   Buat database baru di PostgreSQL:
   ```sql
   CREATE DATABASE mahasiswa_db;
   ```

3. **Konfigurasi Environment**
   
   Edit file `.env` dan sesuaikan dengan konfigurasi PostgreSQL Anda:
   ```
   DB_USER=postgres
   DB_HOST=localhost
   DB_NAME=mahasiswa_db
   DB_PASSWORD=your_password_here
   DB_PORT=5432
   PORT=3000
   ```

4. **Jalankan Server**
   ```bash
   npm start
   ```
   
   Atau untuk development dengan auto-reload:
   ```bash
   npm run dev
   ```

5. **Buka Aplikasi**
   
   Buka browser dan akses: `http://localhost:3000`

## Struktur Database

Tabel `mahasiswa` akan otomatis dibuat dengan struktur:
```sql
CREATE TABLE mahasiswa (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    nim VARCHAR(20) UNIQUE NOT NULL,
    jurusan VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## API Endpoints

- `GET /api/mahasiswa` - Mendapatkan semua data mahasiswa
- `GET /api/mahasiswa/:id` - Mendapatkan data mahasiswa berdasarkan ID
- `POST /api/mahasiswa` - Menambah data mahasiswa baru
- `PUT /api/mahasiswa/:id` - Mengupdate data mahasiswa
- `DELETE /api/mahasiswa/:id` - Menghapus data mahasiswa
- `GET /api/mahasiswa/search/:query` - Mencari data mahasiswa

## Fitur

✅ Create - Tambah data mahasiswa baru
✅ Read - Tampilkan semua data dalam tabel
✅ Update - Edit data yang sudah ada
✅ Delete - Hapus data dengan konfirmasi
✅ Search - Cari data secara real-time
✅ Validasi - Validasi input dan NIM unik
✅ Responsive - Tampilan mobile-friendly

## Troubleshooting

### Tidak bisa connect ke database
- Pastikan PostgreSQL service sudah berjalan
- Periksa kredensial di file `.env`
- Pastikan database sudah dibuat

### Port sudah digunakan
- Ubah PORT di file `.env`
- Atau stop aplikasi yang menggunakan port tersebut

## License

MIT
