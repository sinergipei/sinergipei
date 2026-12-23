# Hero bersama untuk seluruh halaman

Tanggal: 22 Desember 2026

## Referensi yang diperiksa

| Proyek | Pola hero | Temuan |
| --- | --- | --- |
| TNV Certification | `MainMenuHero.astro` dipanggil oleh `PageHero.astro` | Komponen lintas halaman dengan tinggi desktop bersama (`47.5rem`) dan kontainer lebar bersama. Variasi per jenis halaman cukup banyak. |
| Adyutainfo | `HeroSection.astro` dan `.site-hero-frame` | Bingkai gambar dan slot bersama; CSS menetapkan minimum 810px, tetapi class halaman masih memengaruhi hasil akhir. |
| Adyuta Academy | `PageHero.astro` | API sederhana dengan gambar opsional, tetapi mode biasa dan `fullBleed` memiliki tinggi berbeda. |
| Pusat Training | `Hero.astro`, `HomeHero.astro`, `HeroTraining.astro` | Isi fleksibel, namun tiga komponen memakai ukuran dan komposisi berbeda. |

## Keputusan untuk proyek ini

- `src/components/SharedHero.astro` menjadi satu hero untuk beranda, halaman umum, layanan, pelatihan, jadwal, dan artikel.
- Semua entri menggunakan blok pertama `type: hero` dalam `.yml`. Judul, deskripsi, gambar, dan aksi berasal dari blok tersebut.
- Lebar section selalu 100% viewport. Lebar kotak konten memakai token `--layout-wide: 85rem` (1360px), termasuk gutter `2rem` per sisi di desktop, `1.5rem` di tablet, dan `1rem` di ponsel. Lebar ruang dalam maksimum pada desktop adalah 1296px.
- Tinggi minimum hero adalah `44rem` di layar lebar dan `34rem` di bawah 768px. Konten yang lebih panjang boleh memperbesar tinggi agar teks dan tombol tidak terpotong. Target editorialnya adalah menjaga panjang judul/deskripsi sehingga semua hero normal tampak setinggi sama.
- Hero memakai satu H1, gambar opsional, lapisan kontras untuk keterbacaan, dan maksimal dua aksi. Tanpa gambar, ukuran section tetap sama.
- Bila `art` berisi tepat tiga kartu berlabel, `SharedHero` menampilkan ilustrasi sistem berbasis HTML di samping isi hero. Teks kartu tetap berasal dari YAML. Opsi ini dipakai pada detail ISO 9001 untuk mengikuti komposisi `public/design/rancangan-beranda-03.html` tanpa membuat hero khusus koleksi; tinggi minimum dan lebar kontainer tetap sama.
- Pada ponsel, kartu art disembunyikan agar isi dan aksi tetap berada dalam format hero minimum 34rem yang sama dengan halaman lain.
- Tidak ada slider, marquee, panel harga, jadwal, atau variasi tinggi per jenis halaman di dalam hero. Informasi spesifik jenis halaman dirender dalam blok setelah hero.
- Gambar hero yang dipakai lewat path YAML disiapkan sebagai WebP `1536 × 900` sesuai `docs/IMAGE-ASSET-PIPELINE.md` dan harus punya alt yang sesuai isi visual (atau kosong jika dekoratif).

## Kontrak blok YAML

```yaml
- type: hero
  component: shared-hero
  id: hero-contoh
  eyebrow: "[Label opsional]"
  title: "[Satu judul utama]"
  description: "[Pengantar satu paragraf]"
  image:
    src: /images/hero/contoh.webp
    alt: "[Deskripsi visual yang informatif]"
  primaryAction:
    label: "[Label tindakan]"
    href: /kontak/
  secondaryAction:
    label: "[Label tindakan lain]"
    href: /services/
```

`image`, `primaryAction`, dan `secondaryAction` boleh `null` atau tidak ada. Renderer halaman mengambil blok `hero` pertama dan memanggil `<SharedHero block={heroBlock} />`; blok selanjutnya dirender setelah section hero. Skema Zod harus memastikan tepat satu hero per halaman terbit, `component: shared-hero`, dan `id` blok unik pada satu halaman.

Komponen sudah dibuat dan proyek Astro sudah diinisialisasi, tetapi belum ada route publik (`src/pages/`) sehingga pemeriksaan build penuh masih menunggu halaman dirangkai.
