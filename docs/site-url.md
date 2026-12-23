# SITE_URL lintas lingkungan

Astro memakai `site` untuk URL absolut pada canonical, metadata sosial, dan sitemap. `astro.config.mjs` mengambilnya dari `scripts/site-url.mjs`, satu sumber untuk seluruh halaman. Tautan internal dalam YAML tetap berupa path (`/services/.../`), bukan domain lengkap; layout kelak menggabungkannya dengan `Astro.site`.

## Perbandingan referensi

| Repo | Pola | Catatan |
| --- | --- | --- |
| TNV Certification | Domain produksi tetap di `src/site.ts`. | Sederhana, tetapi build `.lan`/preview tetap mengeluarkan URL produksi. |
| Adyuta Academy | Domain produksi tetap di `astro.config.mjs`. | Mudah dibaca, tidak menyesuaikan lingkungan. |
| Adyutainfo | `SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` → domain produksi tetap. | Resolver terpusat; preview akan memakai domain produksi Vercel. |
| Pusat Training | Presedensi yang sama dengan Adyutainfo, disertai tes dan sitemap. | Fondasi paling baik untuk kita, tetapi domain produksi fallback belum bisa dipakai karena domain proyek ini belum ditentukan. |

## Aturan proyek ini

1. `SITE_URL` yang diberikan secara eksplisit selalu menang. Nilainya harus origin HTTP(S) penuh, tanpa path, query, atau fragmen.
2. Build Vercel `production` dengan domain khusus wajib menetapkan `SITE_URL=https://www.<domain>`. `VERCEL_PROJECT_PRODUCTION_URL` dapat memilih domain pendek tanpa `www`, sehingga tidak dijadikan host kanonik secara otomatis. Sebelum domain khusus tersedia, `VERCEL_URL` (`*.vercel.app`) dapat dipakai.
3. Build Vercel `preview` memakai `VERCEL_URL`, lalu `VERCEL_BRANCH_URL` jika perlu. Dengan demikian canonical dan metadata preview merujuk deployment preview yang benar.
4. Di luar Vercel, `SITE_URL` wajib diisi. Belum ada domain produksi yang terverifikasi, jadi tidak ada fallback domain buatan atau `.lan` yang tersisip ke build produksi.

Vercel menyediakan nama host tanpa `https://`; resolver menambahkannya hanya untuk variabel Vercel. Aktifkan **System Environment Variables** pada proyek Vercel. Jangan menetapkan `SITE_URL` bernilai produksi untuk semua environment Vercel jika preview harus memakai URL `.app` masing-masing.

Saat domain produksi ditetapkan, gunakan `www` sebagai canonical pada semua metadata. Arahkan host tanpa `www` ke `www` melalui redirect permanen di DNS/hosting; DNS saja tidak melakukan redirect HTTP. Jangan menebak nama domainnya di kode sebelum dikonfirmasi.

Contoh perintah lokal:

```sh
SITE_URL=http://konsultan-iso.lan npm run dev -- --host
SITE_URL=http://konsultan-iso.lan npm run build
SITE_URL=https://www.domain-produksi-yang-sudah-ditetapkan.example npm run build
```

Contoh di atas menunjukkan bentuk variabel; host `.lan` dan domain produksi harus diganti dengan yang benar saat infrastruktur ditetapkan. Preview Vercel sebaiknya diberi `noindex` pada layout/robots ketika halaman dirender, agar salinan `.app` tidak bersaing dengan domain produksi. Aturan itu belum diterapkan karena layout dan route SEO belum dibuat.

Saat layout/route SEO dibuat, gunakan `Astro.site` untuk canonical, `og:url`, JSON-LD, sitemap, dan URL sitemap di robots.txt. Periksa agar semuanya memakai origin yang sama pada setiap build. Jangan memakai `Astro.url.origin` untuk URL kanonik pada situs statis karena origin itu dapat merefleksikan host yang berbeda dari target build.
