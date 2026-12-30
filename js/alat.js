/* Alat interaktif di jendela proyek. Satu fungsi untuk satu proyek, namanya sama dengan "alat" di isi.js */
const ALAT = (() => {
const M = () => window.MEJA, buat = (...a) => MEJA.buat(...a);
const rp = v => 'Rp' + Math.round(v).toLocaleString('id-ID'), koma = (v, n = 2) => v.toLocaleString('id-ID', { minimumFractionDigits: n, maximumFractionDigits: n });
const acak = b => () => ((b = Math.imul(b ^ b >>> 15, 1 | b) + 0x6D2B79F5 | 0, ((b ^ b >>> 14) >>> 0) / 4294967296));
const NS = 'http://www.w3.org/2000/svg', sv = (t, a = {}, ...k) => { const e = document.createElementNS(NS, t); for (const [n, v] of Object.entries(a)) e.setAttribute(n, v); e.append(...k); return e; };
/* gambar ulang hanya kalau ukurannya benar-benar berubah, bukan setiap kali kartunya ditampilkan lagi */
const pantau = (el, f) => { let w = 0, h = 0; const g = () => { const a = el.clientWidth, b = el.clientHeight; if (!a || !b || a === w && b === h) return; w = a; h = b; f(); }, o = new ResizeObserver(g); o.observe(el); g(); return () => o.disconnect(); };
const nada = v => MEJA.bunyi(v);
const geseran = (nama, min, maks, nilai, langkah, f, format) => {
  const o = buat('output', {}, format(nilai)), i = buat('input', { type: 'range', min, max: maks, step: langkah, value: nilai, 'aria-label': nama });
  const isi = () => { i.style.setProperty('--p', (i.value - min) / (maks - min) * 100 + '%'); i.setAttribute('aria-valuetext', format(+i.value)); };
  i.addEventListener('input', () => { o.textContent = format(+i.value); isi(); f(+i.value); }); isi();
  const e = buat('label', { class: 'geseran' }, buat('span', {}, nama, o), i); e.input = i; e.set = v => { i.value = v; o.textContent = format(+v); isi(); }; return e;
};
const A = {};

/* ---------- rute tercepat, algoritma Dijkstra ---------- */
A.rute = el => {
  const N = { S: ['Pos keamanan', -6.2, 0, 'Pos'], A: ['Gerbang dan lobi', -3.3, 2.1, 'Gerbang'], B: ['Kedatangan bus', -3.3, -2.1, 'Kedatangan'], C: ['Selasar tengah', .6, 2.1, 'Selasar'], D: ['Ruang tunggu', .6, -2.1, 'Ruang tunggu'], E: ['Peron', 4.6, 1.5, 'Peron'], F: ['Parkir bus', 3.7, -2.1, 'Parkir'] };
  const G = [['S', 'A', 3], ['S', 'B', 5], ['A', 'C', 4], ['A', 'D', 7], ['B', 'C', 8], ['B', 'D', 3], ['C', 'D', 5], ['C', 'E', 2], ['D', 'E', 6], ['D', 'F', 2], ['E', 'F', 3]];
  const tutup = new Set(); let tujuan = 'E', hasil, jalan = 0, pos = {};
  const dijkstra = (dari, ke, tanpa) => {
    const d = { [dari]: 0 }, asal = {}, sisa = new Set(Object.keys(N));
    while (sisa.size) {
      const u = [...sisa].reduce((a, b) => (d[b] ?? 1e9) < (d[a] ?? 1e9) ? b : a); if (d[u] == null) break; sisa.delete(u);
      for (const [a, b, w] of G) { if (tanpa.has(a + b) || a !== u && b !== u) continue; const v = a === u ? b : a; if (sisa.has(v) && d[u] + w < (d[v] ?? 1e9)) { d[v] = d[u] + w; asal[v] = u; } }
    }
    if (d[ke] == null) return null; const r = [ke]; while (r[0] !== dari) r.unshift(asal[r[0]]); return { menit: d[ke], rute: r };
  };
  const peta = buat('div', { class: 'peta' }), svg = sv('svg', { role: 'group', 'aria-label': 'Peta terminal. Pilih jalur untuk menutup atau membukanya.' }), angka = buat('strong'), jejak = buat('div', { class: 'jejak' }), beda = buat('p', { class: 'ket' });
  const bAC = buat('button', { class: 'tuts pink', onclick: () => { nada(); tutup.has('AC') ? tutup.delete('AC') : tutup.add('AC'); hitung(); } }), bJ = buat('button', { class: 'tuts emas', onclick: () => { nada(); jalankan(); } }, 'Jalankan'), bU = buat('button', { class: 'tautan', onclick: () => { tutup.clear(); tujuan = 'E'; nada(); hitung(); } }, 'Ulangi dari awal');
  peta.append(svg); el.append(peta, buat('div', { class: 'papanhasil' }, buat('p', { class: 'ket' }, 'Waktu tempuh tercepat'), buat('p', { class: 'nilai', 'aria-live': 'polite' }, angka), jejak, beda, buat('div', { class: 'tombol' }, bAC, bJ, bU)));
  function gambar() {
    const W = peta.clientWidth, H = peta.clientHeight; if (!W || !H) return; const tegak = W < 520 && H > W * .8, mx = tegak ? 70 : Math.min(74, W * .13), my = tegak ? 40 : batasY(H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.replaceChildren(); pos = {};
    for (const [k, [, x, y]] of Object.entries(N)) { const u = (x + 6.2) / 10.8, v = (2.1 - y) / 4.2; pos[k] = tegak ? [mx + v * (W - 2 * mx), my + u * (H - 2 * my - 8)] : [mx + u * (W - 2 * mx), my + v * (H - 2 * my - (H < 300 ? 22 : 14))]; }
    const aktif = new Set(); hasil?.rute.forEach((a, i, r) => { if (i) { aktif.add(r[i - 1] + a); aktif.add(a + r[i - 1]); } });
    for (const [a, b, w] of [...G].sort((p, q) => aktif.has(p[0] + p[1]) - aktif.has(q[0] + q[1]))) {
      const [x0, y0] = pos[a], [x1, y1] = pos[b], id = a + b, x = tutup.has(id), t = id === 'AD' || id === 'BC' ? (tegak ? .7 : H < 300 ? .34 : .3) : tegak && id === 'DF' ? .62 : !tegak && id === 'SA' ? .37 : .5, mxx = x0 + (x1 - x0) * t, myy = y0 + (y1 - y0) * t;
      const g = sv('g', { class: 'sisi' + (x ? ' tutup' : aktif.has(id) ? ' aktif' : ''), role: 'button', tabindex: 0, 'aria-pressed': x, 'aria-label': `Jalur ${N[a][0]} ke ${N[b][0]}, ${w} menit, ${x ? 'ditutup' : 'terbuka'}` },
        sv('line', { class: 'kena', x1: x0, y1: y0, x2: x1, y2: y1 }), sv('line', { class: 'garis', x1: x0, y1: y0, x2: x1, y2: y1 }), sv('circle', { cx: mxx, cy: myy, r: 16 }), Object.assign(sv('text', { x: mxx, y: myy + 5.5 }), { textContent: x ? '×' : w }));
      const ganti = () => { nada(); tutup.has(id) ? tutup.delete(id) : tutup.add(id); hitung(); $f(`[data-id=${id}]`); }; g.dataset.id = id; g.addEventListener('click', ganti); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); ganti(); } }); svg.append(g);
    }
    for (const [k, [utuh, , , pendek]] of Object.entries(N)) {
      const nm = (tegak ? k !== 'S' && W < 330 : W < 470) ? pendek : utuh, [x, y] = pos[k], q = H < 300 ? 18 : 21, g = sv('g', { class: 'simpul' + (k === 'S' ? ' awal' : k === tujuan ? ' akhir' : ''), role: k === 'S' ? 'img' : 'button', 'aria-label': k === 'S' ? 'Pos keamanan, titik awal' : `Pindahkan laporan ke ${utuh}` }, sv('rect', { x: x - q, y: y - q + 4, width: 2 * q, height: 2 * q, rx: 11, class: 'sisi3' }), sv('rect', { x: x - q, y: y - q, width: 2 * q, height: 2 * q, rx: 11 }));
      if (k === tujuan) { const i = sv('svg', { x: x - 13, y: y - 13, width: 26, height: 26, viewBox: '0 0 256 256' }); i.innerHTML = IKON.tas; g.append(i); } else if (k === 'S') { const i = sv('svg', { x: x - 13, y: y - 13, width: 26, height: 26, viewBox: '0 0 256 256' }); i.innerHTML = IKON.petugas; g.append(i); } else g.append(Object.assign(sv('text', { x, y: y + 6.5 }), { textContent: k }));
      if (!tegak && k === 'S') g.append(...nm.split(' ').map((a, i) => Object.assign(sv('text', { class: 'nm', x, y: y + q + 20 + i * 17 }), { textContent: a }))); else g.append(Object.assign(sv('text', tegak && k === 'S' ? { class: 'nm', x: x + 29, y: y + 3, style: 'text-anchor:start' } : { class: 'nm', x: batasX(x, nm, W), y: y + q + (tegak ? 19 : 21) }), { textContent: nm })); if (k !== 'S') { g.setAttribute('tabindex', 0); const pindah = () => { nada(); tujuan = k; hitung(); }; g.addEventListener('click', pindah); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); pindah(); } }); } svg.append(g);
    }
    const p = sv('g', { class: 'petugas', visibility: 'hidden' }, sv('circle', { r: 15 }), Object.assign(sv('svg', { x: -10, y: -10, width: 20, height: 20, viewBox: '0 0 256 256' }), { innerHTML: IKON.orang })); svg.append(p); svg.pt = p;
  }
  const batasY = H => Math.max(24, Math.min(46, H * .1)), batasX = (x, s, W) => Math.max(s.length * 3.9 + 4, Math.min(W - s.length * 3.9 - 4, x)), $f = s => svg.querySelector(s)?.focus({ preventScroll: true });
  function hitung() {
    cancelAnimationFrame(jalan); hasil = dijkstra('S', tujuan, tutup); const biasa = dijkstra('S', tujuan, new Set()); gambar(); angka.textContent = hasil ? hasil.menit + ' menit' : 'Terputus';
    jejak.replaceChildren(...(hasil ? hasil.rute.flatMap((k, i) => [i ? buat('i', {}, '›') : null, buat('b', { title: N[k][0] }, k)]).filter(Boolean) : [])); const s = hasil ? hasil.menit - biasa.menit : 0;
    beda.textContent = !hasil ? 'Semua jalan ke lokasi ini ditutup. Buka salah satunya.' : s ? `Lebih lama ${s} menit karena ada jalur yang ditutup.` : 'Ini rute saat semua jalur terbuka.'; bAC.textContent = tutup.has('AC') ? 'Buka A ke C' : 'Tutup A ke C'; bJ.disabled = !hasil;
  }
  function jalankan() {
    cancelAnimationFrame(jalan); if (!hasil) return; const r = hasil.rute, p = svg.pt, total = hasil.menit, w = []; for (let i = 1; i < r.length; i++) w.push(G.find(g => g[0] + g[1] === r[i - 1] + r[i] || g[1] + g[0] === r[i - 1] + r[i])[2]);
    const t0 = performance.now(), lama = MEJA.tenang.matches ? 1 : total * 260; p.setAttribute('visibility', 'visible');
    const f = t => { let m = Math.min(1, (t - t0) / lama) * total, i = 0; const k = m; while (i < w.length - 1 && m > w[i]) m -= w[i++]; const [a, b] = pos[r[i]], [c, d] = pos[r[i + 1]], q = Math.min(1, m / w[i]); p.setAttribute('transform', `translate(${a + (c - a) * q},${b + (d - b) * q})`); angka.textContent = `Menit ke-${Math.ceil(k)}`; if (k < total) jalan = requestAnimationFrame(f); else { angka.textContent = total + ' menit'; nada(1.2); } }; jalan = requestAnimationFrame(f);
  }
  hitung(); const o = pantau(peta, gambar); return () => { o(); cancelAnimationFrame(jalan); };
};

