# Arah proyek situs Konsultan ISO

Tanggal: 22 Desember 2026

## Keputusan awal dari brief

- Situs dibuat dengan Astro 7 dan Tailwind CSS 4.
- Seluruh konten publik disimpan dalam berkas `.yml`, mulai dari `home.yml` untuk beranda. Tidak ada berkas konten `.md` atau blok frontmatter `---`.
- Antarmuka menggunakan prinsip Material Design 3 melalui `tailwind-material-3`.
- Bagian yang cocok ditata sebagai bento grid dengan pola susunan responsif dari `rampstackco/bento-grid-theme`.
- Menu utama mencakup halaman umum (`pages`) serta katalog `services`, `trainings`, `schedules`, dan `articles`.
- Penawaran bisnis situs hanya jasa konsultansi ISO dan pendampingan penerapan sistem manajemen; tidak ada produk atau halaman sertifikasi.
- Pekerjaan dimulai di folder ini; belum ada proyek maupun repo Git yang aktif.

## Temuan teknis

- Astro 7 dan Tailwind 4 dapat dipasang melalui plugin Vite `@tailwindcss/vite`.
- `tailwind-material-3` mendokumentasikan konfigurasi JavaScript (`tailwind.config.js` atau `.ts`) meskipun memakai Tailwind 4. Integrasinya perlu dibuktikan lewat build dan tampilan nyata.
- `rampstackco/bento-grid-theme` ditetapkan sebagai sumber pola layout bento untuk komponen Astro: empat kolom ke dua lalu satu, span responsif, dan tinggi baris yang mengikuti konten. Ambil lapisan grid yang diperlukan; permukaan card memakai token Material 3 agar desain tetap satu sistem. Repo ini berupa CSS, bukan dependensi npm yang perlu dicatat di `package.json`.
- `omnedia/ngx-bento-grid` bergantung pada Angular. Repositorinya dapat menjadi referensi pola susunan, tetapi komponen Angular tidak diperlukan untuk situs Astro.
- Lingkungan saat ini memakai Node.js v22.23.4 dan npm 10.9.9.

## Rancangan struktur konten

- `src/content/pages/home.yml` menjadi sumber teks, metadata SEO, hero, susunan blok, tautan, label tombol, dan konten beranda.
- Halaman, layanan, dan artikel berikutnya juga disimpan sebagai berkas `.yml` per entri di koleksi masing-masing.
- `src/content.config.ts` kelak memuat `.yml` lewat `glob()` dengan mengecualikan `_template.yml`, lalu memvalidasi setiap jenis konten dengan skema Zod.
- Konten panjang ditulis sebagai data terstruktur dalam `blocks` dengan `type`, bukan body Markdown. Komponen Astro merender setiap jenis blok sesuai urutan di YAML.
- File `.astro` hanya mengatur routing, presentasi, dan perilaku; teks editorial serta urutan blok berasal dari `.yml`.
- Field URL dan ID konten harus stabil sehingga tautan internal, daftar terkait, dan sitemap dapat dibuat dari koleksi.

Contoh bentuk awal `home.yml` (bukan konten final):

```yaml
title: Konsultan ISO
description: Deskripsi beranda yang sudah disetujui.
blocks:
  - type: hero
    eyebrow: Konsultasi sistem manajemen
    title: Judul utama yang sudah disetujui
    description: Ringkasan layanan yang sudah disetujui.
    action:
      label: Hubungi kami
      href: /kontak/
  - type: bento
    id: layanan
    title: Layanan
    items: []
```

## Pelajaran dari proyek saudara

Perbandingan rinci per koleksi ada di [audit-model-konten.md](audit-model-konten.md).

- `tnvcertification` adalah situs sertifikasi ISO. Proyek ini hanya mempelajari struktur teknis `.md`, skema blok, layout, dan validasinya; isi serta model layanannya tidak menjadi acuan konsultansi.
- `adyutainfo` memakai `.md` melalui `glob()` dan blok bertipe untuk isi layanan dan artikel.
- `adyuta-academy` memiliki entri `beranda.md`, tetapi banyak teks dan susunan beranda masih berada di `src/pages/index.astro`.
- `pusattraining/pusattraining` memiliki `src/content/pages/home.md` dengan daftar blok berurutan (`home-hero`, `home-introduction`, dan seterusnya), skema Zod per `type`, serta `HomePageRenderer.astro` yang memilih komponen berdasarkan `type`. Ini pola terdekat untuk `home.yml` kita. Berkas tersebut masih berupa Markdown dengan YAML frontmatter.
- Proyek ini mengambil gagasan koleksi tervalidasi dan blok bertipe, lalu memindahkan seluruh isi halaman ke `.yml` sejak beranda.

## Hal yang perlu diputuskan sebelum implementasi

- Tujuan utama situs dan tindakan utama yang diharapkan dari pengunjung.
- Halaman awal yang dibutuhkan, misalnya layanan, standar ISO, artikel, atau kontak.
- Identitas merek, kontak resmi, dan materi nyata yang boleh dipublikasikan.
- Apakah ini situs statis sepenuhnya atau membutuhkan formulir yang mengirim data ke layanan tertentu.

## Urutan kerja desain dan implementasi

Urutan pengerjaan tampilan yang diperbarui ada di [urutan-membangun-tampilan.md](urutan-membangun-tampilan.md). Ringkasnya: arah visual dan token → kerangka layout bersama → kontrak/renderer blok → beranda nyata → satu layanan contoh → koleksi lain → aset → audit visual → publikasi. Halaman perlu dirangkai dengan komponen sebelum YAML diisi penuh, tetapi copy beranda dan satu layanan contoh disiapkan bersamaan setelah kontrak blok siap agar desain dapat dinilai dari konten yang realistis.

## Referensi

- https://astro.build/blog/astro-7/
- https://docs.astro.build/en/guides/styling/
- https://docs.astro.build/en/guides/content-collections/
- https://github.com/rinturaj/tailwind-material-3
- https://github.com/rampstackco/bento-grid-theme
- https://github.com/omnedia/ngx-bento-grid
