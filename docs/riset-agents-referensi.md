# Riset instruksi agen dari repo referensi

Tanggal: 22 Desember 2026

| Repo | Pola yang diambil | Penyesuaian untuk Konsultan ISO |
| --- | --- | --- |
| `tnvcertification` | Pemisahan konten dan presentasi; identitas situs terpusat; relasi eksplisit; blok bertipe; SEO dan JSON-LD yang sesuai konten; audit gambar; laporan validasi yang jujur. | Seluruh model bisnis, layanan, dan isi sertifikasi TNV tidak dipakai. Situs kita hanya memakai pola teknis dan menjual jasa konsultansi ISO. |
| `adyutainfo` | Workflow riset → tulis konten terstruktur → validasi; tanggal yang jelas; skema per koleksi; metadata sosial konsisten; pipeline Sharp dan preset gambar. | Pembatas frontmatter `---`, ekstensi `.md`, ULID, dan path `schedule-items` tidak diambil. ID numerik positif kini dipakai secara global sesuai keputusan proyek. |
| `adyuta-academy` | Pemisahan program dan batch jadwal; fakta yang belum terverifikasi tetap draft; alt gambar spesifik; validasi konten dan hubungan. | Aturan `.md` berisi frontmatter, ULID, dan istilah K3 khusus repo asal tidak diambil; ID numerik positif dipakai sesuai keputusan proyek. |
| `pusattraining/pusattraining` | Master pelatihan sebagai sumber data program; jadwal memuat satu batch; artikel editorial dibedakan menurut tujuan; ringkasan pelatihan menjelaskan program sejak awal; CLI gambar server hanya alat lokal. | Jenis `brochure` dan aturan satu pelatihan per commit tidak dipaksakan karena belum termasuk lima koleksi yang diminta. |

Hasilnya ada di `AGENTS.md`. Alur kompresi ada di `docs/IMAGE-ASSET-PIPELINE.md`. Kedua dokumen berlaku untuk proyek ini; instruksi repo referensi tidak berlaku langsung di sini.
