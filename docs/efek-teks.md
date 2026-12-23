# Efek teks untuk situs Konsultan ISO

## Temuan dari Adyuta Academy

Arahan utamanya berada di `docs/FRONTEND-REDESIGN-TRACKER.md` bagian “narasi slider teks untuk katalog pelatihan”. Implementasi yang sesuai terlihat pada hero katalog `src/pages/pelatihan/index.astro` dan hero jadwal `src/components/schedule/ScheduleDirectory.astro`: teks tetap ada di HTML, baris judul masuk dengan reveal singkat, paragraf menyusul, dan animasi dimatikan melalui `prefers-reduced-motion`.

Tracker itu juga mencatat kinetic typography ringan untuk kata aksen. Marquee hanya dekoratif. Text scramble, split-flap, dan motion blur tidak diprioritaskan untuk headline karena mengurangi keterbacaan. Slider teks katalog Adyuta memerlukan kontrol sebelumnya/berikutnya, indikator, fokus keyboard, serta pause bila memakai autoplay.

## Keputusan untuk situs ini

- Efek teks bersifat opsional. Mulai dari **masked text reveal** pada hero halaman pilihan, bukan pada semua paragraf atau semua card. Teks asli tetap menjadi satu H1/H2 yang terbaca tanpa JavaScript.
- Gunakan gerak pendek sekitar `0.7–0.85s`, stagger antarbaris `0.03–0.08s`, dan easing `cubic-bezier(0.16, 1, 0.3, 1)` bila judul memang dibagi menjadi baris secara editorial. Hindari memecah kata atau huruf hanya demi animasi.
- Card dapat memakai transisi hover/focus ringan pada permukaan atau ikon aksi; judul dan ringkasan card tidak disembunyikan saat halaman dimuat.
- Selalu hormati `prefers-reduced-motion: reduce`: tampilkan teks penuh tanpa gerak. Jangan menunda kemunculan informasi penting, mengubah urutan baca, atau menyebabkan pergeseran layout.
- Jika efek dipilih dari YAML, gunakan enum yang terbatas seperti `none` dan `masked-reveal`; jangan menyimpan nama kelas CSS atau kode animasi bebas di konten. Pengenal komponen tetap memakai kelas semantik seperti `.shared-hero__title` dan `.content-card__title`.

Saat ini `SharedHero.astro` belum memiliki properti `textEffect`; efek teks belum diterapkan. Keputusan ini menjadi kontrak untuk implementasi dan QA visual setelah halaman dan konten terbit dibuat. Slider teks tidak diperlukan untuk menu layanan, pelatihan, jadwal, dan artikel hanya karena referensi Adyuta memakainya pada katalog.
