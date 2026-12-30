/* Semua teks dan data situs ada di sini. Ubah kalimat di berkas ini saja, tampilannya ikut menyesuaikan. */
const ISI = {
  nama: 'Muhammad Aqilla Ramadhan',
  kontak: [
    { id: 'email', nama: 'Email', teks: 'aqilla_ramadhan@apps.ipb.ac.id', url: 'mailto:aqilla_ramadhan@apps.ipb.ac.id', ikon: 'at', warna: 'pink' },
    { id: 'linkedin', nama: 'LinkedIn', teks: 'linkedin.com/in/aqilla-ramadhan', url: 'https://www.linkedin.com/in/aqilla-ramadhan', ikon: 'linkedin', warna: 'biru' },
    { id: 'github', nama: 'GitHub', teks: 'github.com/aqillaramadhan', url: 'https://github.com/aqillaramadhan', ikon: 'github', warna: 'navy' },
    { id: 'instagram', nama: 'Instagram', teks: '@mmdqilaa', url: 'https://www.instagram.com/mmdqilaa/', ikon: 'instagram', warna: 'emas' },
  ],

  sapa: { sub: 'Mahasiswa Kecerdasan Buatan, IPB University', petunjuk: 'Tekan tuts yang berwarna, ketik hurufnya, atau buka folder yang berputar.', petunjukHp: 'Tekan salah satu tuts di bawah.' },

  /* urutan jendela, tuts pembukanya, dan warnanya (sama dengan warna tutsnya). muat: false = langsung terbuka tanpa layar muat */
  jendela: {
    profil: { tuts: 'P', judul: 'Profil', warna: 'emas', ikon: 'P' },
    kuliah: { tuts: 'K', judul: 'Proyek kuliah', menu: 'Kuliah', warna: 'langit', ikon: 'K' },
    lomba: { tuts: 'L', judul: 'Riset untuk lomba', menu: 'Lomba', warna: 'biru', ikon: 'L' },
    mandiri: { tuts: 'M', judul: 'Proyek organisasi dan mandiri', menu: 'Mandiri', warna: 'emas', ikon: 'M' },
    desain: { tuts: 'D', judul: 'Desain', warna: 'pink', ikon: 'D', lebar: true },
    organisasi: { tuts: 'O', judul: 'Organisasi dan lomba', menu: 'Organisasi', warna: 'pink', ikon: 'O', muat: false },
    slide: { tuts: 'Space', judul: 'Portofolio slide', menu: 'Slide', warna: 'biru', ikon: 'S', lebar: true },
    kontak: { tuts: 'Enter', judul: 'Kontak', warna: 'pink', ikon: 'E', h: 600, muat: false },
  },

  /* kalimat kecil di bawah jendela Kontak */
  catatan: 'Claude turut membantu saya dalam pembuatan dan pengembangan website portofolio ini.',

  /* balon kecil di bar. %j = jam, %b = baterai, | = baris baru. keduanya = baterai rendah dan sudah lewat tengah malam */
  pesan: {
    baterai: 'Baterai kamu tinggal %b%. | Jangan lupa colok charger, ya.',
    malam: 'Sudah pukul %j. | Jangan lupa tidur, ya.',
    keduanya: 'Jam dan baterai saja sudah ngantuk, | masa kamu belum?',
  },

  profil: {
    judul: 'Saya mengubah data jadi cerita yang mudah dipahami.',
    teks: 'Ketertarikan saya pada data berawal dari kompetisi statistika semasa SMA. Sejak itu, saya terbiasa menyusun survei, mengolah hasilnya, lalu menyajikannya lewat visual.',
    fakta: [['Kuliah', 'Kecerdasan Buatan, IPB University, angkatan 62'], ['Sekolah', 'MAN 2 Kota Bogor'], ['Peran sekarang', 'Komisaris Tingkat AI 62']],
    tingkat: { nyaman: 'Paling nyaman', dipakai: 'Dipakai di proyek dan tugas', didalami: 'Sedang didalami' },
    perkakas: [
      { n: 'Canva', t: 'nyaman', di: 'Semua carousel, infografis, dan poster di jendela Desain.', ke: 'desain' },
      { n: 'C++', t: 'nyaman', di: 'Bahasa yang paling lancar saya tulis sendiri.' },
      { n: 'C', t: 'nyaman', di: 'Nyaman saya tulis sendiri, sama seperti C++.' },
      { n: 'Excel', t: 'dipakai' },
      { n: 'Sheets', t: 'dipakai', di: 'Pendataan 222 anggota organisasi untuk situs web Ormawa Eksekutif PKU.', ke: 'organisasi/pku' },
      { n: 'Python', t: 'dipakai', di: 'Survei ACADOSCOPE, riset TikTok, dan dua aplikasi Streamlit.', ke: 'mandiri/acadoscope' },
      { n: 'Java', t: 'dipakai' },
      { n: 'R', t: 'dipakai', di: 'Regresi ongkos mahasiswa di Metode Statistika.', ke: 'kuliah/ongkos' },
      { n: 'SQL', t: 'dipakai', di: 'Basis data COPM IPB dengan PostgreSQL.', ke: 'kuliah/copm' },
      { n: 'Figma', t: 'dipakai' },
      { n: 'CapCut', t: 'dipakai', di: 'Untuk menyunting video.' },
      { n: 'PyTorch', t: 'didalami' },
      { n: 'scikit-learn', t: 'didalami', di: 'Random Forest di aplikasi prediksi startup.', ke: 'mandiri/startup' },
      { n: 'SPSS', t: 'didalami' },
      { n: 'Git', t: 'didalami', di: 'Menyimpan kode di GitHub.' },
      { n: 'Streamlit', t: 'didalami', di: 'Dasbor akademik dan prediksi startup.', ke: 'mandiri/dasbor' },
    ],
  },

  kuliah: [
    { id: 'rute', pendek: 'Rute petugas terminal', judul: 'Rute petugas keamanan di terminal bus', peran: 'Struktur Diskrit 2026. Ketua kelompok, dibantu Claude.',
      teks: 'Laporan paling berbahaya ditangani lebih dulu lewat rute tercepat dari algoritma Dijkstra. Coba tutup salah satu jalur, sistemnya langsung mencari jalan lain.', alat: 'rute', terkait: 'desain/strukdis' },
    { id: 'ongkos', pendek: 'Ongkos ke kampus', judul: 'Berapa ongkos mahasiswa ke kampus?', peran: 'Metode Statistika 2026. Ketua kelompok, olah data, laporan, moderator.',
      teks: 'Kami menyurvei 75 mahasiswa. Ongkos makin besar jika tempat tinggalnya jauh dan sering naik ojol. Frekuensi ke kampus justru tidak terbukti berkaitan.', alat: 'ongkos', terkait: 'desain/metstat' },
    { id: 'tiktok', pendek: 'TikTok dan tugas', judul: 'Apakah TikTok bikin tugas tertunda?', peran: 'Statistika dan Analisis Data 2026. Ketua kelompok, olah data.',
      teks: 'Kami menguji hubungan antara lama bermain TikTok dan kebiasaan menunda tugas pada 95 mahasiswa. Tebak dulu sekuat apa hubungannya, baru lihat hasilnya.', alat: 'tiktok', terkait: 'desain/tiktok' },
    { id: 'copm', pendek: 'COPM IPB', judul: 'COPM IPB, satu pintu permintaan konten', peran: 'Basis Data 2026. Ketua kelompok. PHP dan PostgreSQL.',
      teks: 'Semua permintaan publikasi dari organisasi kampus diajukan di satu tempat. Jadwalnya dicek otomatis dan setiap perubahan statusnya tercatat.', alat: 'copm', url: ['Lihat kodenya di GitHub', 'https://github.com/aqillaramadhan/copm-ipb'] },
  ],

  lomba: [
    { id: 'jump', pendek: 'JUMP, tangga kredit', judul: 'JUMP, tangga kredit untuk usaha kecil', peran: 'BLCC 2026, AIESEC x Bank Jago. Ketua tim, semifinalis.',
      teks: 'Banyak usaha kecil belum terbaca sistem bank. Kami mengusulkan transaksi harian sebagai dasar penilaian, lalu kreditnya dibuka bertahap.', alat: 'jump', terkait: 'desain/blcc' },
    { id: 'esport', pendek: 'Penentu menang e-sport', judul: 'Apa penentu menang di Mobile Legends?', peran: 'KREASI 2024. Ketua tim, riset berdua. Special Award.',
      teks: 'Kami menyurvei siswa yang aktif bermain, lalu menguji tiga model regresi. Hanya dua dari 14 faktor yang terbukti berpengaruh. Coba temukan keduanya.', alat: 'esport', terkait: 'desain/kreasi' },
    { id: 'globalmart', pendek: 'Diskon GlobalMart', judul: 'Diskon besar belum tentu untung besar', peran: 'OLFACTION ITS 2024. Ketua tim, berdua. Juara 3 nasional.',
      teks: 'Total diskon berkorelasi kuat dengan jumlah pesanan, tetapi rata-rata diskonnya hampir tidak berkorelasi dengan keuntungan. Saran kami: diskon yang terarah.', alat: 'globalmart', terkait: 'desain/global' },
    { id: 'keluhan', pendek: 'Keluhan warga', judul: 'Membaca keluhan warga secara otomatis', peran: 'ACTION 2026, UNESA. Kompetisi data mining tim di Kaggle.',
      teks: 'Model kami menandai layanan yang dikeluhkan di 34.791 komentar warga. Satu komentar bisa masuk ke beberapa layanan sekaligus, misalnya jalan dan lalu lintas.', alat: 'keluhan' },
  ],

  mandiri: [
    { id: 'acadoscope', pendek: 'Kendala belajar', judul: 'Apa kendala belajar mahasiswa tahun pertama?', peran: 'ACADOSCOPE, Ristek 2026. Analis data.',
      teks: 'Survei 444 mahasiswa ini saya olah sendiri dengan Python. Tebak dulu, berapa banyak yang kesulitan mengatur waktu?', alat: 'acadoscope' },
    { id: 'aicf', pendek: 'Soal lomba AI', judul: 'Menyusun soal untuk lomba AI nasional', peran: 'AICF 2026, kadiv kompetisi.',
      teks: 'Sekitar 9 dari 10 soal untuk lomba tingkat SMA ini saya tulis sendiri, dari babak penyisihan sampai final.', alat: 'aicf' },
    { id: 'dasbor', pendek: 'Dasbor akademik', judul: 'Academic Command Center', peran: 'Proyek mandiri 2026. Streamlit, data sintetis, dibantu AI.',
      teks: 'Nilai, status, dan kehadiran 500 mahasiswa dirangkum dalam satu layar. Coba saring menurut jalur masuknya.', alat: 'dasbor', gambar: [['acc-1', 'Ringkasan dasbor akademik'], ['acc-2', 'Rincian dasbor akademik']] },
    { id: 'startup', pendek: 'Prediksi startup', judul: 'Startup Success Predictor', peran: 'Proyek mandiri 2026. Random Forest, dibantu AI.',
      teks: 'Aplikasi ini belajar dari data Crunchbase, lalu menebak nasib sebuah startup dari pendanaan dan umurnya. Geser angkanya untuk melihat jawaban modelnya.', alat: 'startup', gambar: [['startup-1', 'Halaman prediksi startup']] },
  ],

  desain: [
    { id: 'ristek', jenis: 'panorama', panel: 7, judul: 'Ristek OS', peran: 'Carousel Instagram 7 panel, 2026', teks: 'Penutup kepengurusan Ristek bergaya komputer lama.' },
    { id: 'kapibara', jenis: 'panorama', panel: 4, judul: 'Carousel Kapibara', peran: '4 panel Instagram, 2026', teks: 'Cerita setahun bersama Kapibara, teman sekelas saya semasa PKU, tahun pertama di IPB.' },
    { id: 'nawanika', jenis: 'panorama', panel: 4, judul: 'Carousel Nawanika', peran: '4 panel Instagram, 2026', teks: 'Cerita dari Nawanika, kelompok orientasi kampus MPKMB 2025, keluarga pertama saya di IPB.' },
    { id: 'mpf', jenis: 'panorama', panel: 6, judul: 'Carousel MPF SSMI', peran: 'Tugas perkenalan diri, 6 panel', teks: 'Kolase denim tentang perjalanan saya dari SMA ke IPB.' },
    { id: 'kreasi', jenis: 'poster', judul: 'Faktor menang e-sport', peran: 'Ketua tim', teks: 'KREASI 2024, Special Award.' },
    { id: 'global', jenis: 'poster', judul: 'GlobalMart Korea', peran: 'Ketua tim', teks: 'OLFACTION ITS 2024, juara 3.' },
    { id: 'tiktok', jenis: 'poster', judul: 'Riset TikTok', peran: 'Ketua kelompok', teks: 'Statistika dan Analisis Data 2026.' },
    { id: 'ss22', jenis: 'poster', judul: 'Akses belajar di panti', peran: 'Ketua kelompok', teks: 'PPKn 2025, terbaik di kelas.' },
    { id: 'blcc', jenis: 'poster', judul: 'Breaking the Mobility Trap', peran: 'Ketua tim', teks: 'Paper BLCC 2026 untuk Bank Jago, sampai semifinal.', hal: ['blcc-1', 'blcc-2', 'blcc-3', 'blcc-4'] },
    { id: 'metstat', jenis: 'poster', judul: 'Ongkos ke kampus', peran: 'Ketua kelompok', teks: 'Metode Statistika 2026.' },
    { id: 'strukdis', jenis: 'poster', judul: 'Terminal Bus', peran: 'Ketua kelompok', teks: 'Struktur Diskrit 2026, dibantu Claude.' },
    { id: 'cek', jenis: 'poster', judul: 'Sebelum pulang, cek ini', peran: 'Poster BRMP Mektan', teks: 'Empat langkah, empat gambar.' },
    { id: 'imbauan', jenis: 'poster', judul: 'Fasilitas kantor', peran: 'Poster BRMP Mektan', teks: 'Satu pesan, tiga contoh barang.' },
    { id: 'stiker', jenis: 'poster', judul: 'Stiker pilah sampah', peran: 'Seri lima stiker, BRMP Mektan Zero Waste', teks: 'Satu warna untuk satu jenis sampah, supaya tidak salah buang.', hal: ['stiker-1', 'stiker-2', 'stiker-3', 'stiker-4', 'stiker-5'] },
  ],

  /* lima folder yang mengelilingi foto, juga jadi pengelompokan di jendela Desain. kertas = gambar yang menyembul dari foldernya */
  folder: [
    { id: 'carousel', nama: 'Carousel', warna: 'langit', isi: ['ristek', 'kapibara', 'nawanika', 'mpf'], kertas: ['kertas-nawanika', 'kertas-kapibara', 'kertas-ristek'] },
    { id: 'infografis', nama: 'Infografis', warna: 'pink', isi: ['kreasi', 'global', 'tiktok', 'ss22'], kertas: ['mini-ss22', 'mini-global', 'mini-kreasi'] },
    { id: 'paper', nama: 'Paper BLCC', pendek: 'Paper', warna: 'biru', isi: ['blcc'], kertas: ['mini-blcc-2', 'mini-blcc-3', 'mini-blcc-1'] },
    { id: 'poster', nama: 'Poster', warna: 'gading', isi: ['metstat', 'strukdis'], kertas: ['mini-strukdis', 'mini-metstat'] },
    { id: 'kampanye', nama: 'Kampanye BRMP', pendek: 'Kampanye', warna: 'navy', isi: ['cek', 'imbauan', 'stiker'], kertas: ['mini-stiker-1', 'mini-imbauan', 'mini-cek'] },
  ],
  brmp: 'BRMP: Badan Perakitan dan Modernisasi Pertanian, Kementerian Pertanian.',

  /* bulan ke-0 = September 2025, bulan ke-15 = Desember 2026 */
  linimasa: [
    { id: 'pif', nama: 'Pay It Forward', peran: 'Peserta dan tim desain', dari: 0, ke: 9, warna: 'emas', teks: 'Bersama kelas SS22 mengadakan kegiatan literasi untuk anak-anak panti asuhan, membuat desain kegiatannya, lalu mewakili kelas mempresentasikan hasilnya.' },
    { id: 'pku', nama: 'Ormawa Eksekutif PKU', peran: 'Staf Biro Riset dan Teknologi', dari: 3, ke: 14, warna: 'langit', teks: 'Mengolah survei ACADOSCOPE, memimpin LEADSCOPE untuk mengevaluasi 95 program kerja, serta mendata 222 anggota dari 13 unit dan 67 kos di sekitar kampus.' },
    { id: 'isac', nama: 'ISAC x SPARC', peran: 'Staf hubungan masyarakat', dari: 6, ke: 8, warna: 'pink', teks: 'Membuat 14 laporan langsung di Instagram Story dan tiga video panduan lokasi untuk lomba olahraga dan seni dengan 21 cabang.' },
    { id: 'komti', nama: 'Komisaris Tingkat AI 62', peran: 'Komisaris tingkat', dari: 12, ke: 15, kini: true, warna: 'emas', teks: 'Menghubungkan mahasiswa dan dosen, dari urusan jadwal kuliah sampai ujian susulan, serta membentuk kabinet angkatan.' },
    { id: 'aicf', nama: 'AICF', peran: 'Kadiv kompetisi', dari: 12, ke: 14, warna: 'langit', teks: 'Memimpin divisi berisi sembilan orang di lomba AI nasional tingkat SMA edisi perdana, dari menyusun soal sampai menetapkan juara.', tautan: 'mandiri/aicf' },
    { id: 'artesion', nama: 'ARTESION', peran: 'Intern relasi', dari: 13, ke: 15, warna: 'pink', teks: 'Menyiapkan kunjungan perusahaan ke blu by BCA Digital, dari menghubungi tujuh perusahaan, menyusun proposal, sampai hari pelaksanaan.' },
  ],
  bulan: ['Sep', 'Okt', 'Nov', 'Des', 'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
  prestasi: [
    { a: 'Juara 3', b: 'OLFACTION ITS', c: 'nasional, 2024', ke: 'lomba/globalmart' },
    { a: 'Juara 3', b: 'OSM ANAVA UGM', c: 'nasional, 2025' },
    { a: 'Special Award', b: 'KREASI', c: '2024', ke: 'lomba/esport' },
    { a: 'Semifinalis', b: 'BLCC Bank Jago', c: '2026', ke: 'lomba/jump' },
    { a: 'Semifinalis', b: 'KJR IPB', c: '2024' },
  ],

  slide: { jumlah: 14, ukuran: '14 MB', pdf: 'Portofolio_Slide_Muhammad Aqilla Ramadhan.pdf', judul: ['Sampul', 'Profil', 'Proyek kuliah, bagian 1', 'Proyek kuliah, bagian 2', 'Riset untuk lomba, bagian 1', 'Riset untuk lomba, bagian 2', 'Proyek organisasi dan mandiri', 'Desain, bagian 1', 'Desain, bagian 2', 'Desain, bagian 3', 'Desain, bagian 4', 'Desain, bagian 5', 'Organisasi dan lomba', 'Kontak'] },
};

/* "e-sport" tidak boleh terputus di akhir baris */
(function utuh(o) { for (const k in o) if (typeof o[k] === 'string') o[k] = o[k].replace(/\be-sport/g, 'e-\u2060sport'); else if (o[k] && typeof o[k] === 'object') utuh(o[k]); })(ISI);
