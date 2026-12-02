# 📚 WebLibrary — Sistem Perpustakaan Digital (E-Library)

**WebLibrary** adalah aplikasi perpustakaan digital (_E-Library_) berbasis web dengan sistem peminjaman online dan _Built-in E-Reader_. Proyek ini dirancang untuk memenuhi **Final Project Workshop Desain Web** dengan arsitektur _frontend_ responsif dan simulasi _backend_ persisten menggunakan JavaScript Native (`localStorage`) sehingga dapat di-_hosting_ secara penuh di **GitHub Pages**.

---

## 🎥 Video Demonstrasi

Tonton penjelasan alur lengkap aplikasi (sisi Customer & Admin) serta bedah kode melalui video berikut:

- **Judul Video:** Demo Final Project Workshop Desain Web : Web Library - Sistem Perpustakaan Digital dengan Fitur Peminjaman Online
- **Tautan YouTube:** [Tonton Video Demo di YouTube](https://youtu.be/74acJrLQkdc)

---

## 🌐 Live Demo

Akses aplikasi secara langsung melalui GitHub Pages:
👉 **[https://marcellkurniawan.github.io/Web-Library---PerpustakaanKU/](https://marcellkurniawan.github.io/Web-Library---PerpustakaanKU/)**

---

## 🔑 Akun Demo Pengujian

| Role                   | Email              | Kata Sandi | Akses Halaman                                           |
| :--------------------- | :----------------- | :--------- | :------------------------------------------------------ |
| **Customer (Anggota)** | `user@library.id`  | `user123`  | Beranda, Detail & E-Reader, Riwayat Pinjam              |
| **Administrator**      | `admin@library.id` | `admin123` | Dashboard, Manajemen Buku, Peminjaman, Laporan, Anggota |

---

## ✨ Fitur Utama

### 👤 Halaman Customer (Anggota)

- **Pencarian & Filter Cepat:** Pencarian _real-time_ berdasarkan judul buku, nama penulis, atau nomor ISBN, dilengkapi filter kategori.
- **Katalog & Rekomendasi Buku:** Menampilkan koleksi buku terbaru dan buku pilihan pustakawan lengkap dengan rating rata-rata.
- **Peminjaman Online:** Pengajuan peminjaman dengan pemilihan tanggal pinjam dan batas tanggal kembali melalui dialog konfirmasi.
- **Built-in E-Reader (Kontrol Akses Otomatis):**
  - Konten buku **terkunci** sebelum peminjaman disetujui oleh Admin.
  - Konten buku otomatis **terbuka (_Unlocked_)** setelah disetujui Admin, dilengkapi navigasi antar-bab, pengaturan ukuran huruf (`A-` / `A+`), dan _Dark Mode_.
  - Akses baca otomatis **terkunci kembali** saat buku dikembalikan atau melewati batas tanggal kembali (_Terlambat_).
- **Ulasan & Rating Tunggal:** Anggota hanya dapat memberikan rating dan ulasan pada buku yang pernah dipinjam, dengan batasan maksimal **1 kali ulasan** per buku.

### 🛡️ Halaman Admin

- **Dashboard Statistik:** Ringkasan jumlah koleksi buku, peminjaman aktif, pengajuan _pending_, serta aksi cepat terima/tolak peminjaman.
- **Manajemen Buku (CRUD & Rekomendasi):** Tambah, ubah, dan hapus data buku, mengatur status rekomendasi di beranda, serta mengedit isi bab bacaan untuk E-Reader.
- **Kelola Peminjaman:** Verifikasi pengajuan peminjaman (_Terima_ / _Tolak_) serta pencatatan pengembalian buku.
- **Laporan Aktivitas Bulanan:** Filter riwayat transaksi berdasarkan bulan dan tahun, dilengkapi fitur **Export CSV** dan **Cetak Laporan** (`@media print`).
- **Manajemen Pengguna:** Tambah akun anggota/admin baru serta aktifkan atau nonaktifkan status keanggotaan.

---

## 🔄 Alur Kerja Sistem

```text
[Customer Ajukan Pinjam] ──▶ [Stok Lisensi Berkurang] ──▶ [Status: Menunggu Persetujuan]
                                                                       │
        ┌──────────────────────────────────────────────────────────────┴────────────────────────────────┐
        ▼ (Ditolak Admin)                                                                               ▼ (Disetujui Admin)
[Stok Kembali & Akses Tetap Terkunci]                                                 [Status: Aktif & E-Reader Terbuka]
                                                                                                        │
                                                                                                        ▼ (Dikembalikan / Lewat Batas Waktu)
                                                                                      [E-Reader Terkunci & Bisa Beri 1x Ulasan]
```

---

## 🛠️ Teknologi & Struktur Folder

- **Frontend:** HTML5, CSS3 (Native Custom Styling), Bootstrap 5.3.3, Bootstrap Icons
- **Backend Simulation:** Vanilla JavaScript (ES6+) dengan `localStorage` Database Engine
- **Hosting:** GitHub Pages

```text
web-library/
├── index.html               # Beranda, Pencarian, & Modal Login/Register
├── detail-buku.html         # Detail Buku, Built-in E-Reader, & Ulasan
├── riwayat-buku.html        # Riwayat Peminjaman & Rak Baca Customer
├── admin-dashboard.html     # Dashboard Statistik & Approval Cepat Admin
├── admin-buku.html          # Manajemen Katalog Buku, Bab Bacaan, & Rekomendasi
├── admin-peminjaman.html    # Kontrol Persetujuan & Pengembalian Peminjaman
├── admin-laporan.html       # Laporan Bulanan, Export CSV, & Cetak
├── admin-anggota.html       # Manajemen Akun Pengguna & Anggota
├── css/
│   └── style.css            # Custom CSS Klasik-Modern & Print Stylesheet
├── js/
│   └── app.js               # Database Engine, Auto-Overdue, & E-Reader Logic
└── README.md
```

---

## 🚀 Cara Menjalankan Secara Lokal

1. _Clone_ repository ini ke komputer Anda:
   ```bash
   git clone https://github.com/username/web-library.git
   ```
2. Masuk ke folder proyek:
   ```bash
   cd web-library
   ```
3. Buka file `index.html` langsung di browser atau jalankan menggunakan ekstensi **Live Server** di VS Code.

---

## 👨‍💻 Pengembang

- **Nama:** Marcellino Putra Kurniawan
- **Mata Kuliah:** Workshop Desain Web (Final Project)