/* ---------- kalkulator ongkos dari model regresi ---------- */
A.ongkos = el => {
  let km = 2, ojol = 2; const dasar = 8.026 + 5.408 * 6.79, kisi = buat('div', { class: 'kisi', 'aria-hidden': 'true' }), total = buat('strong'), legenda = buat('ul', { class: 'legenda' });
  const g1 = geseran('Jarak rumah ke kampus', 0, 40, km, .5, v => { km = v; hitung(); }, v => koma(v, v % 1 ? 1 : 0) + ' km'), g2 = geseran('Naik ojol dalam seminggu', 0, 14, ojol, 1, v => { ojol = v; hitung(); }, v => v + ' kali');
  el.append(buat('div', { class: 'kendali' }, g1, g2, buat('p', { class: 'ket' }, 'Median di survei kami'), buat('ul', { class: 'median' }, ...[['Asrama', 'Rp0', 0, 0], ['Kos', 'Rp55.500', 2, 2], ['Komuter', 'Rp100.000', 9, 1]].map(([a, b]) => buat('li', {}, buat('span', {}, a), buat('b', {}, b))))),
    buat('div', { class: 'hasil' }, buat('p', { class: 'ket' }, 'Perkiraan ongkos per minggu'), buat('p', { class: 'nilai', 'aria-live': 'polite' }, total), kisi, legenda, buat('p', { class: 'ket' }, '1 tuts = Rp10.000. Perkiraan kasar dari model regresi kami.')));
  for (let i = 0; i < 40; i++) kisi.append(buat('i'));
  function hitung() {
    const a = dasar, b = 5.579 * km, c = 8.552 * ojol, t = a + b + c; total.textContent = rp(Math.round(t) * 1000); const n = Math.round(t / 10), na = Math.round(a / 10), nb = Math.round((a + b) / 10);
    [...kisi.children].forEach((e, i) => { e.className = i >= n ? '' : i < na ? 'dasar' : i < nb ? 'jarak' : 'ojol'; });
    legenda.replaceChildren(...[['dasar', 'Dasar', a], ['jarak', 'Jarak', b], ['ojol', 'Ojol', c]].map(([k, s, v]) => buat('li', { class: k }, buat('i'), s + ' ' + rp(Math.round(v) * 1000))));
  }
  hitung();
};

