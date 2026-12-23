# Identitas organisasi terverifikasi

Sumber: informasi yang diberikan pemilik proyek pada percakapan 22 Desember 2026.

| Field | Nilai |
| --- | --- |
| Nama perusahaan | PT. Pei Sinergi Indonesia |
| Telepon dan WhatsApp yang ditampilkan | +62 811-8339-6807 |
| Format tautan telepon / JSON-LD | +6281183396807 |
| Tautan WhatsApp | `https://wa.me/6281183396807` |

Sumber tunggal data adalah `src/content/site.yml`. `src/site.mjs` membaca dan memvalidasinya, lalu menyediakan props bagi layout, footer, dan node `Organization` dalam JSON-LD. Domain produksi, logo, email, alamat, dan jam layanan belum diberikan sehingga tidak diisi atau ditampilkan.

`siteName: PEI Sinergi` menyimpan nama singkat situs yang dipakai sebagai suffix judul dokumen. Nama legal tetap pada `legalName` dan identitas header/footer pada `brandName`; suffix tidak disalin ke judul konten layanan.
