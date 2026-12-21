# 🏁 Blueprint & Konteks Utama: Keenan's Racing Academy

> **Petunjuk Penggunaan:** Simpan file ini. Saat ingin melakukan *update* atau menambah fitur di sesi chat baru, cukup kirim/paste isi file ini agar konteks proyek tetap utuh dan akurat.

## 1. Profil Pengguna & Target Anak
- **Nama Anak:** Keenan (Usia 5 tahun, persiapan masuk SD).
- **Minat Utama:** Mobil & motor balap.
- **Tujuan Belajar:** Menyukai Bahasa Inggris (pembiasaan telinga, kosakata harian, melatih keberanian bicara agar **supel**) dan berhitung benda nyata (1–10).
- **Perangkat Utama:** Laptop Lenovo V14 G3 (layar 14 inci, desain harus pas dalam satu layar tanpa banyak *scroll*).
- **Prinsip UX:** "Dunia Bermain" bukan lembar ujian, tombol besar & *bouncy*, tanpa hukuman keras (salah = goyang lembut + suara *"Oops, try again!"*), durasi sesi ideal **10–15 menit**.

## 2. Identitas Visual & Maskot
- **Maskot:** **Racer Turbo** (karakter helm balap merah dengan mata ramah & senyum lebar).
- **Palet Warna:** Ceria dan lembut di mata (gradasi langit biru `#e0f2fe`, kuning `#fef9c3`, merah balap `#ef4444`, hijau emerald `#10b981`).
- **Font:** `Fredoka` (Google Fonts) — bulat, ramah anak, mudah dibaca.
- **Efek Suara:** Web Audio API (efek *pop*, *success chime*, *gentle wiggle*) + Web Speech API (`en-US` dan `id-ID`).

## 3. Struktur Repositori & Deployment
- **Hosting:** Vercel (terhubung otomatis dengan repositori GitHub).
- **PWA:** Aktif (`manifest.json` + `sw.js`).
- **Struktur File di GitHub (Flat/Root Structure):**
  Semua file berada **rata di paling luar (root)** tanpa subfolder:
  - `index.html` (memanggil `./style.css`, `./data.js`, `./app.js`, `./icon-192.png`)
  - `style.css` (gaya kustom, animasi *float*, *wiggle*, *popIn*, konfeti)
  - `data.js` (seluruh data `numberWords`, `speakPrompts`, `garageCategories`)
  - `app.js` (seluruh logika permainan, audio, TTS, timer, `localStorage`)
  - `manifest.json` (ikon menunjuk ke `./icon-192.png` dan `./icon-512.png`)
  - `sw.js` (cache offline untuk aset di root `./`)
  - `icon-192.png` & `icon-512.png`

## 4. Fitur yang Sudah Aktif Saat Ini
1. **Header & Reward System:**
   - **Timer Belajar:** Pilihan preset `5m`, `10m` (default), `15m`, tombol Play/Pause/Reset. Saat waktu habis muncul modal perayaan *"Waktunya Istirahat, Juara Keenan!"* + bonus bintang.
   - **Skor Persisten (`localStorage`):** Menyimpan jumlah `Bintang` (`keenan_stars`) dan `Trofi` (`keenan_trophies`).
2. **Hitung Mobil & Motor (Counting Game):**
   - 5 Lap per sesi, menghitung benda nyata (mobil/motor) yang bisa diklik satu per satu.
   - **Suara Bilingual Otomatis saat Hover:** Ketika kursor diarahkan ke tombol pilihan angka, suara mengucapkan Bahasa Inggris lalu diikuti Bahasa Indonesia (contoh: *"Five... Lima"*) dengan jeda anti-spam.
3. **Ayo Sapa - Biar Supel! (Speaking Roleplay):**
   - 4 pertanyaan perkenalan diri dengan tombol dengarkan pertanyaan, contoh jawaban suara, dan tombol *"Sudah Jawab! / I Did It!"*.
4. **Garasi Kata (Vocabulary Soundboard):**
   - Dibagi menjadi 5 kategori tab: **Kata Sehari-hari**, **Balap & Kendaraan**, **Warna**, **Hewan**, dan **Alat Sekolah**.

## 5. Aturan Teknis untuk Update Berikutnya
- **Pertahankan struktur path *flat* (`./namafile`)** — jangan mengubah path menjadi `./css/...`, `./js/...`, atau `./icons/...` kecuali diminta secara eksplisit.
- Setiap menambah kosakata atau soal baru, prioritaskan mengedit **`data.js`**.
- Pastikan semua fitur tetap ramah sentuh/klik, responsif untuk layar laptop 14 inci, dan tetap menyertakan pengucapan suara yang ramah anak.
- Jika memperbarui aset di `sw.js`, naikkan versi `CACHE_NAME` (misalnya `keenan-racing-v2`) agar browser mengambil file terbaru.

## 6. Ide Roadmap Pengembangan Selanjutnya
- **Garasi Trofi / Stiker:** Menukar bintang yang terkumpul dengan stiker mobil balap atau warna helm baru.
- **Audio Rekaman Orang Tua:** Opsi mengganti suara TTS pujian dengan rekaman suara asli Mama/Papa.
- **Mode Tambah/Kurang Sederhana:** Berhitung penjumlahan visual (misal: 2 mobil + 1 mobil).
- **Sinkronisasi Cloud (Firebase/Supabase):** Jika suatu saat ingin bintang Keenan sinkron antara laptop dan HP/tablet.