/* ---------- awan titik untuk menjelaskan korelasi ---------- */
const awan = (n, benih = 7) => { const r = acak(benih), g = () => Math.sqrt(-2 * Math.log(1 - r() * .999)) * Math.cos(6.2832 * r()), p = [...Array(n)].map(() => [g(), g()]); const s = p.map(a => a.slice()), m = k => s.reduce((a, b) => a + b[k], 0) / n; const mx = m(0), my = m(1); let xx = 0, xy = 0; s.forEach(a => { a[0] -= mx; a[1] -= my; xx += a[0] ** 2; xy += a[0] * a[1]; }); s.forEach(a => { a[1] -= xy / xx * a[0]; }); const sx = Math.sqrt(xx / n), sy = Math.sqrt(s.reduce((a, b) => a + b[1] ** 2, 0) / n); return s.map(a => [a[0] / sx, a[1] / sy]); };
const sebar = (el, n, warna) => {
  const P = awan(n), svg = sv('svg', { 'aria-hidden': 'true' }), garis = sv('line', { class: 'tren' }), T = P.map(() => sv('circle', { r: 4.5, fill: warna })); svg.append(garis, ...T); el.append(svg); let r = 0;
  const g = () => { const W = el.clientWidth, H = el.clientHeight; if (!W || !H) return; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); const X = v => W / 2 + v * (W / 2 - 14) / 2.7, Y = v => H / 2 - v * (H / 2 - 14) / 2.7, q = Math.sqrt(1 - r * r), rr = Math.min(5, W / 70); P.forEach(([a, b], i) => { const x = Math.max(-2.6, Math.min(2.6, a)), y = Math.max(-2.6, Math.min(2.6, r * a + q * b)); T[i].setAttribute('cx', X(x)); T[i].setAttribute('cy', Y(y)); T[i].setAttribute('r', Math.max(3, rr)); }); garis.setAttribute('x1', X(-2.5)); garis.setAttribute('y1', Y(-2.5 * r)); garis.setAttribute('x2', X(2.5)); garis.setAttribute('y2', Y(2.5 * r)); };
  const o = pantau(el, g); return { set: v => { r = v; g(); }, get: () => r, stop: o };
};
const meluncur = (dari, ke, f, lama = 900) => { if (MEJA.tenang.matches) return f(ke); const t0 = performance.now(), l = t => { const p = Math.min(1, (t - t0) / lama), e = 1 - (1 - p) ** 3; f(dari + (ke - dari) * e); if (p < 1) requestAnimationFrame(l); }; requestAnimationFrame(l); };

