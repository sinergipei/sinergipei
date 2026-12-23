# Pola lebar layout Konsultan ISO

Tanggal: 22 Desember 2026

Ukuran awal diambil dari pola beberapa kontainer TNV, lalu `wide` diperlebar agar kolom samping mempunyai ruang yang cukup. Semua ukuran didefinisikan di `src/styles/layout.css` dan dipakai oleh `LayoutContainer.astro`, `ContentWithAside.astro`, serta `SharedHero.astro`.

| Pola | Lebar maksimum kotak | Penggunaan |
| --- | --- | --- |
| `wide` | 85rem / 1360px | Hero, bento, katalog, halaman dengan aside |
| `standard` | 75rem / 1200px | Konten halaman umum tanpa aside |
| `reading` | 47.5rem / 760px | Isi artikel atau teks panjang satu kolom |

Kotak kontainer mencakup gutter di dalamnya: 16px pada ponsel, 24px mulai 640px, dan 32px mulai 1024px. Dengan lebar viewport setidaknya 1360px, ruang dalam `wide` adalah 1296px. `ContentWithAside` membaginya menjadi sekitar **896px isi + 48px jarak + 352px aside**. Pada viewport di bawah 1024px, aside turun ke bawah isi agar keduanya tetap terbaca.

Contoh pemakaian setelah halaman Astro dibuat:

```astro
<LayoutContainer size="standard">
  <section>...</section>
</LayoutContainer>

<ContentWithAside>
  <article>...</article>
  <nav slot="aside" aria-label="Daftar isi">...</nav>
</ContentWithAside>
```

Lebar hero mengikuti `wide` dan tinggi minimumnya sama pada semua jenis halaman. Lihat [hero-bersama.md](hero-bersama.md). Ukuran pembanding empat repo ada di [perbandingan-lebar-layout.md](perbandingan-lebar-layout.md).

Komponen sudah tersedia; pemeriksaan build penuh menunggu route publik (`src/pages/`) dirangkai.
