# Navigasi responsif dan bottom bar

Tanggal: 22 Desember 2026

## Referensi

- TNV (`../tnvcertification/src/components/SiteHeader.astro`) memakai **satu elemen navigasi** yang menjadi menu horizontal di desktop dan dock tetap di bawah pada ponsel. Status aktif memakai `aria-current="page"`; ruang aman perangkat diperhitungkan.
- Adyutainfo (`../adyutainfo/src/layouts/SiteLayout.astro`, `src/styles/catalog.css`) memakai **lima tujuan** dengan ikon dan label yang mudah dibaca. Dock diletakkan sebagai saudara header agar `position: sticky` header tidak membatasi posisi tetapnya. Ada ruang bawah halaman dan `safe-area-inset-bottom`.
- Adyuta Academy (`../adyuta-academy/src/components/SiteHeader.astro`) memakai menu ponsel yang dibuka dari header, bukan bottom bar. Pola ini berguna untuk tujuan tambahan seperti kontak atau pencarian, tetapi tidak menjadi acuan utama dock.

## Pilihan untuk Konsultan ISO

- Gunakan **satu komponen `SiteNavigation.astro`** untuk desktop dan ponsel, mengikuti TNV agar status aktif dan urutan menu tidak berbeda antarperangkat.
- Di ponsel tampilkan **empat tujuan** berikut kepadatan Adyutainfo: Layanan, Pelatihan, Jadwal, Artikel. Desktop menampilkan label tanpa ikon; ponsel menampilkan ikon dan label. Item Beranda **tidak** menjadi tujuan menu utama karena tautan logo/brand di header (`site-header__brand` ke `/`) sudah mengarah ke beranda; `pages/home.yml` menyatakan `menuKey: null` agar tidak ikut terdaftar sebagai item menu.
- Data label dan URL berasal dari entri `pages/*.yml` yang diterbitkan (`menuLabel`, `menuOrder`, `path`); komponen menerima array `items`. Jangan menaruh menu editorial sebagai daftar kedua di komponen.
- Kontak menjadi CTA tersendiri di header atau hero saat tujuan dan URL resminya tersedia. Pencarian dan halaman tambahan dapat ditempatkan di menu header bila dibutuhkan.
- Penanda aktif menggunakan `aria-current="page"` dan mencakup halaman detail dalam bagian yang sama. Gaya aktif memakai indikator berbentuk pil pada ikon, selaras dengan Material 3.
- Dock hanya tetap di bawah pada layar di bawah 768px. Perhitungkan `safe-area-inset-bottom`, sisakan ruang bawah body, dan beri fokus keyboard yang jelas. Bila nanti ada tombol mengambang seperti “kembali ke atas”, posisikan di atas dock.

Komponen dan CSS sudah dibuat di `src/components/SiteNavigation.astro` serta `src/styles/navigation.css`. Integrasi dengan header/layout dan koleksi `pages` masih menunggu route publik (`src/pages/`) dirangkai; proyek Astro sudah diinisialisasi.
