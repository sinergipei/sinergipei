# JSON-LD graph dengan entitas sejajar

Pola diambil dari arsitektur `structured-data.ts` TNV: satu dokumen JSON-LD dengan `@graph`, tetapi entitas memiliki node `@id` sendiri dan saling merujuk. Kita hanya mengambil pola teknis tersebut. Seluruh isi dan jenis layanan situs ini tetap konsultansi ISO.

`src/lib/structured-data.mjs` menyiapkan node berikut untuk **konten terbit**:

| Halaman | Node sejajar dalam `@graph` |
| --- | --- |
| Beranda/halaman umum | `Organization`, `WebSite`, `WebPage`, dan `BreadcrumbList` bila ada jejak navigasi |
| Indeks dengan entri terbit | `Organization`, `WebSite`, `CollectionPage`, `ItemList`, dan `BreadcrumbList` bila ada |
| Detail layanan konsultansi | `Organization`, `WebSite`, `WebPage`, `Service`, dan `BreadcrumbList` bila ada |
| Detail pelatihan | `Organization`, `WebSite`, `WebPage`, `Course`, dan `BreadcrumbList` bila ada |
| Detail jadwal | `Organization`, `WebSite`, `WebPage`, `Event`, dan `BreadcrumbList` bila ada |
| Artikel | `Organization`, `WebSite`, `WebPage`, `Article`, dan `BreadcrumbList` bila ada |

`WebPage.mainEntity` hanya berisi referensi `@id` ke node utama. `Service.provider`, `Course.provider`, `Article.publisher`, dan `WebSite.publisher` merujuk node `Organization`. Objek utama tidak dibenamkan sebagai semua properti `WebPage`. Nama **PT. Pei Sinergi Indonesia** dan `telephone` berasal dari `src/content/site.yml` melalui `src/site.mjs`; lihat `docs/identitas-organisasi.md`. Domain, alamat, logo, dan detail lain yang belum diberikan tidak diisi.

Tanggal `datePublished` dan `dateModified` mengikuti `pubDate`/`updatedDate` UTC sampai detik pada YAML. Draft tidak menghasilkan JSON-LD. `ItemList` hanya memuat entri terbit. Jadwal memerlukan `startDate` yang valid sebelum node `Event` dibuat. Gambar, lokasi, harga, pengajar, penulis, dan atribut lain hanya ditambahkan jika data serta bentuknya benar-benar terverifikasi. Komponen `StructuredData.astro` menulis satu `<script type="application/ld+json">` dengan escaping aman.

Blok `howto` terbit pada layanan menghasilkan node peer `HowTo` dengan `@id` berdasarkan `blocks[].id`; tiap langkah YAML menjadi `HowToStep` berurutan. Node hanya dibentuk jika daftar langkahnya tampil pada halaman. `mainEntityOfPage` mengarah ke `WebPage`, sedangkan `about` mengarah ke `Service`. Blok `faq` menghasilkan peer `FAQPage` dengan pertanyaan dan jawaban yang sama persis dengan konten tampak. Google menghentikan tampilan HowTo rich results dan membatasi FAQ rich results pada situs pemerintah serta kesehatan yang otoritatif; markup ini mendeskripsikan konten Schema.org dan tidak menjanjikan tampilan pencarian khusus. Lihat [panduan perubahan FAQ dan HowTo Google](https://developers.google.com/search/blog/2023/08/howto-faq-changes), [pengumuman Google tentang penghentian HowTo](https://developers.google.com/search/updates), serta definisi [Schema.org HowTo](https://schema.org/HowTo) dan [FAQPage](https://schema.org/FAQPage).

Layanan juga menghasilkan peer `DefinedTerm`: `name` berasal dari judul hero dan `description` dari paragraf yang sama tepat di bawah H1. Node menunjuk anchor hero dan node `Service`; teks tidak diduplikasi atau ditulis ulang di helper.

Saat route dan layout dibuat, panggil `createPageGraph` dengan entri yang sama dengan HTML dan `Astro.site` sebagai origin. Jangan membuat graph untuk template atau draft. Periksa kesesuaian `@id`, canonical, breadcrumb, sitemap, dan isi HTML pada output build. Belum ada route/layout pemanggil karena situs masih pada tahap kerangka.

Rujukan tipe dan relasi: [Schema.org `mainEntity`](https://schema.org/mainEntity), [Schema.org `WebPage`](https://schema.org/WebPage), dan [panduan Google tentang kesesuaian data terstruktur dengan isi yang terlihat](https://developers.google.com/search/docs/appearance/structured-data/sd-policies).
