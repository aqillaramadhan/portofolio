# Website portofolio Muhammad Aqilla Ramadhan

[![Layar depan website: nama, keyboard 3D, dan foto yang dikelilingi folder karya](img/pratinjau.jpg)](https://aqillaramadhan.vercel.app)

Portofolio interaktif bertema meja kerja. Keyboard 3D-nya bisa ditekan, dan setiap tuts membuka jendela berisi proyek, riset, desain, atau pengalaman saya.

**[Buka websitenya](https://aqillaramadhan.vercel.app)**

<p align="center">
  <img src="img/pratinjau-proyek.jpg" width="74%" alt="Jendela proyek kuliah di laptop: grafik riset TikTok yang bisa digeser, lengkap dengan hasilnya">
  <img src="img/pratinjau-hp.jpg" width="24%" alt="Layar depan di HP: nama, foto yang dikelilingi folder karya, dan delapan tuts besar">
  <br>
  <sub>Kiri: jendela proyek di laptop. Kanan: layar depan di HP.</sub>
</p>

## Isi tiap tuts

| Tuts | Jendela | Isi |
|---|---|---|
| `P` | Profil | Perkenalan dan perkakas yang saya pakai |
| `K` | Proyek kuliah | Rute petugas terminal, ongkos ke kampus, riset TikTok, COPM IPB |
| `L` | Riset untuk lomba | Tangga kredit JUMP, faktor menang e-sport, diskon GlobalMart, keluhan warga |
| `M` | Proyek organisasi dan mandiri | Acadoscope, soal lomba AI, dasbor akademik, prediksi startup |
| `D` | Desain | Carousel, infografis, paper, poster, kampanye BRMP |
| `O` | Organisasi dan lomba | Linimasa pengalaman dan penghargaan |
| `Spasi` | Slide portofolio | 14 slide, bisa diunduh sebagai PDF |
| `Enter` | Kontak | Email, LinkedIn, GitHub, Instagram |

Di laptop, tutsnya bisa ditekan langsung dari keyboard. Di HP, tutsnya menjadi tombol besar.

## Susunan berkas

| Berkas | Isi |
|---|---|
| `index.html` | Kerangka halaman |
| `js/isi.js` | Semua teks, tautan, dan urutan proyek |
| `js/data.js` | Data untuk dasbor akademik, prediksi startup, dan grafik lainnya |
| `js/alat.js` | Alat yang bisa dicoba di tiap proyek |
| `js/meja.js` | Keyboard, tata letak, dan perilaku jendela |
| `js/jendela.js` | Isi jendela dan penampil gambar |
| `js/orbit.js` | Folder yang mengelilingi foto |
| `js/bar.js` | Jam, baterai, dan pengingat di bar atas |
| `js/muat.js` | Layar pembuka dan pemuatan gambar bertahap |
| `css/situs.css` | Tampilan |

## Menjalankan di komputer sendiri

Tidak ada proses build. Jalankan server lokal di folder ini, lalu buka `http://localhost:8000`.

```sh
python -m http.server 8000
```

## Dibuat dengan

HTML, CSS, dan JavaScript tanpa framework. Keyboard dan ikonnya dirender dengan Blender. Huruf [National Park](fonts/OFL.txt) (SIL OFL), ikon [Phosphor](js/LISENSI-IKON.txt) (MIT), dan logo perkakas dari Simple Icons (CC0). Claude turut membantu dalam pembuatan dan pengembangan website ini.

Foto dan karya di repo ini tidak untuk dipakai ulang tanpa izin.