A.tiktok = el => {
  const kotak = buat('div', { class: 'sebar' }), ket = buat('p', { class: 'jawab', 'aria-live': 'polite' }, 'Geser sampai bentuk titiknya sesuai tebakan Anda.'), s = sebar(kotak, 95, '#3450C4'); let buka = false;
  const g = geseran('Tebakan Anda', 0, 1, .6, .01, v => { if (!buka) s.set(v); }, v => koma(v)); s.set(.6);
  const b = buat('button', { class: 'tuts emas', onclick: () => { nada(1.2); if (buka) { buka = false; g.input.disabled = false; s.set(+g.input.value); b.textContent = 'Lihat hasilnya'; ket.textContent = 'Geser sampai bentuk titiknya sesuai tebakan Anda.'; return; } buka = true; g.input.disabled = true; meluncur(s.get(), .107, s.set); b.textContent = 'Tebak lagi'; ket.textContent = `Hasil kami 0,107. Titiknya menyebar, jadi hubungannya tidak terbukti. Tebakan Anda ${koma(+g.input.value)}.`; } }, 'Lihat hasilnya');
  const H = [['Di bawah 1 jam', 22.1], ['1 sampai 2 jam', 30.5], ['2 sampai 3 jam', 16.8], ['3 sampai 5 jam', 20.0], ['Di atas 5 jam', 10.5]];
  el.append(buat('div', { class: 'tebak' }, buat('p', { class: 'ket' }, 'Mendatar: lama bermain TikTok. Tegak: kebiasaan menunda.'), kotak, buat('div', { class: 'baris' }, g, b), ket),
    buat('div', { class: 'batang' }, buat('p', { class: 'ket' }, 'Lama bermain TikTok per hari, 95 mahasiswa'), buat('ul', {}, ...H.map(([a, v]) => buat('li', {}, buat('span', {}, a), buat('i', { style: `--v:${v / 30.5 * 100}%` }), buat('b', {}, koma(v, 1) + '%')))), buat('p', { class: 'ket kecil' }, 'Titik di kiri hanya ilustrasi bentuk korelasi.')));
  return s.stop;
};

/* ---------- COPM: ikuti satu permintaan ---------- */
A.copm = el => {
  const S = ['Masuk', 'Diproses', 'Review', 'Disetujui', 'Terjadwal', 'Tayang'], L = [['dash', 'Dasbor'], ['list', 'Daftar permintaan'], ['create', 'Ajukan permintaan'], ['log', 'Riwayat status']]; let i = 0;
  let hal = 0; const img = MUAT.bingkai(), lihat = q => { hal = q; const [k, n] = L[q]; img.tukar(`img/copm-${k}.webp`, `img/samar-copm-${k}.webp`, `${n} di COPM IPB, isinya data contoh`); }, lb = buat('button', { class: 'bingkai', 'aria-label': 'Perbesar tangkapan layar', onclick: () => besar(L.map(([k, n]) => ({ src: `img/copm-${k}.webp`, samar: `img/samar-copm-${k}.webp`, nama: 'COPM IPB, ' + n.toLowerCase(), lebar: true })), hal) }, img.e, buat('span', { class: 'tuts putih bulat pojok', html: ikon('perbesar') })); lihat(0);
  const t = buat('div', { class: 'pilih' }, ...L.map(([k, n], q) => buat('button', { class: 'tuts putih', 'aria-pressed': q === 0, onclick: e => { nada(.7); lihat(q); [...t.children].forEach(b => b.setAttribute('aria-pressed', b === e.currentTarget)); } }, n)));
  const log = buat('ol', { class: 'log', 'aria-live': 'polite' }), K = S.map((s, q) => buat('button', { class: 'tuts', onclick: () => { nada(); if (q === i) return; log.prepend(buat('li', {}, `${S[i]} ke ${s}, tercatat`)); i = q; tanda(); } }, s)); const tanda = () => K.forEach((b, q) => { b.setAttribute('aria-pressed', q === i); b.className = 'tuts ' + (q === i ? 'emas' : q < i ? 'langit' : 'putih'); }); tanda();
  el.append(buat('div', { class: 'layarcopm' }, lb, t), buat('div', { class: 'alur' }, buat('p', { class: 'ket' }, 'Coba pindahkan statusnya'), buat('p', { class: 'minta' }, 'Poster open donasi buku'), buat('div', { class: 'status' }, ...K), log, buat('p', { class: 'ket kecil' }, 'Semua isi di layar adalah data contoh.')));
};

