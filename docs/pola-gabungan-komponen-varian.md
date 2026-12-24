# Pola gabungan: komponen varian yang dipilih dari frontmatter

Tanggal: 24 Desember 2026

Status: keputusan arsitektur; diterapkan oleh rencana `docs/superpowers/plans/2026-12-24-faq-variant-components.md` (pola B FAQ).

## Latar belakang

Blok FAQ pada situs layanan sebelumnya memakai satu komponen `faq-accordion` plus field `variant` (enum gaya inline), dan data FAQ ditulis di dalam blok. Audit menemukan dua masalah: data terduplikasi (frontmatter `faq:` vs `block.items`) dan "varian" bukan komponen tersendiri. Keputusan: setiap varian tampilan menjadi komponen Astro terpisah, dipilih lewat `component:` di frontmatter (pola B).

Setelah membandingkan dua repo yang sama-sama memakai pola blok, `sinergipei` dan `adyuta-academy`, dokumen ini mencatat satu pola gabungan yang dipakai sebagai acuan: mengambil kekuatan terbaik dari masing-masing, bukan salah satu secara utuh.

## Kekuatan yang dibawa dari masing-masing repo

### Dari sinergipei

1. **Satu sumber kebenaran data.** Data FAQ hidup di frontmatter konten (`faq:`), bukan di dalam blok. Tampilan dan JSON-LD FAQPage membaca sumber yang sama, sehingga tidak ada dua tempat yang bisa melenceng. Ini yang membedakan sinergipei dari pendekatan blok yang membawa data sendiri.
2. **Validasi statis dan ketat.** Skema Zod (`z.strictObject` + `z.enum`) di `src/content.config.ts` membuat nama komponen yang keliru menggagalkan `astro sync`/build, tersentral, bukan tersebar di validator tulis-tangan.
3. **Pemisahan semantik.** `type` menjelaskan isi blok; `component` memilih komponen perender. Dua sumbu tegak lurus, hubungannya divalidasi tabel `src/content/block-components.ts`.

### Dari adyuta-academy

1. **Dispatch memakai registry objek.** `TrainingBlockRenderer.astro` dan `ArticleBlockRenderer.astro` menyimpan `componentRegistry = { 'nama': Komponen }` lalu memilih `componentRegistry[block.component]`. Satu baris per varian; menambah varian tidak menambah cabang kendali, cukup satu entri registry. Terbukti sampai puluhan varian tanpa renderer menjadi raksasa.
2. **Kontrak diverifikasi oleh test, bukan hanya build.** `tests/training-renderer-structure.test.mjs` memastikan tiap section punya tepat satu root `<section id={block.id}>` dan satu `<h2>`; `tests/training-rendered-html.test.mjs` memeriksa HTML hasil build (`dist/`) per halaman: ID section dan kelas modifikator varian harus muncul. Ini penjaga regresi yang tidak dimiliki sinergipei saat penulisan.

## Koreksi jujur atas perbandingan awal

Catatan awal menuduh adyuta-academy "menduplikasi data FAQ di dalam blok". Setelah verifikasi lebih jauh, tuduhan itu **keliru**: adyuta membaca JSON-LD FAQPage dari blok yang sama (`faqItems = blocks.filter((block) => block.type === 'training-faq' && Array.isArray(block.items))` di `src/pages/pelatihan/[slug].astro`), lalu mengirimnya sebagai `faqs` ke structured data. Jadi keduanya satu sumber; bedanya posisi sumber kebenaran:

| Aspek | sinergipei | adyuta-academy |
| --- | --- | --- |
| Lokasi data FAQ | frontmatter konten `faq:` | `items:` di dalam blok `type: training-faq` |
| JSON-LD FAQ | baca `page.faq` langsung | scan blok ber-type training-faq, ambil `items` |
| Konsekuensi | FAQPage ada bahkan tanpa blok FAQ; blok murni presentasi | FAQPage bergantung pada keberadaan blok tertentu |

Keunggulan sinergipei di sini bukan "anti duplikasi" melainkan **kopling rendah**: blok hanyalah presentasi, dan fakta FAQ (termasuk untuk JSON-LD) tidak bergantung pada apakah blok visual dipasang.

## Pola gabungan yang dipakai (satu pola)

1. **Data** di frontmatter konten (satu sumber), dikirim sebagai prop (`faqItems`) ke komponen; blok tidak menyimpan item.
2. **Schema** `faqBlock` memakai `z.enum` untuk daftar komponen yang diizinkan; blok hanya menyimpan `component` (tanpa `variant`, tanpa `items`).
3. **Registry** `src/content/block-components.ts` adalah sumber kebenaran pasangan `type` → komponen; validator kontrak memakainya.
4. **Dispatch** di `BlockRenderer.astro` memakai **registry objek** (cara adyuta): map nama komponen → kelas Astro, lalu `const Component = registry[block.component]`. Komponen tak dikenal **gagal**, tidak fallback diam-diam.
5. **Markup & CSS bersama** ditaruh di komponen bersama (`FaqList.astro`) dan stylesheet (`src/styles/faq.css`), bukan di renderer.
6. **Verifikasi** memakai gate build repo + assert HTML hasil `dist/` (per halaman: token `faq-list--<varian>` dan jumlah item tampil == JSON-LD), ditambah `npm test` yang ada.

Konsekuensi untuk gaya kode sinergipei: meski cabang blok lain saat ini menulis `block.type === 'x' && block.component === 'y'` sebagai kondisi, blok dengan banyak varian sebaiknya memakai registry objek agar tumbuh tanpa menambah cabang.
