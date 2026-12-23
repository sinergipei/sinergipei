# Tampilan detail layanan ISO 9001

Tanggal: 23 Desember 2026

Detail `/services/konsultan-iso-9001/` mengikuti arah visual `public/design/rancangan-beranda-03.html`: permukaan biru pucat, teks biru tua, aksen oranye, kartu hero abstrak, kartu lingkup berwarna terukur, tahapan pada bidang biru tua, dan CTA penutup yang jelas. Halaman beranda serta indeks layanan tetap menunggu konten pendukung.

`SharedHero` tetap satu komponen untuk semua koleksi. Data `art` opsional pada blok hero berisi tiga kartu teks dari YAML dan tidak mengubah ukuran minimum maupun kontainer hero. Gaya khusus detail layanan ada di `src/styles/service-detail.css`, diimpor oleh route detail dan dibatasi pada `.site-page--service[data-entry-id="9001"]`. Route memberi tema `service-blue` pada layout agar header dan footer mengikuti palet yang sama. Komponen `ProblemSection`, `BenefitCards`, `ScopeCards`, `ProcessSteps`, FAQ, dan CTA tetap memakai kontrak yang sama; stylesheet menyelaraskan permukaan dan ritmenya. Urutan serta klaim editorial yang sudah terbit tidak diganti.

Tiga blok konten berurutan kini punya tugas visual berbeda: `mengenal-iso-9001` memakai `standard-overview` dengan tanda edisi besar dan tiga fakta; `target-pengguna` memakai `audience-mosaic` dengan daftar berbaris pada bidang biru; `hasil-pendampingan` memakai `deliverables-panel` sebagai panel gelap dengan empat keluaran kerja. Ketiganya menunjuk sumber standar, audiens, atau hasil kerja dari field tingkat layanan; teks daftar tidak disalin ke blok. Renderer gagal bila sumbernya kosong.

Blok paragraf polos dihapus dari skema dan template. `RichParagraph` hanya untuk paragraf dengan `segments` dan minimal satu tautan, diverifikasi oleh skema konten. Template tidak menyediakan placeholder bento umum; penulis menambah blok visual dengan pasangan `type` dan `component` yang sesuai materi.

`type: bento` yang sudah ada pada beranda dibiarkan sesuai batas pekerjaan beranda. Jangan memakainya sebagai nama tunggal untuk semua bento baru; tentukan tipe semantik dan komponen khusus saat kebutuhan kontennya tersedia.

Origin lokal untuk build/CI adalah `http://sinergipei.lan`, diberikan melalui `SITE_URL`. Konfigurasi host aaPanel dan pemetaan DNS berada di luar repo dan perlu diperiksa di lingkungan server yang mengelolanya.
