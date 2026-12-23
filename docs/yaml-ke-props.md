# Semua teks dari YAML ke props komponen

Sumber konten halaman adalah `src/content/{pages,services,trainings,schedules,articles}/*.yml`. Sumber identitas dan teks UI bersama adalah `src/content/site.yml`. Komponen `.astro` menerima props dan hanya menyusun HTML, kelas semantik, CSS, serta ikon. Teks editorial, label tombol, label navigasi/footer, nama perusahaan, kontak, URL konten, dan urutan blok tidak ditulis sebagai literal di komponen.

Alur data:

```text
site.yml + entri koleksi YAML
        ↓
loader / validator / pemilih relasi
        ↓
layout atau route menyiapkan props
        ↓
komponen Astro merender props
```

- `src/site.mjs` membaca `site.yml` dan memvalidasi identitas serta label bersama.
- `src/lib/footer-data.mjs` memilih halaman dan layanan terbit, lalu menyiapkan seluruh props `SiteFooter.astro`. Footer tidak memanggil `getCollection` sendiri.
- `src/lib/navigation-data.mjs` menyiapkan props `SiteNavigation.astro` dari `menuKey`, `menuLabel`, `menuOrder`, dan `path` pada halaman terbit. Nama icon masih dipilih dari enum `menuKey`; ini aturan presentasi, bukan teks editorial.
- `ContentCard.astro` menerima `actionLabel` dari `site.yml` atau YAML halaman. `SharedHero.astro` menerima judul, deskripsi, gambar, dan CTA dari blok `hero` YAML.
- JSON-LD menerima identitas dari `site.yml` dan data halaman dari entri YAML; jenis schema dan struktur `@graph` merupakan aturan kode.

`site.yml` bukan halaman dan tidak mempunyai ID konten, `pubDate`, atau `draft`. Ubah nilai di sana untuk copy global; ubah entri halaman untuk copy spesifik halaman. Saat route/layout dibuat, hubungkan helper di atas ke `getCollection` dan teruskan props ke komponen. Saat ini belum ada route publik, jadi perubahan YAML belum dapat diperiksa pada HTML akhir.
