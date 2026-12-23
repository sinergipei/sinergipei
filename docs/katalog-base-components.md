# Katalog Base Components PEI Sinergi

Status: tahap fondasi komponen (4/7)  
Branch: `main`

Dokumen ini mencatat base components yang mulai tersedia untuk halaman layanan. Varian visual lanjutan akan dibahas pada tahap 5/7 setelah base component dievaluasi pada konteks halaman nyata.

## 1. Benefit Cards

File: `src/components/BenefitCards.astro`

Tujuan: menyampaikan manfaat atau hasil yang dapat diperoleh organisasi dari pendampingan secara ringkas dan mudah dipindai.

Struktur visual:
- Grid kartu dengan siluet permukaan dan border.
- Penanda nomor sebagai aksen identitas keluarga.
- Eyebrow opsional, judul, deskripsi, dan detail opsional.
- Hover hanya memberi elevasi dan pergeseran ringan.

Props:
- `items: BenefitCardItem[]`
- `BenefitCardItem`: `eyebrow?`, `title`, `description`, `detail?`.

Batas penggunaan:
- Satu kartu menyampaikan satu manfaat.
- Jangan gunakan untuk langkah berurutan, navigasi ke konten lain, atau kategori cakupan.
- Jangan mengubah kartu manfaat menjadi listing ContentCard.

## 2. Scope Cards

File: `src/components/ScopeCards.astro`

Tujuan: menjelaskan area/cakupan pendampingan yang dikelompokkan secara terstruktur.

Struktur visual:
- Susunan editorial dua kolom pada layar lebar.
- Nomor berbentuk lingkaran dan rail vertikal.
- Garis pembatas antar-entri.
- Kategori, judul, deskripsi, dan daftar poin opsional.

Props:
- `items: ScopeCardItem[]`
- `ScopeCardItem`: `category?`, `title`, `description`, `points?`.

Batas penggunaan:
- Dipakai untuk kelompok ruang lingkup atau area kerja.
- Bukan untuk menampilkan manfaat dan bukan untuk menunjukkan urutan proses.

## 3. Problem Section

File: `src/components/ProblemSection.astro`

Tujuan: membantu pengunjung mengenali tantangan yang relevan dengan kebutuhan sistem manajemen.

Struktur visual:
- Komposisi split antara pengantar dan daftar masalah.
- Penanda peringatan sederhana.
- Daftar editorial dengan nomor dan divider, bukan grid kartu.

Props:
- `intro?: string | null`
- `items: ProblemItem[]`
- `ProblemItem`: `title`, `description`.

Batas penggunaan:
- Gunakan untuk masalah/tantangan yang faktual dan relevan.
- Hindari klaim menakut-nakuti atau menyiratkan risiko yang tidak didukung.

## 4. Process Steps

File: `src/components/ProcessSteps.astro`

Tujuan: menampilkan urutan tahapan kerja atau pendampingan.

Struktur visual:
- Daftar semantik `ol`.
- Penanda nomor dan garis aksen atas.
- Desain timeline/grid yang berbeda dari Benefit Cards dan Scope Cards.

Props:
- `steps: ProcessStepItem[]`
- `ProcessStepItem`: `title`, `description?`.

Integrasi:
- `BlockRenderer.astro` untuk blok `howto` sekarang menggunakan `ProcessSteps`.
- Kontrak YAML yang sudah ada tetap dipertahankan.

## 5. Prinsip bersama

- Komponen menerima data melalui props; teks editorial tidak ditanam sebagai copy halaman di dalam komponen.
- Token global dipakai untuk warna, radius, spacing, border, elevation, dan motion.
- Keluarga dibedakan melalui struktur dan komposisi, bukan hanya warna.
- Setiap keluarga harus tetap terbaca tanpa animasi.
- Layout responsif dan reduced-motion harus dipertahankan.
- Jangan menambah varian sebelum kebutuhan dan perbedaannya jelas.

## 6. Status

| Komponen | Base tersedia | Terhubung ke renderer | Variants |
|---|---:|---:|---|
| Benefit Cards | Ya | Belum; menunggu kontrak blok/kebutuhan konten | Tahap 5 |
| Scope Cards | Ya | Belum; menunggu kontrak blok/kebutuhan konten | Tahap 5 |
| Problem Section | Ya | Belum; menunggu kontrak blok/kebutuhan konten | Tahap 5 |
| Process Steps | Ya | Ya, untuk blok `howto` | Tahap 5 |

Base components sudah dibuat, tetapi belum seluruhnya divalidasi melalui build lokal dalam sesi ini. Pemilik repository menyampaikan bahwa build lokal sebelumnya lulus; setelah perubahan komponen ini, build/check perlu dijalankan kembali untuk memverifikasi integrasi terbaru.
