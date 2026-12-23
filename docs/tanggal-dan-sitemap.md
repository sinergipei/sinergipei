# Tanggal publikasi dan sitemap

Setiap dokumen konten `.yml` memakai `pubDate` dan `updatedDate` sebagai string UTC sampai detik: `YYYY-MM-DDTHH:mm:ssZ`. Nilai harus dikutip di YAML agar tetap berupa string. Contoh: `"2026-12-22T09:30:00Z"`. Jangan menulis offset `+07:00` atau milidetik. Jika waktu editorial diketahui dalam WIB, konversikan ke UTC sebelum disimpan.

Halaman menu utama tidak dikecualikan: setiap entri `pages/*.yml`, termasuk `pages/home.yml`, memiliki kedua field itu. `lastmod` untuk beranda `/` berasal dari tanggal `home.yml`; halaman menu lain memakai tanggal masing-masing. Perubahan menu atau isi halaman yang terbit perlu dicatat dengan memperbarui `updatedDate` pada entri halaman yang berubah.

Untuk entri `draft: false`, `pubDate` wajib valid. `updatedDate` boleh `null`; jika terisi, nilainya harus valid dan tidak boleh lebih awal dari `pubDate`. Ubah `updatedDate` hanya saat isi halaman benar-benar berubah, bukan karena build, deploy, atau perubahan format semata. Timestamp placeholder pada draft bukan bukti tanggal publikasi.

`scripts/sitemap-lastmod.mjs` membaca lima koleksi YAML, mengabaikan file `_template.yml` dan entri draft, lalu membuat peta `path` → `lastmod`. Halaman detail memakai `updatedDate` atau fallback `pubDate`. Halaman indeks `/services/`, `/trainings/`, `/schedules/`, dan `/articles/` memakai tanggal terbaru dari entri terbit dalam koleksinya. Jika halaman indeks juga memiliki entri `pages` terbit pada path yang sama, tanggal terbaru dari keduanya dipakai.

`astro.config.mjs` meneruskan peta itu ke `@astrojs/sitemap`. Hanya route terbangun yang path-nya terdapat dalam peta yang masuk ke sitemap. URL absolut memakai `site` dari resolver `SITE_URL`, sehingga host `.lan`, preview `.app`, atau produksi mengikuti build masing-masing. Sitemap tidak memakai waktu build sebagai `lastmod`.

Saat ini semua konten masih draft dan `src/pages` belum dibuat. Karena itu belum ada URL publik yang dapat dimasukkan ke sitemap; koneksi dan aturan tanggal sudah dibuat, tetapi XML sitemap akhir baru dapat diperiksa setelah route terbit tersedia. Jika kelak ada halaman paginasi atau arsip tambahan, tambahkan pemetaan `lastmod` sesuai entri yang benar-benar dirender pada route tersebut.