/* ---------- JUMP: skor menentukan anak tangga ---------- */
A.jump = el => {
  const T = [['Starter', 0, 'Rp500 ribu sampai 5 juta', 6, '12%'], ['Growth', 50, 'Rp5 sampai 20 juta', 12, '11,9%'], ['Mandiri', 70, 'Rp20 sampai 50 juta', 24, '11,8%'], ['Premium', 85, 'Rp50 sampai 100 juta', 36, '11,6%']], J = [['J', 'Judge', 'Usaha dinilai dari transaksi hariannya, bukan dari riwayat kredit.'], ['U', 'Unlock', 'Kredit dibuka bertahap. Lunas dulu, baru naik ke tingkat berikutnya.'], ['M', 'Monitor', 'Tanda kesulitan dibaca sebelum cicilannya macet.'], ['P', 'Progress', 'Setiap pelunasan dipakai untuk membangun usaha, bukan hanya menutup utang.']];
  const tangga = buat('div', { class: 'tangga' }), D = T.map(([n, , l], i) => { const e = buat('div', { class: 'anak', style: `--t:${i}` }, buat('b', {}, n), buat('span', {}, l)); tangga.append(e); return e; }), toko = buat('span', { class: 'toko', html: ikon('toko') }); tangga.append(toko);
  const ket = buat('p', { class: 'jawab', 'aria-live': 'polite' }), arti = buat('p', { class: 'arti', 'aria-live': 'polite' }), K = J.map(([h, n, s]) => buat('button', { class: 'tuts putih', onclick: e => { nada(); K.forEach(b => b.setAttribute('aria-pressed', b === e.currentTarget)); arti.textContent = s; } }, buat('b', {}, h), n)); K[0].setAttribute('aria-pressed', true); arti.textContent = J[0][2];
  const pilih = v => { let i = 0; T.forEach((t, q) => { if (v >= t[1]) i = q; }); D.forEach((d, q) => { d.classList.toggle('on', q === i); d.classList.toggle('lewat', q < i); }); tangga.style.setProperty('--i', i); ket.replaceChildren(`Tingkat ${T[i][0]}: `, buat('span', { class: 'jumlah' }, T[i][2] + ', '), `tenor sampai ${T[i][3]} bulan, bunga ${T[i][4]} per tahun.`); };
  const g = geseran('Skor kesehatan finansial usaha', 0, 100, 62, 1, pilih, v => v); pilih(62);
  el.append(buat('div', { class: 'singkatan' }, buat('p', { class: 'ket' }, 'Arti JUMP'), buat('div', { class: 'jump' }, ...K), arti), buat('div', { class: 'naik' }, tangga, g, ket, buat('p', { class: 'ket kecil' }, 'Angka di sini adalah usulan di paper kami, bukan produk Bank Jago.')));
};

/* ---------- KREASI: cari dua faktor yang terbukti ---------- */
A.esport = el => {
  const P = [.018, .182, .238, .973, .035, .310, .298, .601, .643, .077, null, .275, .382, .235], NM = { 0: 'Chipset ponsel', 4: 'Role pemain' }; let k = new Set(), dibuka = 0;
  const judul = buat('p', { class: 'nilai', 'aria-live': 'polite' }), ket = buat('p', { class: 'jawab' }, 'Tekan tutsnya satu per satu. Nilai p di bawah 0,05 berarti terbukti.'), papan = buat('div', { class: 'faktor' });
  const K = P.map((p, i) => buat('button', { class: 'tuts langit', 'aria-label': `Faktor ${i + 1}, belum dibuka`, onclick: () => buka(i) }, buat('b', {}, 'X' + (i + 1)), buat('span', {}, '?'))); papan.append(...K);
  const cek = () => { judul.textContent = k.size === 2 ? `Ketemu dalam ${dibuka} tuts` : `${k.size} dari 2 ditemukan`; };
  const buka = (i, diam) => { const b = K[i]; if (b.dataset.b) return; b.dataset.b = 1; dibuka++; if (!diam) nada(NM[i] ? 1.4 : .8); const p = P[i]; b.setAttribute('aria-pressed', true); b.setAttribute('aria-label', `Faktor ${i + 1}, ${p == null ? 'tidak bisa dihitung' : 'nilai p ' + koma(p, 3)}`); b.lastChild.textContent = p == null ? 'gugur' : koma(p, 3); b.className = 'tuts ' + (NM[i] ? 'emas' : 'navy'); if (NM[i]) { k.add(i); ket.textContent = `${NM[i]} terbukti berpengaruh, nilai p ${koma(p, 3)}.`; } else if (k.size < 2) ket.textContent = p == null ? `X${i + 1} gugur dari model.` : `X${i + 1} tidak terbukti, nilai p ${koma(p, 3)}.`; cek(); if (k.size === 2) ket.textContent = 'Keduanya chipset ponsel dan role pemain.'; };
  const ulang = () => { nada(); k.clear(); dibuka = 0; K.forEach((b, i) => { delete b.dataset.b; b.className = 'tuts langit'; b.removeAttribute('aria-pressed'); b.lastChild.textContent = '?'; b.setAttribute('aria-label', `Faktor ${i + 1}, belum dibuka`); }); ket.textContent = 'Tekan tutsnya satu per satu. Nilai p di bawah 0,05 berarti terbukti.'; cek(); };
  el.append(buat('div', { class: 'atas' }, buat('div', {}, judul, ket), buat('div', { class: 'tombol' }, buat('button', { class: 'tuts putih', onclick: () => { nada(1.2); K.forEach((b, i) => buka(i, true)); ket.textContent = 'Keduanya chipset ponsel dan role pemain.'; } }, 'Buka semua'), buat('button', { class: 'tuts pink', onclick: ulang }, 'Ulangi'))), papan); cek();
};

