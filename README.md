<p align="center">
  <img src="./public/assets/landing/logo-green.svg" alt="Balingo" width="180" />
</p>

**Balingo** adalah platform web edukasi interaktif untuk membantu siswa mempelajari **Aksara Bali** secara menyeluruh dengan perpaduan budaya dan edukasi modern. Pada fase MVP, Balingo dirancang khusus untuk siswa Sekolah Dasar (SD) dengan pengalaman belajar yang ringan, ramah layar sentuh, dan menyenangkan melalui materi singkat, kuis interaktif, serta sistem gamifikasi.

## Status MVP Saat Ini

Pengembangan saat ini berada pada **tahap awal fondasi frontend**:

- Halaman **Landing Page (`/`)** telah selesai dibangun secara responsif (mobile `360px+` hingga desktop `1440px`) lengkap dengan aset visual resmi Balingo.
- Halaman placeholder **`/login`** telah disiapkan untuk menghubungkan alur masuk siswa.
- Fondasi autentikasi backend, basis data, dan modul pembelajaran belum diintegrasikan pada tahap ini.

## Rencana Selanjutnya

1. **Fondasi Data & Autentikasi:** Menyiapkan skema basis data Drizzle ORM (PostgreSQL/Supabase) beserta sistem login *pre-seeded* (`Username` / `NIS` dan `PIN`).
2. **Menu Belajar & Materi:** Membangun *Learning Path* sekuensial untuk **18 Aksara Wianjana** dan **10 Angka Bali (0-9)** lengkap dengan materi pengenalan dan panduan menulis statis.
3. **Kuis Interaktif & Menu Latihan:** Mengimplementasikan sesi evaluasi dan 10 level latihan dengan tipe soal *Multiple Choice*, *True/False*, dan *Cocokkan Kata* (*matching*), serta mekanisme 5 Hearts pada Menu Latihan.
4. **Gamifikasi & Animasi:** Menghubungkan sistem XP, kurva level, *Daily Streak* (WITA), Misi Harian Statis, saldo *Kepeng*, dan animasi Rive.
