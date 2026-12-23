# Usulan: Peta Pendampingan ISO

## Nilai untuk pengunjung

Pengunjung memilih **masalah yang ingin dibenahi** dan **kondisi proses saat ini**. Situs lalu merangkai jalur konsultansi yang relevan: layanan pendampingan, pelatihan untuk tim, jadwal pelatihan yang benar-benar terbit, dan artikel penjelas. Setiap rekomendasi memberi alasan singkat sehingga pengunjung memahami hubungan antara kebutuhannya dan layanan yang ditawarkan.

Contoh alur: pengunjung memilih “proses kerja belum terdokumentasi” dan “tim baru mulai menerapkan sistem manajemen”. Hasil menampilkan tahap pemetaan proses, penyusunan cara kerja, penguatan kompetensi tim, dan evaluasi penerapan. Tautan pada setiap tahap berasal dari konten terbit yang memang sesuai; tidak ada layanan atau jadwal rekaan.

## Cara kerja konten

- Simpan pertanyaan, pilihan, aturan pemetaan, label tahap, dan alasan dalam dokumen `.yml` tervalidasi. Aturan merujuk ID integer global dari `services`, `trainings`, `schedules`, dan `articles`; judul, URL, gambar, dan tanggal tetap di entri koleksi masing-masing.
- Saring `draft: true` dan relasi yang tidak valid. Jadwal hanya muncul jika memang terbit.
- Tahap umum dapat berupa memahami kebutuhan, memetakan proses, merancang dan menerapkan sistem, melatih tim, serta mengevaluasi dan memperbaiki penerapan. Tahap yang tampil harus mengikuti layanan nyata yang tersedia.
- Hasil dapat dibagikan melalui parameter URL yang hanya berisi kode pilihan, tanpa meminta data pribadi.

## Pengalaman visual

Tampilkan satu pertanyaan per langkah dengan indikator kemajuan yang jelas. Hasil memakai bento responsif sebagai peta pendampingan; permukaan dan kontrol mengikuti Material 3. Kelas semantik misalnya `.consulting-path`, `.consulting-path__question`, `.consulting-path__step`, `.consulting-path__service-card`, dan `.consulting-path__reason`, sehingga setiap bagian mudah dirujuk saat revisi. Sediakan daftar tautan yang tetap berguna tanpa animasi atau JavaScript.

## Batas dan validasi

Hasil diberi label **panduan awal memilih pendampingan**, bukan penilaian formal atas organisasi. Ia tidak menghitung skor kesiapan atau menjanjikan hasil tertentu. Sebelum implementasi, isi layanan nyata dan verifikasi seluruh relasinya. Tanpa konten terbit, peta ini tetap menjadi konsep internal dan tidak ditampilkan sebagai hasil placeholder.

Uji navigasi keyboard, urutan fokus, indikator langkah, tampilan ponsel, serta `prefers-reduced-motion`. [W3C menyarankan kemajuan tiap langkah terlihat jelas](https://www.w3.org/WAI/tutorials/forms/multi-page/); [ISO menjelaskan sistem manajemen sebagai langkah berulang untuk memperbaiki kinerja organisasi](https://www.iso.org/cms/live/live/en/sites/isoorg/home/standards/popular-standards/management-system-standards.html).
