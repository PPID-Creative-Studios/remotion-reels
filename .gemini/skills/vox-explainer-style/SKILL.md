---
name: vox-explainer-style
description: Gaya video explainer jurnalistik ala Vox / Gastronusa untuk PPID Dishub Kota Depok (tekstur kertas #F4F1EA, highlighter stabilo #FACC15, kliping dokumen, dan host Gita/Hubi).
---
# Vox Explainer Style — PPID Dishub Kota Depok
- Kanvas: `#F4F1EA` dengan grid tipis (`VoxPaperBackground`).
- Sorotan kata kunci: `<VoxHighlighter delay={12}>...</VoxHighlighter>`.
- Kliping dokumen/regulasi: `<VoxDocumentClip tag="..." headline="..." body="..." footnote="..." />`.
- Host narator pojok kanan bawah: `<VoxNarratorBadge character="gita" />` atau `"hubi"`.
- Struktur naskah: Hook masalah warga (0-5d) -> Konteks & data regulasi (5-20d) -> Solusi & dasar hukum resmi (20-30d).
## Pustaka Pose Karakter Resmi (Folder public/)
Gunakan variasi pose berikut agar visual tidak monoton dan selalu sesuaikan dengan konteks narasi:
- **Gita:**
  - gita_bingung.png -> Segmen *Hook Masalah* / pertanyaan retoris di awal video.
  - gita_jelaskan.png -> Narasi penjelasan umum / edukasi kebijakan.
  - gita_tunjuk.png -> Menunjuk arah rute peta, grafik, atau sorotan stabilo.
  - gita_papan.png -> Menampilkan regulasi, jadwal pemberlakuan, atau rambu lalu lintas.
  - gita_jempol.png -> Ajakan tertib berlalu lintas / penutup (*closing*).
- **Hubi:**
  - hubi_bingung.png -> Segmen *Hook Masalah* / pertanyaan retoris di awal video.
  - hubi_jelaskan.png -> Narasi penjelasan umum / edukasi kebijakan.
  - hubi_tunjuk.png -> Menunjuk arah rute peta, grafik, atau sorotan stabilo.
  - hubi_papan.png -> Menampilkan regulasi, jadwal pemberlakuan, atau rambu lalu lintas.
  - hubi_jempol.png -> Ajakan tertib berlalu lintas / penutup (*closing*).

## Pustaka Aset Lingkungan & Infrastruktur (public/props/)
Gunakan aset prop transparan berikut untuk membangun latar jalan raya kota Depok yang hidup (hindari layar kosong melompong):
- props/prop_gedung.png -> Layer belakang (z-index: 1), deretan gedung & ruko perkotaan.
- props/prop_jalan.png -> Layer dasar panggung (z-index: 2), aspal jalan raya & trotoar.
- props/prop_halte.png -> Layer tengah (z-index: 3), halte bus modern khas TransDepok.
- props/prop_pohon.png -> Layer tengah (z-index: 3), pohon peneduh kota (dapat diduplikasi kiri/kanan).
- props/prop_rambu.png -> Layer tengah/depan (z-index: 4), tiang lampu PJU & rambu lalu lintas.
- props/prop_bus.png -> Layer dinamis (z-index: 4), armada bus TransDepok tampak samping (animasikan bergerak melintas).

**Aturan Komposisi Panggung Jalan Raya:**
- Susun secara berlapis (*parallax* ringan): Gedung di belakang -> Jalan raya di bawah -> Halte, Pohon, dan Rambu di atas trotoar -> Karakter Gita/Hubi (z-index: 5) di latar depan.
- Pastikan posisi rambu atau halte tidak bertabrakan tepat di belakang kepala karakter Gita/Hubi maupun teks utama.