/* ---------- OLFACTION: pesanan per bulan dan dua korelasi ---------- */
A.globalmart = el => {
  const D = [12, 43, 8, 69, 21, 2, 1, 9, 29, 73, 199, 126, 90, 68, 32, 16, 57, 67, 9, 18, 13, 2, 2, 3, 2, 5, 3, 43, 24, 30, 7, 3, 3, 1, 1], B = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const baca = buat('p', { class: 'jawab', 'aria-live': 'polite' }), grafik = buat('div', { class: 'bulanan', role: 'group', 'aria-label': 'Pesanan per bulan, 2020 sampai 2022' }), pilih = i => { [...grafik.children].forEach((e, q) => e.classList.toggle('on', q === i)); baca.replaceChildren(buat('b', {}, `${D[i]} pesanan`), ` pada ${B[i % 12]} ${2020 + Math.floor(i / 12)}`); };
  D.forEach((v, i) => grafik.append(buat('button', { class: 'th' + Math.floor(i / 12), style: `--v:${Math.max(1.5, v / 199 * 100)}%`, 'aria-label': `${B[i % 12]} ${2020 + Math.floor(i / 12)}, ${v} pesanan`, tabindex: i === 10 ? 0 : -1, onpointerenter: () => pilih(i), onfocus: () => pilih(i), onclick: () => { nada(.7); pilih(i); } }, buat('i'))));
  grafik.addEventListener('keydown', e => { const a = [...grafik.children], i = a.indexOf(document.activeElement), j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : -9; if (a[j]) { e.preventDefault(); e.stopPropagation(); a[i].tabIndex = -1; a[j].tabIndex = 0; a[j].focus(); } }); pilih(10);
  const k1 = buat('div', { class: 'sebar' }), k2 = buat('div', { class: 'sebar' }), s1 = sebar(k1, 35, '#FFC22E'), s2 = sebar(k2, 35, '#FF8B95'); s1.set(.9265); s2.set(.1188);
  el.append(buat('div', { class: 'kiri' }, baca, grafik, buat('div', { class: 'tahun' }, buat('span', {}, '2020'), buat('span', {}, '2021'), buat('span', {}, '2022'))), buat('div', { class: 'kanan2' }, buat('figure', {}, k1, buat('figcaption', {}, buat('b', {}, '0,93'), 'Total diskon dan jumlah pesanan')), buat('figure', {}, k2, buat('figcaption', {}, buat('b', {}, '0,12'), 'Rata-rata diskon dan keuntungan')), buat('p', { class: 'ket kecil' }, 'Titiknya ilustrasi bentuk korelasi.')));
  return () => { s1.stop(); s2.stop(); };
};

/* ---------- ACTION: satu komentar, beberapa layanan ---------- */
A.keluhan = el => {
  const L = [['infra', 'Infrastruktur'], ['sehat', 'Kesehatan'], ['admin', 'Administrasi'], ['lingk', 'Lingkungan'], ['tertib', 'Ketertiban'], ['trans', 'Lalu lintas'], ['sosial', 'Bantuan sosial'], ['aman', 'Keamanan'], ['didik', 'Pendidikan']];
  const C = [['Jalan rusak, tiap pagi macet.', ['infra', 'trans']], ['Lampu jalan mati, sering ada begal.', ['infra', 'aman']], ['Kali penuh sampah, banyak yang sakit.', ['lingk', 'sehat']], ['Urus KTP harus bolak-balik tiga kali.', ['admin']], ['Bantuan seragam sekolah belum turun.', ['sosial', 'didik']]];
  const K = L.map(([k, n]) => buat('div', { class: 'tuts navy', 'data-k': k, html: ikon(k) + `<span>${n}</span>` })), jawab = buat('p', { class: 'jawab', 'aria-live': 'polite' });
  const B = C.map(([s, y]) => buat('button', { class: 'gelembung', onclick: e => pilih(e.currentTarget, y) }, `“${s}”`)), pilih = (b, y) => { nada(); B.forEach(a => a.setAttribute('aria-pressed', a === b)); K.forEach(k => { const on = y.includes(k.dataset.k); k.className = 'tuts ' + (on ? 'emas on' : 'navy'); }); jawab.textContent = `${y.length} layanan: ${y.map(a => L.find(l => l[0] === a)[1]).join(' dan ').toLowerCase()}.`; };
  el.append(buat('div', { class: 'komentar' }, buat('p', { class: 'ket' }, 'Pilih satu komentar'), ...B), buat('div', { class: 'pilar' }, buat('p', { class: 'ket' }, 'Sembilan pilar layanan'), buat('div', { class: 'sembilan' }, ...K), jawab, buat('p', { class: 'ket kecil' }, 'Komentar contoh, bukan keluaran model.'))); pilih(B[0], C[0][1]);
};

