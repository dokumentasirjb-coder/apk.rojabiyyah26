# PRD: Aplikasi Web Administrasi Rojabiyyah 2026

**Versi Dokumen:** 3.1 (Sinkronisasi Fitur AI Chatbot, WhatsApp Gateway, Privasi Direktori Anggota & Audit Keamanan Pra-Rilis)  
**Tumpukan Teknologi:** Laravel 11 (RESTful API) + Vue.js 3 SPA (Vite + Pinia + TailwindCSS) + MySQL 8  
**Bahasa Antarmuka:** Bahasa Indonesia  
**Lisensi & Hak Cipta:** © 2026 Panitia Media Haul Ke-5 Al-Maghfurlah K.H. Moch. Djamaluddin Achmad & Rojabiyyah 2026, Pondok Pesantren Al-Muhibbin Tambakberas Jombang.

---

## Daftar Isi

1. [Ringkasan Eksekutif & Identitas Sistem](#1-ringkasan-eksekutif--identitas-sistem)
2. [Arsitektur, Tumpukan Teknologi & Standar Keamanan](#2-arsitektur-tumpukan-teknologi--standar-keamanan)
3. [Peran Pengguna & Matriks Hak Akses (RBAC)](#3-peran-pengguna--matriks-hak-akses-rbac)
4. [Kebutuhan Fungsional & Spesifikasi Fitur Terintegrasi](#4-kebutuhan-fungsional--spesifikasi-fitur-terintegrasi)
   - [4.1 Portal Login Vristo Auth-Cover & Registrasi Mandiri 2 Jalur](#41-portal-login-vristo-auth-cover--registrasi-mandiri-2-jalur)
   - [4.2 Direktori Data Anggota Global, Impor Spreadsheet & Privasi Peran](#42-direktori-data-anggota-global-impor-spreadsheet--privasi-peran)
   - [4.3 Pemisahan Inventaris Internal vs. Pinjaman Lembaga Mitra](#43-pemisahan-inventaris-internal-vs-pinjaman-lembaga-mitra)
   - [4.4 Sirkulasi Peminjaman & Surat Bukti Peminjaman (PDF + QR)](#44-sirkulasi-peminjaman--surat-bukti-peminjaman-pdf--qr)
   - [4.5 Tugas Anggota, Titik Posko, Notifikasi WA Otomatis & Pelaporan Lapangan](#45-tugas-anggota-titik-posko-notifikasi-wa-otomatis--pelaporan-lapangan)
   - [4.6 Publikasi Beranda Publik, Asisten AI Gemini, FAQ & Kritik-Saran](#46-publikasi-beranda-publik-asisten-ai-gemini-faq--kritik-saran)
   - [4.7 Rekapitulasi Kas Keuangan & Proteksi Sandi Kas](#47-rekapitulasi-kas-keuangan--proteksi-sandi-kas)
   - [4.8 Pengaturan Sistem Dinamis, Kelola Admin & Pengelolaan Halaman Utama](#48-pengaturan-sistem-dinamis-kelola-admin--pengelolaan-halaman-utama)
   - [4.9 Audit Log & Pusat Pembersihan Data (Danger Zone)](#49-audit-log--pusat-pembersihan-data-danger-zone)
5. [Rancangan Basis Data (Database Schema)](#5-rancangan-basis-data-database-schema)
6. [Daftar Endpoint API Lengkap (`/api/v1`)](#6-daftar-endpoint-api-lengkap-apiv1)
7. [Checklist Kesiapan Hosting & Deployment Pra-Rilis](#7-checklist-kesiapan-hosting--deployment-pra-rilis)
8. [Riwayat Perubahan Dokumen (Changelog)](#8-riwayat-perubahan-dokumen-changelog)

---

## 1. Ringkasan Eksekutif & Identitas Sistem

**Administrasi Rojabiyyah 2026** adalah sistem informasi manajemen dan operasional terpadu yang dirancang khusus untuk mendukung kelancaran perhelatan akbar Haul Ke-5 Masyayikh & Peringatan Isra' Mi'raj (Rojabiyyah 2026) di Pondok Pesantren Al-Muhibbin Tambakberas Jombang.

Sistem ini mentransformasikan birokrasi lapangan manual menjadi alur kerja digital yang transparan, akuntabel, dan realtime, mencakup:
- **Pemisahan Pengelolaan Logistik:** Memisahkan secara ketat aset inventaris internal milik panitia sendiri dengan barang pinjaman dari lembaga/pesantren mitra luar (lengkap dengan pencatatan kelengkapan manual), namun tetap menyatukannya dalam katalog peminjaman yang mudah diakses anggota.
- **Sistem Komando, Tugas Lapangan & Notifikasi WA Otomatis:** Pembagian pos teknis (Proyektor, Fotografer, Videografer, Perkabelan), pengingat tugas otomatis 3 tahap via WhatsApp Gateway, dan pemantauan kondisi pos secara langsung dengan publikasi transparan ke halaman beranda publik.
- **Portal Otentikasi Vristo & Privasi Direktori:** Antarmuka masuk petugas modern berskala enterprise dengan proteksi rate-limiting, serta direktori data anggota global yang menyembunyikan informasi login dan identitas peran pengelola internal.
- **Pusat Rekap Kas LPJ:** Pencatatan arus keuangan kas dengan verifikasi kata sandi tambahan khusus bendahara dan super admin.
- **Transparansi Informasi Publik & Asisten AI:** Beranda publik dinamis yang menyajikan hitung mundur acara, slider dokumentasi, denah proyektor interaktif, kalender acara, jadwal kerja tim, papan pantau laporan lapangan *read-only*, serta widget Asisten AI (terintegrasi Google Gemini API, FAQ & SOP, dan formulir Kritik & Saran).

---

## 2. Arsitektur, Tumpukan Teknologi & Standar Keamanan

### 2.1 Arsitektur Sistem (Decoupled Single Page Application)
```
[ Klien / Browser Web (Desktop & Mobile) ]
                  │
                  ▼ HTTPS
[ Web Server (Nginx / Apache Reverse Proxy) ]
         │                               │
         ▼                               ▼
[ Frontend SPA (Vue 3 + Vite) ]   [ REST API Engine (Laravel 11) ]
                                                 │
                                                 ▼
                                        [ Basis Data MySQL 8 ]
                                        [ File Storage / Uploads ]
                                        [ Gemini AI & WA Gateway API ]
```

### 2.2 Tumpukan Teknologi (Technology Stack)
| Komponen | Teknologi | Keterangan |
|---|---|---|
| **Backend Framework** | Laravel 11.x (PHP 8.2+) | RESTful JSON API, Middleware `CheckRole` (`role:...`), Database Transactions |
| **Autentikasi API** | Laravel Sanctum | Bearer Token / Personal Access Token, Single-Session Revocation |
| **Frontend Framework** | Vue.js 3 (Composition API `<script setup>`) | Single Page Application (SPA), Vue Router 4, Pinia State Management |
| **Peralatan Build & Bundler** | Vite 8 + Rolldown | HMR instan, kompilasi aset cepat, split chunking |
| **CSS & Desain UI** | TailwindCSS 3 + Kustom Vristo Theme | Responsif *mobile-first*, High-Contrast Emerald Palette, Glassmorphism & SVG |
| **Basis Data** | MySQL 8.x / MariaDB 10.6+ | InnoDB Engine, Foreign Key Strict Integrity, Fulltext & Date Indexing |
| **Pembangkit Dokumen** | Barryvdh Laravel DomPDF | Penerbitan Surat Bukti Peminjaman resmi ber-QR Code (`SimpleSoftwareIO/QrCode`) |
| **Ekspor Spreadsheet** | PhpSpreadsheet | Ekspor Excel berformat resmi & impor data anggota/barang/kas |
| **Integrasi Eksternal** | Google Gemini API & WhatsApp Gateway | Asisten AI umum/kontekstual & notifikasi otomatis penugasan lapangan |

### 2.3 Standar Keamanan Sistem
1. **Proteksi Kredensial & Login:** Hash kata sandi menggunakan algoritma Bcrypt bawaan Laravel. Pencocokan login hanya melalui `email`, prefix `@rojabiyyah.id`, atau `member_no` secara eksak (tanpa pencocokan wildcard nama), dilindungi rate limit `throttle:5,1`.
2. **Otorisasi Multi-Lapis (RBAC):** Middleware `auth:sanctum` dan `role:...` (`CheckRole`) pada backend, dipadukan dengan navigation guard Vue Router di frontend. Data sensitif `settings` dipisahkan secara ketat antara `GET /settings/public` (daftar key publik ter-whitelist) dan `GET /settings` (khusus admin, tanpa mengekspos `cash_password` ke non-Super Admin).
3. **Privasi Identitas Pengelola:** Direktori anggota (`GET /members` dan `GET /members/{id}`) menyembunyikan email login dan menyamarkan atribut peran agar daftar Super Admin, Bendahara, dan Admin tidak terekspos di halaman anggota maupun API umum.
4. **Proteksi Akses Modul Kas:** Akses modul keuangan kas dilindungi otentikasi ganda berupa kata sandi akses kas (`/cash/verify-password`) yang hanya dimiliki oleh Super Admin dan Bendahara.
5. **Keamanan Upload, XSS & HTTP Headers:**
   - Sanitasi `escapeHtml()` sebelum konversi markdown pada `v-html` di `AiChatbotModal.vue` untuk mencegah XSS.
   - Direktori `public/uploads/.htaccess` menonaktifkan eksekusi skrip PHP/CGI dan *directory indexing*.
   - Middleware `SecurityHeaders` menyisipkan `X-Frame-Options`, `X-Content-Type-Options`, `X-XSS-Protection`, `Referrer-Policy`, dan `Permissions-Policy`.
   - CORS dibatasi pada origin spesifik (`CORS_ALLOWED_ORIGINS` / `FRONTEND_URL` / `APP_URL`).
6. **Jejak Audit (Audit Logging):** Seluruh mutasi kritis (Login, Penambahan/Perubahan Anggota, Sirkulasi Peminjaman, Mutasi Kas, Perubahan Pengaturan, Reset Data) dicatat beserta aktor, IP Address, dan detail perubahan.

---

## 3. Peran Pengguna & Matriks Hak Akses (RBAC)

Aplikasi menerapkan sistem hak akses berbasis peran berjenjang (*Role-Based Access Control*):

| Peran (*Role*) | Deskripsi Singkat & Tanggung Jawab |
|---|---|
| **Super Admin** | Pemilik sistem tertinggi. Memiliki akses menyeluruh, manajemen akun pengelola admin (`/settings?tab=admins`), pengaturan kunci API & PIN kas, audit log, dan eksekusi Pusat Pembersihan Data (*Danger Zone*). |
| **Admin Operasional** | Pengelola logistik lapangan, manajemen anggota dan divisi, sirkulasi peminjaman, titik posko tugas, pengelolaan konten beranda utama, FAQ/Kritik-Saran, dan verifikasi laporan lapangan. |
| **Bendahara** | Pengelola pembukuan kas kepanitiaan. Memiliki hak penuh atas modul Rekap Uang (`/cash`), pencatatan transaksi masuk/keluar, lampiran nota LPJ, dan ekspor keuangan. |
| **Ketua Divisi / PIC Posko** | Koordinator teknis lapangan yang memantau peminjaman divisi serta menindaklanjuti laporan kondisi posko lapangan. |
| **Anggota / Petugas Lapangan** | Anggota relawan kepanitiaan. Memiliki akses portal mandiri: katalog inventaris internal & pinjaman mitra, permohonan pinjam alat, jadwal pos tugas sendiri, pengiriman laporan lapangan, dan pembaruan profil pribadi (`PUT /profile`). |

### Matriks Hak Akses Modul
| Modul / Fitur | Super Admin | Admin Operasional | Bendahara | Anggota Lapangan | Tamu / Publik |
|---|:---:|:---:|:---:|:---:|:---:|
| **Beranda Publik, AI Chatbot, FAQ & Kritik-Saran** | R | R | R | R | R & Kirim Saran |
| **Portal Login Vristo (`/login`)** | Akses | Akses | Akses | Akses | Akses |
| **Registrasi Mandiri (Akun & Form)** | CRUD | CRUD | R | CRUD | Buat Mandiri |
| **Direktori Data Anggota Global & Impor Excel** | CRUDX | CRUDX | R | R (Global) & U (Profil Sendiri) | – |
| **Divisi Tugas Panitia** | CRUD | CRUD | – | R | – |
| **Inventaris Internal (Milik Sendiri)** | CRUDX | CRUDX | R | R (Katalog) | – |
| **Pinjaman Lembaga Mitra** | CRUDX | CRUDX | R | R (Katalog) | – |
| **Sirkulasi Peminjaman (Approval)** | CRUD | CRUD | – | Ajukan & R | – |
| **Unduh & Verifikasi Surat PDF (QR)** | Cetak | Cetak | – | Cetak Milik | Verifikasi QR |
| **Titik Tugas & Posko Lapangan** | CRUD | CRUD | – | R (Tugas Saya) | – |
| **Laporan Lapangan (Kirim & Tindak Lanjut)** | CRUD | CRUD | – | Buat & R | R (Beranda) |
| **Rekap Uang & Kas (Verifikasi PIN)** | CRUDX | – | CRUDX | – | – |
| **Slider Beranda, Landing Manager & Feedback** | CRUD | CRUD | – | – | R (Publik) |
| **Pengaturan Sistem & Branding** | CRUD | CRUD (Non-PIN/Admin) | – | U (Profil Sendiri) | – |
| **Kelola Pengelola Admin** | CRUD | – | – | – | – |
| **Pusat Pembersihan Data (Danger Zone)** | Eksekusi | – | – | – | – |
| **Audit Logs** | R | R | – | – | – |

*Keterangan: **C** (Create/Buat), **R** (Read/Lihat), **U** (Update/Ubah), **D** (Delete/Hapus), **X** (Export/Unduh Data).*

---

## 4. Kebutuhan Fungsional & Spesifikasi Fitur Terintegrasi

### 4.1 Portal Login Vristo Auth-Cover & Registrasi Mandiri 2 Jalur
1. **Tata Letak Split Cover Card (Vristo Model):**
   - Halaman `/login` menggunakan desain split-card kontras tinggi dengan batas diagonal miring (*slanted polygon clip-path*) pada layar lebar, menampilkan logo dinamis, judul aplikasi, ilustrasi autentikasi, serta form login (`email`, prefix `@rojabiyyah.id`, atau `member_no`).
2. **Dual-Path Registrasi Publik:**
   - **Formulir Pendaftaran Panitia / Relawan (`/register-member`):** Pendataan anggota baru tanpa mewajibkan kepemilikan akun login.
   - **Pendaftaran Akun Login Anggota (`/register-account`):** Pembuatan akun login mandiri ke portal.

### 4.2 Direktori Data Anggota Global, Impor Spreadsheet & Privasi Peran
- **Direktori Data Global (`/members`):** Menampilkan data keanggotaan secara seragam dan netral (Foto/Avatar, Nama Lengkap, ID Anggota `RJB-xxx`, Divisi, Pendidikan, Kelas, Domisili, Ukuran Seragam, No. WA, Status Aktif/Nonaktif).
- **Privasi Akun & Peran:** Informasi email login serta lencana peran (`super_admin`, `bendahara`, `admin`) tidak ditampilkan pada tabel maupun ekspor direktori anggota agar tidak membocorkan struktur pengelola sistem kepada pengguna umum.
- **Statistik & Filter Operasional:** Kartu ringkasan **Total Seluruh Panitia**, **Panitia Aktif Bertugas**, dan **Penugasan Divisi**, lengkap dengan pencarian, filter divisi/domisili/status, pintasan WhatsApp, serta impor/ekspor Excel.
- **Pembaruan Profil Mandiri:** Seluruh pengguna login (termasuk Anggota dan Bendahara) memperbarui profil pribadinya melalui endpoint `PUT /api/v1/profile` di menu Pengaturan Profil.

### 4.3 Pemisahan Inventaris Internal vs. Pinjaman Lembaga Mitra
1. **Menu Data Inventaris Internal (`/inventory`):**
   - Dikhususkan untuk aset milik resmi kepanitiaan Rojabiyyah / Pondok Al-Muhibbin (stok total, tersedia, dipinjam, rusak, kondisi, lokasi, **kelengkapan manual**, dan foto barang).
2. **Menu Pinjaman Lembaga Mitra (`/partner-loans`):**
   - Dikhususkan untuk barang/alat pinjaman dari pondok pesantren mitra atau instansi luar, lengkap dengan data narahubung PIC mitra, tenggat pengembalian, catatan kelengkapan, dan ekspor Excel. Penambahan barang baru dipusatkan pada alur inventaris agar tidak terjadi duplikasi tombol di halaman mitra.
3. **Integrasi Katalog Peminjaman Anggota:**
   - Barang internal dan mitra tampil terpadu di katalog peminjaman dengan penanda kepemilikan yang jelas.

### 4.4 Sirkulasi Peminjaman & Surat Bukti Peminjaman (PDF + QR)
- **Alur Sirkulasi Barang:**  
  `Diajukan (Pending) → Disetujui (Approved) → Diserahkan (Handed Over) → Dikembalikan (Returned)`  
  *(Dengan status alternatif: Ditolak / Dibatalkan).*
- **Reservasi & Validasi Pengembalian:** Stok otomatis dikunci saat disetujui; saat pengembalian, jumlah barang baik/rusak dibatasi maksimal sebesar sisa unit yang masih dipinjam.
- **Surat Bukti Peminjaman Resmi (PDF):** Memuat kop resmi, daftar barang, tanda tangan, dan **Kode QR Verifikasi** (`/verify-loan/:code`).

### 4.5 Tugas Anggota, Titik Posko, Notifikasi WA Otomatis & Pelaporan Lapangan
- **Titik Tugas & Posko Lapangan (`/regions`):** Penetapan pos teknis, PIC pos, jadwal tugas, dan banner prioritas **"Tugas Saya"**.
- **WhatsApp Gateway Otomatis (3x Notifikasi):** Mengirimkan pengingat otomatis saat admin menetapkan tugas, H-10 menit sebelum tugas dimulai, dan saat waktu tugas dimulai (`/assignments/check-reminders`, `/settings/test-wa`).
- **Laporan Lapangan Anggota (`/reports`):** Pelaporan kondisi pos (**Normal**, **Perlu Perhatian**, **Rusak/Kendala**) dengan foto bukti, serta tindak lanjut khusus oleh petugas berwenang (`super_admin`, `admin`, `pic_posko`, `ketua_divisi`).

### 4.6 Publikasi Beranda Publik, Asisten AI Gemini, FAQ & Kritik-Saran
- **Beranda Interaktif (`HomeView.vue`):** Hero banner dinamis, hitung mundur acara, slider dokumentasi, denah penempatan proyektor, kalender acara, jadwal kerja tim, pembagian proyektor, dan papan pantau laporan lapangan *read-only*.
- **Widget Asisten AI (`AiChatbotModal.vue`):**
  - **Tanya AI (Google Gemini):** Terintegrasi dengan backend `POST /api/v1/public/ai-chat` yang memadukan konteks jadwal/acara aplikasi dengan kecerdasan umum Google Gemini API (model dikonfigurasi di backend/pengaturan).
  - **FAQ & SOP:** Daftar tanya-jawab resmi kepanitiaan yang dikelola secara dinamis oleh admin melalui *Kelola Halaman Utama*.
  - **Kritik & Saran:** Formulir masukan publik (`POST /api/v1/public/feedback`) yang tersimpan ke tabel `feedbacks` dan dapat dibaca/ditandai selesai oleh Admin pada menu *Kelola Halaman Utama*.

### 4.7 Rekapitulasi Kas Keuangan & Proteksi Sandi Kas
- **Perlindungan Akses Ganda:** Halaman `/cash` dilindungi verifikasi kata sandi kas (`/cash/verify-password`) khusus Super Admin dan Bendahara (mengembalikan HTTP `422` jika sandi salah agar sesi login pengguna tidak terputus).
- **Pencatatan & LPJ:** Arus dana masuk/keluar, kategori kas (`/cash/categories`), fitur *void* transaksi (`/cash/{id}/void`), bukti nota, serta impor/ekspor Excel.

### 4.8 Pengaturan Sistem Dinamis, Kelola Admin & Pengelolaan Halaman Utama
- **Kelola Halaman Utama (`/landing-manager`):** Mengelola foto denah, jadwal kerja tim, pembagian proyektor, teks hero, kalender acara, **butir FAQ & SOP Chatbot**, serta **kotak masuk Kritik & Saran**.
- **Foto Slider Depan (`/sliders`):** Mengelola banner gambar beranda depan.
- **Pengaturan Sistem (`/settings`):**
  - Mode Sistem (Admin & Super Admin): Identitas & logo, master kategori, divisi tugas panitia, wilayah operasional, lembaga mitra, kolom kustom, WhatsApp Gateway, dan Google Gemini AI.
  - Tab **Kelola Pengelola Admin** (`?tab=admins`): Eksklusif hanya untuk **Super Admin** guna mengangkat/menambah/menghapus akun `super_admin`, `admin`, dan `bendahara`.
  - Mode Profil & Drive (Seluruh User): Pembaruan biodata mandiri (`PUT /profile`), ubah password, dan tautan Google Drive berkas.

### 4.9 Audit Log & Pusat Pembersihan Data (Danger Zone)
- **Audit Logs (`/audit-logs`):** Mencatat aktivitas operasional pengguna (waktu, aktor, modul, aksi, IP Address).
- **Pusat Pembersihan Data / Danger Zone (`/danger-zone`):** Eksklusif Super Admin dengan konfirmasi sandi ulang dan frasa `RESET OPERASIONAL`, menjaga data inti sistem tetap utuh.

---

## 5. Rancangan Basis Data (Database Schema)

| Nama Tabel | Deskripsi & Tujuan | Kolom Kunci Utama |
|---|---|---|
| `users` | Akun autentikasi pengguna & hak akses | `id`, `member_no`, `name`, `email`, `password`, `role`, `registration_source`, `phone_wa`, `is_active`, `must_change_password`, `last_login_at` |
| `members` | Profil detail anggota relawan | `id`, `user_id`, `division_id`, `education`, `class`, `domicile`, `uniform_size`, `photo_path`, `address` |
| `divisions` | Master divisi kepanitiaan | `id`, `name`, `description` |
| `inventory_categories` | Kategori barang logistik | `id`, `name`, `type`, `description` |
| `items` | Aset logistik (Internal & Mitra) | `id`, `code`, `name`, `source` (`internal`/`mitra`), `partner_id`, `category_id`, `qty_total`, `qty_available`, `qty_reserved`, `qty_damaged`, `condition`, `storage_location`, `kelengkapan`, `photo_path` |
| `partners` | Data instansi/lembaga mitra | `id`, `name`, `contact`, `phone`, `description`, `return_due_date` |
| `loans` | Transaksi sirkulasi peminjaman | `id`, `loan_no`, `borrower_id`, `purpose`, `status`, `requested_at`, `approved_by`, `approved_at`, `handed_over_at`, `due_at`, `returned_at`, `verification_code`, `photo_proof` |
| `loan_items` | Rincian unit barang dalam peminjaman | `id`, `loan_id`, `item_id`, `qty_requested`, `qty_approved`, `qty_returned`, `condition_out`, `condition_in` |
| `regions` | Posko teknis & titik penugasan | `id`, `code`, `name`, `pic_user_id`, `description` |
| `assignments` | Penugasan anggota & pengingat WA | `id`, `region_id`, `user_id`, `role_in_post`, `start_at`, `end_at`, status reminder otomatis |
| `field_reports` | Laporan kondisi posko lapangan | `id`, `region_id`, `reporter_id`, `status`, `followup_status`, `description` |
| `report_media` | Foto/video bukti laporan lapangan | `id`, `report_id`, `path`, `type` |
| `report_followups` | Riwayat solusi tindak lanjut laporan | `id`, `report_id`, `user_id`, `solution`, `status` |
| `cash_transactions` | Catatan penerimaan & pengeluaran kas | `id`, `type` (`in`/`out`), `amount`, `qty`, `unit_price`, `unit`, `date`, `category_id`, `description`, `pelaksana`, `receipt_path`, `voided_at`, `locked`, `created_by` |
| `cash_categories` | Kategori pos anggaran keuangan | `id`, `name`, `type` |
| `feedbacks` | Kritik & saran dari halaman publik | `id`, `name`, `contact`, `category`, `message`, `is_read` |
| `notifications` | Notifikasi internal portal anggota | `id`, `user_id`, `type`, `data`, `read_at` |
| `sliders` | Banner gambar slider beranda depan | `id`, `title`, `description`, `image_path`, `sort_order`, `is_active` |
| `settings` | Konfigurasi sistem dinamis (Key-Value) | `id`, `key` (unik), `value` (LongText) |
| `audit_logs` | Jejak rekaman aksi audit sistem | `id`, `user_id`, `action`, `entity`, `entity_id`, `old_values`, `new_values`, `ip`, `created_at` |

---

## 6. Daftar Endpoint API Lengkap (`/api/v1`)

### 6.1 Endpoint Publik (Tanpa Autentikasi, dengan Rate Limiting)
- `GET /api/v1/health` : Pemeriksaan status kesehatan server API
- `POST /api/v1/login` : Autentikasi pengguna & penerbitan token Sanctum (`throttle:5,1`)
- `GET /api/v1/public/overview` & `GET /api/v1/public/landing` : Ringkasan beranda, denah, jadwal tim, dan kalender acara
- `GET /api/v1/public/sliders` : Daftar banner slider aktif
- `GET /api/v1/public/reports` : Daftar laporan lapangan terpublish (*read-only*)
- `GET /api/v1/public/loans/verify/{code}` : Validasi surat peminjaman melalui QR Code
- `GET /api/v1/settings/public` : Konfigurasi publik ter-whitelist (identitas, FAQ chatbot, jadwal, denah, dll.)
- `GET /api/v1/public/options` : Opsi divisi dan wilayah untuk formulir pendaftaran
- `POST /api/v1/public/register-member` : Pendaftaran mandiri anggota panitia baru (tanpa akun)
- `POST /api/v1/public/register-account` : Pendaftaran mandiri akun login anggota
- `POST /api/v1/public/feedback` : Pengiriman Kritik & Saran dari publik
- `POST /api/v1/public/ai-chat` : Interaksi Chatbot AI (Google Gemini + konteks acara)

### 6.2 Endpoint Terproteksi (`auth:sanctum`, `throttle:60,1`)
- **Autentikasi, Profil & Notifikasi (Semua User):**
  - `POST /logout`, `GET /me`, `PUT /profile`, `POST /password/change`
  - `GET /notifications`, `POST /notifications/mark-read`, `POST /notifications/{id}/read`
- **Dashboard & Katalog Bersama (Read-Only untuk Semua User):**
  - `GET /dashboard/stats`
  - `GET /members`, `GET /members/{id}` *(email disembunyikan & role disamarkan untuk non-Super Admin)*
  - `GET /divisions`, `GET /divisions/{id}`, `GET /items`, `GET /items/{id}`, `GET /inventory-categories`, `GET /categories`, `GET /partners`
  - `GET /regions`, `GET /regions/{id}/assignments`, `GET /assignments`, `GET /sliders`
- **Sirkulasi Peminjaman:**
  - `GET/POST /loans`, `GET /loans/{id}`, `POST /loans/{id}/cancel`, `POST /loans/{id}/return`, `GET /loans/{id}/pdf`
  - `POST /loans/{id}/approve`, `POST /loans/{id}/reject`, `POST /loans/{id}/handover` *(Admin & Super Admin)*
- **Laporan Lapangan:**
  - `GET/POST /reports`, `GET /reports/{id}`
  - `POST /reports/{id}/followups`, `PATCH /reports/{id}/status` *(Super Admin, Admin, PIC Posko, Ketua Divisi)*
- **Rekap Kas (Khusus `super_admin` & `bendahara`):**
  - `POST /cash/verify-password`, `POST /cash/change-password`
  - `GET/POST /cash`, `PUT/DELETE /cash/{id}`, `POST /cash/{id}/void`
  - `GET/POST /cash/transactions`, `PUT/DELETE /cash/transactions/{id}`, `GET/POST /cash/categories`
  - `GET /cash/summary`, `GET /cash/export`, `GET /cash/template`, `POST /cash/import/preview`, `POST /cash/import`
- **Mutasi Administratif (Khusus `super_admin` & `admin`):**
  - Landing & AI/Feedback: `POST /admin/landing/*`, `GET /admin/feedbacks`, `PATCH /admin/feedbacks/{id}/read`, `DELETE /admin/feedbacks/{id}`, `POST /admin/ai/test-gemini`
  - Anggota: `POST /members`, `PUT/DELETE /members/{id}`, `GET /members/export`, `GET /members/template`, `POST /members/import/preview`, `POST /members/import`, `POST /members/{id}/create-account`, `POST /members/{id}/revoke-account`
  - Master Data & Pengaturan: `POST/PUT/DELETE /divisions*`, `POST/PUT/DELETE /items*`, `GET /items/export`, `GET /items/template`, `POST /items/import*`, `POST/DELETE /inventory-categories*`, `POST/PUT/DELETE /partners*`, `POST/PUT/DELETE /regions*`, `POST/DELETE /assignments*`, `POST /assignments/check-reminders`, `POST/PUT/DELETE /sliders*`, `GET/PUT /settings`, `POST /settings/test-wa`, `GET /audit-logs`
- **Eksklusif Super Admin (`role:super_admin`):**
  - `GET /admins`, `GET /admins/candidates`, `POST /admins`, `DELETE /admins/{id}`
  - `POST /danger-zone/preview`, `POST /danger-zone/execute`

---

## 7. Checklist Kesiapan Hosting & Deployment Pra-Rilis

Status kesiapan pada kode (*codebase*) dan langkah wajib saat deploy ke server produksi:

- [x] **Kompilasi Frontend Bersih:** `npm run build` sukses tanpa error dan `npm audit` bebas kerentanan (*0 vulnerabilities*).
- [x] **Struktur Database Lengkap:** Seluruh migrasi tabel (`users`, `members`, `items`, `partners`, `loans`, `regions`, `assignments`, `field_reports`, `cash_transactions`, `feedbacks`, `notifications`, `settings`, `audit_logs`) telah tersedia.
- [x] **Pemisahan Logistik & Privasi Anggota:** Modul Inventaris Internal dan Pinjaman Lembaga Mitra terpisah rapi; direktori anggota tampil global tanpa membocorkan akun/role pengelola.
- [x] **Keamanan Endpoint & Integrasi Halaman:** Seluruh rute kas, profil mandiri (`PUT /profile`), AI chatbot, WA Gateway, RBAC backend, serta `.htaccess` proteksi `uploads` telah terintegrasi.
- [ ] **Konfigurasi `.env` Produksi (Wajib Saat Deploy):** Set `APP_ENV=production`, `APP_DEBUG=false`, `LOG_LEVEL=warning`, `APP_URL=https://domain-anda.com`, `FRONTEND_URL`, `CORS_ALLOWED_ORIGINS`, `SESSION_SECURE_COOKIE=true`, `SESSION_ENCRYPT=true`, dan kredensial MySQL/Gemini/WA produksi.
- [ ] **Web Server & HTTPS (Wajib Saat Deploy):** Arahkan `DocumentRoot` hanya ke direktori `backend/public`, aktifkan SSL/TLS (HTTPS), dan jalankan `composer audit --no-dev` di environment server.
- [ ] **Migrasi & Optimasi Cache Laravel (Wajib Saat Deploy):** Jalankan `php artisan migrate --force`, `php artisan storage:link`, `php artisan config:cache`, `php artisan route:cache`, `php artisan view:cache`, serta siapkan backup database harian.

---

## 8. Riwayat Perubahan Dokumen (Changelog)

| Versi | Tanggal Rilis | Penulis / Pengembang | Deskripsi Pembaruan Utama |
|---|---|---|---|
| **v1.0** | 24 Oktober 2026 | Tim Pengembang | Draf inisial sistem administrasi dan perancangan awal. |
| **v2.0** | 24 Oktober 2026 | Tim Pengembang | Revisi menyeluruh: Penggantian autentikasi ke Laravel Sanctum, penambahan matriks RBAC, spesifikasi peminjaman barang, dan perlindungan keamanan. |
| **v3.0** | 02 November 2026 | Tim Pengembang | Pembaruan pra-hosting: Pemisahan Inventaris Internal vs Mitra, Posko & Pelaporan Lapangan Realtime, Portal Login Vristo, Dual-Path Registrasi, dan proteksi sandi kas. |
| **v3.1** | 04 Desember 2026 | Tim Pengembang | **Sinkronisasi Fitur & Keamanan Terbaru:**<br>1. Penambahan spesifikasi Chatbot AI (Google Gemini API), FAQ & SOP dinamis, serta kotak masuk Kritik & Saran (`feedbacks`).<br>2. Dokumentasi WhatsApp Gateway otomatis 3x pengingat penugasan & notifikasi internal.<br>3. Pembaruan direktori Data Anggota global (penyembunyian info login & peran admin) serta endpoint `PUT /profile` untuk update profil mandiri.<br>4. Penyelarasan daftar endpoint `/api/v1`, tabel database (`kelengkapan`, `feedbacks`, `notifications`), standar keamanan audit, dan checklist deploy produksi. |

---
*Dokumen ini merupakan panduan resmi pengembangan dan operasional teknis Sistem Administrasi Media Rojabiyyah 2026.*
