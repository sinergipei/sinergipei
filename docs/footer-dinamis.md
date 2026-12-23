# Footer dinamis berbasis layanan

## Pola referensi

- **Adyuta Academy** paling dekat dengan kalimat yang dimaksud: identitas perusahaan diikuti “melayani jasa” dan nama layanan kontekstual. Namun, judulnya diteruskan sebagai teks bebas oleh pemanggil.
- **Adyutainfo** memilih program berdasarkan halaman dan relasi konten. Pola konteksnya berguna, tetapi logika footer bercampur dengan layout.
- **TNV Certification** memiliki susunan kolom footer yang jelas, namun daftar layanan unggulannya ditulis tetap dalam konfigurasi.
- **Pusat Training** memakai komponen footer yang mudah digunakan ulang, tetapi daftar tautannya tetap.

## Pola yang dipakai

`SiteFooter.astro` hanya merender props. `src/lib/footer-data.mjs` menyiapkan props dari `src/content/site.yml` dan entri koleksi yang diberikan layout. Kalimat identitas berbentuk **“{companyName} {serviceClaimVerb} {service.title}.”** `service.title` berasal dari judul konten `blocks[0].title` pada hero layanan, sedangkan `title` tingkat atas dipakai untuk page title. Judul layanan adalah tautan ke `service.path`. Nama perusahaan, telepon/WhatsApp, dan semua label footer berasal dari YAML bersama.

Pada halaman detail layanan, layout mengirim `currentServiceId` ke `prepareFooterData`. Pada halaman artikel, pelatihan, atau halaman umum, layout dapat mengirim `relatedServiceIds` dari YAML. Layanan pertama yang valid menjadi isi kalimat; urutannya adalah layanan halaman saat ini, layanan terkait, layanan dengan `footerFeatured: true`, lalu layanan terbit lain menurut `footerOrder` dan judul. Footer juga menampilkan sampai enam tautan layanan yang sama tanpa duplikasi.

Entri `draft: true`, URL di luar `/services/`, atau judul kosong diabaikan. Jika belum ada layanan terbit, kalimat layanan dan kolom layanan tidak ditampilkan. Ini mencegah klaim bisnis dari placeholder. `brandDescription` opsional dapat dipakai untuk ringkasan organisasi yang telah diverifikasi.

Contoh saat layout halaman detail layanan tersedia:

```astro
const footerProps = prepareFooterData({
  site: siteIdentity,
  pageEntries: await getCollection('pages'),
  serviceEntries: await getCollection('services'),
  currentServiceId: entry.data.id,
  relatedServiceIds: entry.data.relatedServiceIds,
});
// Dalam template:
<SiteFooter {...footerProps} />
```

Footer memakai lebar `wide` yang sama dengan layout (1360px), empat kolom pada desktop, dua pada tablet, dan satu pada ponsel. Template layanan menyediakan `footerFeatured` dan `footerOrder`. Belum ada entri layanan terbit atau layout Astro yang memanggil footer; proyek Astro sudah diinisialisasi, tetapi integrasi masih menunggu route/layout publik dirangkai.
