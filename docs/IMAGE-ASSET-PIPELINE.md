# Alur aset dan kompresi gambar

Tanggal: 22 Desember 2026

## Pilihan alat

Sharp menjadi konverter utama ketika proyek Astro diinisialisasi dan dicatat sebagai dependensi di `package.json`. Server ini saat ini memiliki CLI `sharp` dan `imagemin` di `/home/aapanel/.local/bin/`, tetapi keduanya bukan dependensi repo. Pipeline build harus bisa berjalan tanpa instalasi global.

Astro dapat membuat gambar responsif dari aset yang diimpor dari `src/`, tetapi file di `public/` disalin apa adanya. Karena konten YAML memakai path string, aset `public/images/` perlu dikompresi sebelum dipublikasikan. Bila nanti renderer memakai impor aset lokal, gunakan komponen gambar Astro untuk ukuran responsif.

## Preset awal untuk diuji secara visual

| Peran | Batas ukuran keluaran | Format awal | Kualitas awal |
| --- | --- | --- | --- |
| Hero | 1536 × 900 px | WebP | 84 |
| Kartu | 640 × 400 px | WebP | 82 |
| Gambar sosial | 1200 × 630 px | WebP | 82 |
| Avatar | 160 × 160 px | WebP | 82 |
| Ikon raster | 96 × 96 px | WebP | 82 |

Angka ini berasal dari preset Adyutainfo dan merupakan titik awal, bukan syarat mutu universal. Sesuaikan crop, rasio, dan kualitas pada gambar yang nyata. Jangan upscale sumber yang lebih kecil; periksa fokus subjek agar crop tidak memotong informasi penting.

## Langkah kerja

1. Simpan sumber asli di luar repo jika hanya keluaran terkompresi yang dipakai situs. Catat asal/lisensi aset yang relevan.
2. Tentukan peran gambar dan nama path keluaran yang stabil di `public/images/`.
3. Konversi dengan Sharp ke path sementara atau path baru; pertahankan rasio atau crop sesuai komposisi yang disetujui. Jangan menimpa sumber.
4. Bandingkan tampilan hasil dengan sumber pada ukuran pemakaian, termasuk ponsel. Periksa dimensi dan ukuran file; pilih kualitas terendah yang tetap layak secara visual.
5. Ganti path YAML setelah file keluaran ada. Isi `alt` yang menjelaskan visual bila informatif, atau `alt: ""` bila murni dekoratif.
6. Periksa semua referensi gambar dan hasil build. Untuk hero utama, prioritaskan pemuatan; untuk gambar di bawah layar awal, gunakan lazy loading dan ukuran yang ditetapkan.

Jangan mengubah SVG logo menjadi WebP secara otomatis karena SVG tetap tajam pada berbagai ukuran. Untuk ilustrasi raster, WebP adalah format awal; gunakan AVIF hanya bila perbandingan nyata menunjukkan manfaat tanpa masalah kompatibilitas atau kualitas.

## Sumber pola

- `../adyutainfo/docs/IMAGE-ASSET-PIPELINE.md` dan `scripts/image-styles.mjs`: preset ukuran/kualitas serta alur batch yang tidak menimpa file tanpa instruksi.
- `../adyuta-academy/AGENTS.md`: nama path stabil, aset keluaran saja, alt spesifik, tidak menggambarkan ilustrasi sebagai dokumentasi kegiatan.
- `../tnvcertification/docs/seo-and-images.md`: gambar responsif, SVG untuk vektor, LCP, dan metadata yang akurat.
- `../pusattraining/pusattraining/AGENTS.md`: penggunaan CLI optimasi server sebagai alat lokal, bukan dependensi build.

Dokumentasi teknis: https://sharp.pixelplumbing.com/api-output/ dan https://docs.astro.build/en/guides/images/.