/* ---------- ACADOSCOPE: tebak dari 444 orang ---------- */
A.acadoscope = el => {
  const N = 444, Y = 251, petak = buat('div', { class: 'petak', 'aria-hidden': 'true' }), T = [...Array(N)].map(() => petak.appendChild(buat('i'))), nilai = buat('p', { class: 'nilai', 'aria-live': 'polite' }), ket = buat('p', { class: 'jawab' }, 'Geser untuk menebak, lalu lihat jawabannya.'); let buka = false;
  const warna = (n, c) => T.forEach((t, i) => { t.className = i < n ? c : ''; }), orang = v => Math.round(v / 100 * N), tebak = v => { if (buka) return; warna(orang(v), 'tb'); nilai.textContent = `${orang(v)} orang`; };
  const g = geseran('Tebakan Anda', 0, 100, 30, 1, tebak, v => v + '%'), b = buat('button', { class: 'tuts emas', onclick: () => { nada(1.3); if (buka) { buka = false; g.input.disabled = false; b.textContent = 'Lihat jawabannya'; ket.textContent = 'Geser untuk menebak, lalu lihat jawabannya.'; tebak(+g.input.value); return; } buka = true; g.input.disabled = true; b.textContent = 'Tebak lagi'; const a = orang(+g.input.value), s = Math.abs(+g.input.value - 57); meluncur(a, Y, v => { warna(Math.round(v), 'ya'); nilai.textContent = `${Math.round(v)} orang`; }); ket.textContent = `251 dari 444 orang, sekitar 57%. ` + (s <= 3 ? 'Tebakan Anda tepat.' : `Tebakan Anda ${+g.input.value < 57 ? 'terlalu rendah' : 'terlalu tinggi'} ${s} poin.`); } }, 'Lihat jawabannya');
  el.append(petak, buat('div', { class: 'samping' }, buat('p', { class: 'ket' }, 'Kesulitan mengatur waktu'), nilai, ket, g, b)); tebak(30);
};

/* ---------- AICF: tiga babak ---------- */
A.aicf = el => {
  const B = [['Penyisihan', 19, '20 soal pilihan ganda dan 10 isian singkat, dikerjakan daring.'], ['Semifinal', 10, 'Ada lima soal pemrograman Python yang dinilai otomatis di Judgels.'], ['Final', 6, 'Tantangan prediksi di Kaggle dengan 15.000 baris data latih dan 10.000 baris data uji.']];
  const org = buat('div', { class: 'peserta', 'aria-hidden': 'true' }), O = [...Array(19)].map(() => org.appendChild(buat('span', { class: 'tuts emas', html: ikon('orang') }))), nilai = buat('p', { class: 'nilai', 'aria-live': 'polite' }), ket = buat('p', { class: 'jawab' });
  const K = B.map(([n], i) => buat('button', { class: 'tuts putih', onclick: () => { nada(); pilih(i); } }, n)), pilih = i => { K.forEach((k, q) => k.setAttribute('aria-pressed', q === i)); O.forEach((o, q) => { o.className = 'tuts ' + (q < B[i][1] ? 'emas' : 'kosong'); }); nilai.textContent = B[i][1] + ' peserta'; ket.textContent = B[i][2]; };
  const S = buat('div', { class: 'sepuluh', 'aria-label': 'Sembilan dari sepuluh soal ditulis Aqill' }, ...[...Array(10)].map((_, i) => buat('i', { class: i < 9 ? 'on' : '' }, '?')));
  el.append(buat('div', { class: 'babak' }, buat('div', { class: 'tombol' }, ...K), nilai, ket, org), buat('div', { class: 'tulis' }, buat('p', { class: 'ket' }, 'Soal yang saya tulis sendiri'), S, buat('p', { class: 'jawab' }, 'Sekitar 9 dari 10 soal.'))); pilih(0);
};

