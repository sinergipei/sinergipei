# Dependensi dan lockfile

Paket disusun dari empat repo referensi, lalu disaring untuk kebutuhan situs ini. Proyek memakai **npm** dan satu `package-lock.json`; versi langsung dikunci agar pemasangan ulang konsisten. Node minimum `22.23.4` mengikuti syarat Astro 7.5.3.

| Paket | Alasan |
| --- | --- |
| `astro` | Kerangka situs statis dan content collections. |
| `@astrojs/sitemap` | Integrasi sitemap; URL/`lastmod` disaring lewat `scripts/sitemap-lastmod.mjs`. |
| `tailwindcss`, `@tailwindcss/vite` | Tailwind 4 melalui plugin Vite, seperti repo referensi. |
| `tailwind-material-3` | Komponen dan token Material 3 yang diminta. Integrasi CSS perlu diuji saat tema/stylesheet global dirangkai. |
| `yaml` | Membaca dan memvalidasi dokumen konten `.yml` utuh. |
| `sharp` | Konversi dan kompresi gambar melalui skrip proyek. |
| `typescript`, `@types/node` | Pemeriksaan tipe dan skrip pengembangan. |

Paket khusus Markdown, PDF, font tertentu, audit script milik repo lain, serta override dependency dari aplikasi lain tidak disalin karena belum dipakai di sini. Alasannya untuk override native compiler dijelaskan di [kompatibilitas CPU build](kompatibilitas-cpu-build.md): versi yang terpasang saat ini berhasil dibangun pada Xeon tanpa AVX2. Layout bento mengikuti aturan grid CSS `rampstackco/bento-grid-theme` dalam komponen Astro; repo CSS tersebut tidak menambah paket npm, dan paket Angular `ngx-bento-grid` tidak diperlukan. `tailwind-material-colors` tidak dipasang: versi 3.2.3 menyatakan peer dependency Tailwind CSS 3, sedangkan proyek ini memakai Tailwind 4. Warna Material dapat ditentukan langsung di tema saat integrasi.

Skrip `check` dan `build` sudah ada di manifest. `check` menjalankan validasi ID, `astro sync`, dan `tsc --noEmit`; `build` menjalankan `check` lalu `astro build`. Route beranda dan indeks empat koleksi sudah dapat dibangun, sementara detail masih menunggu konten terbit. Jalankan `npm ci` untuk memasang persis isi lockfile.
