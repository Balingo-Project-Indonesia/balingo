# Balingo

![Balingo](./public/assets/landing/logo-green.svg)

**Balingo** adalah platform web edukasi interaktif untuk membantu siswa mempelajari **Aksara Bali** secara menyeluruh dengan perpaduan budaya dan edukasi modern. Pada fase MVP, Balingo dirancang khusus untuk siswa Sekolah Dasar (SD) dengan pengalaman belajar yang ringan, ramah layar sentuh, dan menyenangkan melalui materi singkat, kuis interaktif, serta sistem gamifikasi.

## Status MVP Saat Ini

Pengembangan saat ini berada pada **tahap awal fondasi frontend**:

- Halaman **Landing Page (`/`)** telah selesai dibangun secara responsif (mobile `360px+` hingga desktop `1440px`) lengkap dengan aset visual resmi Balingo.
- Halaman placeholder **`/login`** telah disiapkan untuk menghubungkan alur masuk siswa.
- Fondasi autentikasi backend, basis data, dan modul pembelajaran belum diintegrasikan pada tahap ini.

## Rencana Selanjutnya

1. **Fondasi Data & Autentikasi:** Menyiapkan skema basis data Drizzle ORM (PostgreSQL/Supabase) beserta sistem login _pre-seeded_ (`Username` / `NIS` dan `PIN`).
2. **Menu Belajar & Materi:** Membangun _Learning Path_ sekuensial untuk **18 Aksara Wianjana** dan **10 Angka Bali (0-9)** lengkap dengan materi pengenalan dan panduan menulis statis.
3. **Kuis Interaktif & Menu Latihan:** Mengimplementasikan sesi evaluasi dan 10 level latihan dengan tipe soal _Multiple Choice_, _True/False_, dan _Cocokkan Kata_ (_matching_), serta mekanisme 5 Hearts pada Menu Latihan.
4. **Gamifikasi & Animasi:** Menghubungkan sistem XP, kurva level, _Daily Streak_ (WITA), Misi Harian Statis, saldo _Kepeng_, dan animasi Rive.