/* ---------- dasbor akademik: 500 mahasiswa buatan dari repo aslinya ---------- */
const asli = (p, teks) => { const G = p.gambar.map(([s, n]) => ({ src: `img/${s}.webp`, samar: `img/samar-${s}.webp`, nama: n, lebar: true })); return buat('button', { class: 'asli', onclick: () => { nada(.7); besar(G, 0); } }, buat('img', { src: G[0].src, alt: '', loading: 'lazy' }), buat('span', {}, teks)); };
A.dasbor = (el, p) => {
  const { jalur: J, isi } = DATA.mahasiswa, R = isi.split(';').map((r, i) => { const [h, n, j] = r.split(',').map(Number); return { h, n, j, id: 'M' + String(i + 1).padStart(4, '0'), ok: n >= 65 && h >= 80 }; }), pakai = new Set([0, 1, 2]); let F = R, X, Y;
  const kotak = buat('div', { class: 'sebar mhs' }), svg = sv('svg', { 'aria-hidden': 'true' }), g1 = sv('line', { class: 'batas' }), g2 = sv('line', { class: 'batas' }), t1 = Object.assign(sv('text', {}), { textContent: 'hadir 80%' }), t2 = Object.assign(sv('text', {}), { textContent: 'nilai 65' }), T = R.map(r => sv('circle', { r: 4.6, class: r.ok ? 'aman' : 'awas' })); svg.append(g1, g2, ...T, t1, t2); kotak.append(svg);
  const baca = buat('p', { class: 'ket baca' }, matchMedia('(hover:hover)').matches ? 'Dekatkan kursor ke satu titik.' : 'Sentuh satu titik.'), V = [['Mahasiswa'], ['Rata-rata nilai'], ['Kehadiran'], ['Perlu evaluasi']].map(([n]) => { const b = buat('b'); return { b, e: buat('li', {}, buat('span', {}, n), b) }; });
  const K = J.map((n, i) => buat('button', { class: 'tuts', onclick: () => { nada(); pakai.has(i) ? pakai.delete(i) : pakai.add(i); if (!pakai.size) J.forEach((_, q) => pakai.add(q)); saring(); } }, n));
  const saring = () => { F = R.filter(r => pakai.has(r.j)); K.forEach((k, i) => { k.setAttribute('aria-pressed', pakai.has(i)); k.className = 'tuts ' + (pakai.has(i) ? 'biru' : 'putih'); }); R.forEach((r, i) => T[i].classList.toggle('redup', !pakai.has(r.j))); const rt = k => F.reduce((a, r) => a + r[k], 0) / F.length; V[0].b.textContent = F.length; V[1].b.textContent = koma(rt('n')); V[2].b.textContent = koma(rt('h'), 1) + '%'; V[3].b.textContent = F.filter(r => !r.ok).length; };
  const gambar = () => { const W = kotak.clientWidth, H = kotak.clientHeight; if (!W || !H) return; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); X = v => 14 + (v - 65) / 36 * (W - 30); Y = v => H - 12 - (v - 59) / 28 * (H - 26); R.forEach((r, i) => { T[i].setAttribute('cx', X(r.h + ((i * 37) % 11 - 5) * .06)); T[i].setAttribute('cy', Y(r.n)); }); for (const [e, x1, y1, x2, y2] of [[g1, X(79.5), 6, X(79.5), H - 6], [g2, 6, Y(64.9), W - 6, Y(64.9)]]) { e.setAttribute('x1', x1); e.setAttribute('y1', y1); e.setAttribute('x2', x2); e.setAttribute('y2', y2); } t1.setAttribute('x', X(79.5) - 6); t1.setAttribute('y', 20); t1.setAttribute('text-anchor', 'end'); t2.setAttribute('x', 12); t2.setAttribute('y', Y(64.9) - 7); };
  let lalu; kotak.addEventListener('pointermove', e => { const q = kotak.getBoundingClientRect(), s = MEJA.skala(kotak), x = (e.clientX - q.left) / s, y = (e.clientY - q.top) / s; let m = 22 ** 2, k = -1; R.forEach((r, i) => { if (!pakai.has(r.j)) return; const d = (X(r.h) - x) ** 2 + (Y(r.n) - y) ** 2; if (d < m) { m = d; k = i; } }); if (lalu != null) T[lalu].classList.remove('on'); lalu = k < 0 ? null : k; if (k < 0) return; T[k].classList.add('on'); const r = R[k]; baca.textContent = `${r.id}, ${J[r.j]}: nilai ${koma(r.n, 1)}, hadir ${r.h}%, ${r.ok ? 'aman' : 'perlu evaluasi'}.`; });
  el.append(buat('div', { class: 'kiri' }, buat('p', { class: 'ket' }, 'Mendatar kehadiran, tegak nilai, merah perlu evaluasi.'), kotak, baca), buat('div', { class: 'kanan3' }, buat('p', { class: 'ket' }, 'Saring jalur masuk'), buat('div', { class: 'saring' }, ...K), buat('ul', { class: 'angka' }, ...V.map(v => v.e)), asli(p, 'Lihat tampilan aslinya')));
  saring(); return pantau(kotak, gambar);
};

/* ---------- prediksi startup: jawaban asli dari model Random Forest ---------- */
A.startup = (el, p) => {
  const D = DATA.startup; let d = 5, r = 1, u = 3; const usd = v => 'US$' + (v >= 1e6 ? (v / 1e6).toLocaleString('id-ID') + ' juta' : v / 1e3 + ' ribu'), N = ['Tutup', 'Diakuisisi', 'Masih berjalan'], B = [2, 1, 0].map(k => { const i = buat('i'), b = buat('b'); return { k, i, b, e: buat('li', {}, buat('span', {}, N[k]), i, b) }; }), nilai = buat('p', { class: 'nilai', 'aria-live': 'polite' });
  const hitung = () => { const q = (d * 210 + (r - 1) * 21 + u) * 5, a = parseInt(D.p.slice(q, q + 2), 16), b = parseInt(D.p.slice(q + 2, q + 4), 16), v = [a, b, 100 - a - b], k = +D.p[q + 4]; nilai.textContent = N[k]; B.forEach(x => { x.i.style.setProperty('--v', Math.max(1, v[x.k]) + '%'); x.b.textContent = v[x.k] + '%'; x.e.classList.toggle('on', x.k === k); }); };
  el.append(buat('div', { class: 'kendali' }, geseran('Total pendanaan', 0, D.dana.length - 1, d, 1, v => { d = v; hitung(); }, v => usd(D.dana[v])), geseran('Jumlah ronde pendanaan', 1, 10, r, 1, v => { r = v; hitung(); }, v => v + ' ronde'), geseran('Umur startup', 0, 20, u, 1, v => { u = v; hitung(); }, v => v + ' tahun')),
    buat('div', { class: 'batang ramal' }, buat('p', { class: 'ket' }, 'Tebakan model'), nilai, buat('ul', {}, ...B.map(x => x.e)), buat('p', { class: 'ket kecil' }, 'Akurasinya 71% di data uji. Lebih dari 85% startup di datanya masih berjalan, jadi tebakannya condong ke sana.'), asli(p, 'Lihat tampilan aslinya'))); hitung();
};

const besar = (...a) => ALAT.besar(...a);
return { A, sebar, geseran, meluncur, koma, rp, nada, isi: null };
})();
