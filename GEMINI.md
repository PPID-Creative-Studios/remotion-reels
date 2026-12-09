# GEMINI.md - TransDepok Remotion Project

## Project Overview
- Proyek ini adalah video Remotion **TransDepok** untuk PPID Dishub Kota Depok.
- File utama kode Remotion: `src/TransDepokShort.tsx` dan `src/Root.tsx`.
- Skrip sinkronisasi audio/voiceover: `sync_vo.py`.

## Rules & Conventions
1. **Karakter Gita**: Karakter Gita harus statis di posisi proporsional tanpa terpotong (cropped).
2. **Efisiensi Token (Build Policy)**: **JANGAN** pernah menjalankan perintah `npm run build` setelah mengedit kode untuk menghemat token dan waktu eksekusi.

## SKILL TAMBAHAN: PPID DISHUB PRODUCTION GUARDRAILS

### 1. Visual, Layout & Anti-Overlap Rules
- **Safe Zone & Karakter:** Karakter utama (`gita.png` / `hubi.png`) selalu ditempatkan di area bawah (bottom-left atau bottom-right). Kartu informasi (*info card*), teks utama, atau QR Code wajib berada di area atas/tengah (`top: 12%` hingga `55%` pada rasio 1080x1920) dengan `z-index` yang diatur rapi agar tidak pernah menutupi wajah karakter.
- **QR Code & Mockup Protection:** Setiap gambar QR Code (seperti `QrCodeFinal`) atau mockup HP (`MockUpAplikasiTransdepok`) wajib menggunakan `objectFit: 'contain'` dengan padding minimal `16px` dan latar belakang kontras (`#FFFFFF`) agar tidak terpotong (*cropped*) dan tetap bisa di-scan.
- **Ikon Wajib Lucide:** Dilarang menggunakan emoji mentah atau karakter unicode yang berisiko menjadi ikon tanda tanya (`?`). Selalu import ikon dari `lucide-react` (contoh: `Bus`, `MapPin`, `AlertTriangle`, `Clock`, `CheckCircle2`).
- **Anti White-Gap & Audio Sync:** Total `durationInFrames` pada `<Composition>` wajib dihitung presisi dari total durasi audio hasil `sync_vo.py` dikali `fps` (30), ditambah buffer transisi masuk/keluar tanpa menyisakan frame kosong berwarna putih sebelum scene penutup.
- **Dual Aspect Ratio Support:** Setiap komponen video baru harus mendukung props `orientation: 'portrait' | 'landscape'` (1080x1920 untuk Reels/TikTok, 1920x1080 untuk YouTube/layar informasi).

### 2. Copywriting & ElevenLabs v4 Auto-Tagger
Saat diminta membuat atau mengolah naskah dari rilis/kajian teknis, selalu hasilkan 3 output terstruktur:
1. **Naskah VO (ElevenLabs v4 Ready):**
   - Eja semua angka, nominal, tanggal, dan singkatan jalan/instansi (contoh: `Rp6.000` -> `enam ribu rupiah`, `Jl.` -> `Jalan`, `1 Jan 2027` -> `satu Januari dua ribu dua puluh tujuh`, `KPD` -> `Kartu Penyandang Disabilitas`).
   - Pecah kalimat panjang menjadi maksimal 12–15 kata per kalimat untuk jeda napas alami.
   - Sisipkan bracket tags v4 yang relevan seperti `[friendly]`, `[informative]`, `[pause]`, atau `[enthusiastic]`.
2. **Teks On-Screen (Card):** Ringkas poin utama menjadi maksimal 4–6 kata per poin agar terbaca dalam 2 detik.
3. **Caption Medsos:** Bahasa santai, komunikatif khas PPID Dishub Kota Depok, namun tetap akurat secara regulasi.

### 3. Auto-Caption & Audio Sync (`faster-whisper` + `@remotion/captions`)
- Gunakan skrip `python auto_caption.py public/<nama_file>.mp3` setiap kali ada audio VO baru untuk menghasilkan `public/captions.json` (berisi `text`, `startMs`, `endMs`) serta total durasi frame presisi (30 fps).
- Di Remotion, gunakan `@remotion/captions` (`createTikTokStyleCaptions`) untuk merender subtitle dinamis per kata di area aman bawah-tengah (di atas posisi kaki karakter, tanpa menutupi wajah Gita/Hubi).

### 3. Auto-Caption & Audio Sync (`faster-whisper` + `@remotion/captions`)
- Gunakan skrip `python auto_caption.py public/<nama_file>.mp3` setiap kali ada audio VO baru untuk menghasilkan `public/captions.json` (berisi `text`, `startMs`, `endMs`) serta total durasi frame presisi (30 fps).
- Di Remotion, gunakan `@remotion/captions` (`createTikTokStyleCaptions`) untuk merender subtitle dinamis per kata di area aman bawah-tengah (di atas posisi kaki karakter, tanpa menutupi wajah Gita/Hubi).

### 4. Animasi Peta Rute Lalin & Gaya Sketsa (`maplibre-gl` + `@remotion/paths` + `roughjs`)
- **Visualisasi Rute & Simpang:** Untuk konten rekayasa lalu lintas (seperti SSA, penutupan jalan, atau koridor Trans Depok), gunakan `maplibre-gl` dengan tile peta ringan (OpenStreetMap/Carto) yang berpusat di koordinat Kota Depok (`[-6.4025, 106.7942]`) dan animasikan jalur jalan menggunakan `@remotion/paths` (`evolvePath`) disertai pin lokasi simpang dari `lucide-react` (`MapPin`, `Navigation`).
- **Aksen Edukasi Santai:** Gunakan `roughjs` untuk membuat bingkai kotak catatan, lingkaran penyorot (*highlight*), atau panah bergaya sketsa spidol saat menampilkan tips berkendara atau poin edukasi ringan agar tampilan lebih dinamis.

### 4. Database Peta Jalan Depok (`fetch_map.py` + `@remotion/paths` + `roughjs`)
- **Tarik Data Peta Asli:** Sebelum membuat video rekayasa lalu lintas, jalankan `python fetch_map.py <preset_atau_nama> [lat] [lon] [radius]` untuk menyimpan jaringan jalan asli OpenStreetMap ke `public/maps/<nama>.json` (preset tersedia: `enggram_parung_bingung`, `margonda_ramanda`, `margonda_juanda`, `depok_jaya`, `simpang_sengon`).
- **Render Peta Vektor:** Render seluruh ruas jalan dari `roads` di `public/maps/<nama>.json` sebagai latar belakang peta monokrom (jalan utama lebih tebal/terang, jalan lingkungan tipis/redup) lengkap dengan label nama jalan utama (`name`), lalu sorot ruas rekayasa lalin menggunakan `@remotion/paths` (`evolvePath`) dan pin lokasi dari `lucide-react`.
- **Aksen Edukasi Santai:** Gunakan `roughjs` untuk membuat bingkai kotak catatan atau penyorot poin edukasi agar tampilan dinamis.