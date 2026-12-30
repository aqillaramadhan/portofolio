/* Isi jendela: profil, proyek, desain, organisasi, slide, kontak, dan penampil gambar besar */
(() => {
const { A, nada } = ALAT, buat = (...a) => MEJA.buat(...a), tampil = (e, v) => { e.hidden = !v; };
const pergi = (alamat, teks) => buat('button', { class: 'tautan', 'data-buka': alamat }, teks);
const luar = (url, teks) => buat('a', { class: 'tautan', href: url, target: '_blank', rel: 'noopener' }, teks);
const bulat = (n, label, f, k = '') => buat('button', { class: 'tuts putih bulat ' + k, 'aria-label': label, title: label, onclick: () => { nada(.7); f(); }, html: ikon(n) });
/* deretan yang digeser ke samping: roda tetikus dan seret ikut dipakai */
const geserSamping = el => {
  el.addEventListener('wheel', e => { if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; const m = el.scrollWidth - el.clientWidth; if (m < 4 || e.deltaY < 0 && el.scrollLeft < 1 || e.deltaY > 0 && el.scrollLeft > m - 1) return; e.preventDefault(); el.scrollBy({ left: e.deltaY * 1.4, behavior: 'instant' }); }, { passive: false });
  let a = null; el.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; a = { x: e.clientX, s: el.scrollLeft, g: false, k: MEJA.skala(el) }; });
  el.addEventListener('pointermove', e => { if (!a) return; const d = e.clientX - a.x; if (!a.g && Math.abs(d) > 6) { a.g = true; el.classList.add('seret'); el.setPointerCapture(e.pointerId); } if (a.g) el.scrollLeft = a.s - d / a.k; });
  const usai = () => { if (a?.g) { el.classList.remove('seret'); el.dataset.baru = 1; setTimeout(() => delete el.dataset.baru, 60); } a = null; }; el.addEventListener('pointerup', usai); el.addEventListener('pointercancel', usai);
  el.addEventListener('click', e => { if (el.dataset.baru) { e.preventDefault(); e.stopPropagation(); } }, true); el.addEventListener('dragstart', e => e.preventDefault());
};
const halus = () => MEJA.tenang.matches ? 'instant' : 'smooth';

/* ---------- jendela proyek: kuliah, lomba, mandiri ---------- */
function proyek(kat, isi, j) {
  const D = ISI[kat]; let i = -1, stop = null; const panggung = buat('div', { class: 'panggung' }), h = buat('h3'), peran = buat('p', { class: 'peran' }), teks = buat('p', { class: 'teks' }), aksi = buat('div', { class: 'aksi' });
  const rak = buat('div', { class: 'rak', role: 'tablist', 'aria-label': 'Pilih proyek' }, ...D.map((p, q) => buat('button', { class: 'tuts', role: 'tab', id: 'tab-' + p.id, 'aria-controls': 'isi-' + kat, onclick: () => { nada(); pilih(q); } }, p.pendek)));
  const pilih = q => {
    if (q < 0 || q === i) return; i = q; stop?.(); const p = D[q]; [...rak.children].forEach((b, n) => { b.setAttribute('aria-selected', n === q); b.tabIndex = n === q ? 0 : -1; });
    h.textContent = p.judul; peran.textContent = p.peran; teks.textContent = p.teks; aksi.replaceChildren(...[p.terkait && pergi(p.terkait, 'Lihat karya visualnya'), p.url && luar(p.url[1], p.url[0])].filter(Boolean)); tampil(aksi, aksi.children.length);
    panggung.className = 'panggung a-' + p.alat; panggung.replaceChildren(); delete panggung.dataset.n; stop = A[p.alat](panggung, p) || null; panel.setAttribute('aria-labelledby', 'tab-' + p.id); MEJA.bagian(kat, p.id);
  };
  const panel = buat('div', { class: 'panel', role: 'tabpanel', id: 'isi-' + kat }, buat('div', { class: 'cerita' }, buat('div', {}, h, peran), buat('div', {}, teks, aksi)), panggung); isi.append(buat('div', { class: 'proyek' }, rak, panel));
  rak.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); e.stopPropagation(); pilih((i + d + D.length) % D.length); rak.children[i].focus(); });
  j.pilih = id => pilih(D.findIndex(p => p.id === id)); j.panah = k => k === 'ArrowRight' ? pilih((i + 1) % D.length) : k === 'ArrowLeft' ? pilih((i - 1 + D.length) % D.length) : false; pilih(0);
}

/* ---------- desain: carousel dibentang utuh, poster berjajar ---------- */
function desain(isi, j) {
  const D = ISI.desain, pos = D.filter(d => d.jenis === 'poster'); let kini = null;
  const gulung = buat('div', { class: 'gulung', tabindex: 0, 'aria-label': 'Carousel, geser ke samping' }), deret = buat('div', { class: 'deret', tabindex: 0, 'aria-label': 'Poster dan infografis, geser ke samping' }), h = buat('h3'), peran = buat('p', { class: 'peran' }), teks = buat('p', { class: 'teks' });
  /* semua karya berurutan untuk tampilan besar; paper dan stiker dihitung per halaman */
  const SEMUA = D.flatMap(d => (d.hal || [d.id]).map((s, n) => ({ id: d.id, src: `img/karya-${s}.webp`, samar: `img/${d.jenis === 'panorama' ? 'samar' : 'mini'}-${s}.webp`, pano: d.jenis === 'panorama', nama: d.judul + (d.hal ? `, ${n + 1} dari ${d.hal.length}` : '') })));
  const buka = () => ALAT.besar(SEMUA, SEMUA.findIndex(g => g.id === kini.id), q => { const d = D.find(x => x.id === SEMUA[q].id); if (d !== kini) pilih(d, true); });
  /* dua poster terakhir dan pertama digandakan di ujung supaya kiri dan kanannya tidak pernah kosong */
  const urut = [...pos.slice(-2), ...pos, ...pos.slice(0, 2)], kartuDari = p => kartu[pos.indexOf(p) + 2], keTengah = (k, cara) => deret.scrollTo({ left: k.offsetLeft + k.offsetWidth / 2 - deret.clientWidth / 2, behavior: cara });
  const kartu = urut.map((p, n) => { const s = (p.hal || [p.id])[0], im = buat('img', { src: `img/sedang-${s}.webp`, alt: p.judul, loading: 'lazy', decoding: 'async', draggable: 'false' }), k = buat('button', { class: 'kartu' + (p.hal ? ' tumpuk' : ''), 'aria-label': `Perbesar ${p.judul}`, 'aria-hidden': n < 2 || n > pos.length + 1 ? 'true' : null, tabindex: -1, onclick: () => k.classList.contains('pinggir') ? keTengah(k, halus()) : buka() }, im, p.hal ? buat('span', { class: 'lembar' }, `${p.hal.length} ${p.id === 'stiker' ? 'stiker' : 'halaman'}`) : null); deret.append(k); return k; });
  const mini = p => buat('button', { class: 'mini', 'aria-label': p.judul, title: p.judul, onclick: () => { nada(.7); pilih(p); } }, buat('img', { src: `img/mini-${(p.hal || [p.id])[0]}.webp`, alt: '', loading: 'lazy' })), M1 = new Map(D.map(p => [p, mini(p)]));
  const rel = buat('div', { class: 'rel' }, ...ISI.folder.map(f => buat('div', { class: 'grup' }, buat('h4', {}, f.nama), buat('div', { class: 'petakan' + (f.id === 'carousel' ? ' lebar' : '') }, ...f.isi.map(id => M1.get(D.find(d => d.id === id)))))));
  const langkah = d => { if (kini.jenis === 'panorama') { const w = pita.offsetWidth / kini.panel, m = gulung.scrollWidth - gulung.clientWidth; if (d > 0 && gulung.scrollLeft < m - 4 || d < 0 && gulung.scrollLeft > 4) return gulung.scrollTo({ left: (Math.round(gulung.scrollLeft / w) + d) * w, behavior: halus() }); } pilih(D[(D.indexOf(kini) + d + D.length) % D.length]); };
  const panggung = buat('div', { class: 'panggung pamer' }), gambar = MUAT.bingkai({}, panggung), pita = buat('div', { class: 'pita' }, gambar.e); gulung.append(pita);
  const tulis = p => { for (const [q, b] of M1) b.setAttribute('aria-pressed', q === p); h.textContent = p.judul; peran.textContent = p.peran; teks.textContent = p.teks; MEJA.bagian('desain', p.id); };
  const pilih = (p, langsung) => {
    if (!p || p === kini) return; const dulu = kini; kini = p; const P = p.jenis === 'panorama'; tampil(gulung, P); tampil(deret, !P); tulis(p); const b = M1.get(p); if (rel.scrollHeight > rel.clientHeight + 4 || rel.scrollWidth > rel.clientWidth + 4) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); panggung.classList.toggle('terang', !P);
    if (P) { pita.style.aspectRatio = `${p.panel * 720}/900`; for (const i of [...pita.querySelectorAll('.henti')]) i.remove(); pita.append(...[...Array(p.panel)].map((_, n) => buat('i', { class: 'henti', style: `left:${n / p.panel * 100}%;width:${100 / p.panel}%` }))); gambar.tukar(`img/karya-${p.id}.webp`, `img/samar-${p.id}.webp`, `${p.judul}, ${p.teks}`); gulung.scrollTo({ left: 0, behavior: 'instant' }); }
    else { keTengah(kartuDari(p), langsung || dulu?.jenis !== 'poster' ? 'instant' : halus()); miring(); }
  };
  const miring = () => { const c = deret.scrollLeft + deret.clientWidth / 2, t = MEJA.tenang.matches; let dekat = 0, jd = 1e9; kartu.forEach((k, n) => { const w = k.offsetWidth, o = (k.offsetLeft + w / 2 - c) / w, a = Math.max(-1, Math.min(1, o)); if (Math.abs(o) < jd) { jd = Math.abs(o); dekat = n; } k.style.transform = t ? '' : `perspective(1100px) translateX(${-a * 7}%) rotateY(${-a * 24}deg) scale(${1 - Math.abs(a) * .13})`; k.style.zIndex = 20 - Math.round(Math.abs(o) * 2); k.classList.toggle('pinggir', Math.abs(o) > .5); }); return dekat; };
  let tik = false, henti; deret.addEventListener('scroll', () => { if (!tik) { tik = true; requestAnimationFrame(() => { tik = false; miring(); }); } clearTimeout(henti); henti = setTimeout(() => { if (kini?.jenis !== 'poster' || deret.hidden) return; const n = miring(), p = urut[n]; if (n < 2 || n > pos.length + 1) { keTengah(kartuDari(p), 'instant'); miring(); } if (p !== kini) { kini = p; tulis(p); } }, 140); }, { passive: true });
  geserSamping(gulung); geserSamping(deret); gulung.addEventListener('dblclick', buka);
  panggung.append(gulung, deret, bulat('kiri', 'Sebelumnya', () => langkah(-1), 'kr'), bulat('kanan', 'Berikutnya', () => langkah(1), 'kn'), bulat('perbesar', 'Lihat ukuran besar', buka, 'pojok'));
  isi.append(buat('div', { class: 'galeri' }, rel, panggung, buat('div', { class: 'cerita' }, buat('div', {}, h, peran), teks)));
  new ResizeObserver(() => { if (kini?.jenis === 'poster') { keTengah(kartuDari(kini), 'instant'); miring(); } }).observe(deret);
  j.pilih = id => pilih(D.find(d => d.id === id), true); j.panah = k => k === 'ArrowRight' ? langkah(1) : k === 'ArrowLeft' ? langkah(-1) : false; pilih(D.find(d => d.id === j.tunda) || D[0], true);
}

/* ---------- slide portofolio dan tombol unduh ---------- */
const PASANGAN = [null, 'profil', 'kuliah', 'kuliah/tiktok', 'lomba', 'lomba/globalmart', 'mandiri', 'desain/ristek', 'desain/kapibara', 'desain/kreasi', 'desain/blcc', 'desain/cek', 'organisasi', 'kontak'];
function slide(isi, j) {
  const S = ISI.slide, no = n => String(n + 1).padStart(2, '0'); let i = -1; const layar = buat('div', { class: 'layar' }), gambar = MUAT.bingkai({}, layar), nm = buat('p', { class: 'nama' }), alih = buat('button', { class: 'tautan' }, 'Buka versi interaktifnya'), berkas = n => `img/slide-${no(n)}.webp`;
  const strip = buat('div', { class: 'strip', role: 'group', 'aria-label': 'Semua slide' }, ...S.judul.map((t, n) => buat('button', { class: 'mini', 'aria-label': `Slide ${n + 1}, ${t}`, title: t, onclick: () => { nada(.7); pilih(n); } }, buat('img', { src: `img/slide-${no(n)}-mini.webp`, alt: '', width: 240, height: 135, loading: 'lazy' }))));
  const pilih = n => { if (n < 0 || n >= S.jumlah || n === i) return; i = n; gambar.tukar(berkas(n), `img/slide-${no(n)}-mini.webp`, `Slide ${n + 1}: ${S.judul[n]}`, [n + 1 < S.jumlah && berkas(n + 1), n > 0 && berkas(n - 1)]); nm.replaceChildren(buat('b', {}, `${n + 1} / ${S.jumlah}`), ' ' + S.judul[n]); kr.disabled = n === 0; kn.disabled = n === S.jumlah - 1; [...strip.children].forEach((b, q) => b.setAttribute('aria-pressed', q === n)); const b = strip.children[n]; strip.scrollTo({ left: b.offsetLeft - strip.clientWidth / 2 + b.offsetWidth / 2, top: b.offsetTop - strip.clientHeight / 2 + b.offsetHeight / 2, behavior: halus() }); tampil(alih, !!PASANGAN[n]); alih.dataset.buka = PASANGAN[n] || ''; };
  const kr = bulat('kiri', 'Slide sebelumnya', () => pilih(i - 1), 'kr'), kn = bulat('kanan', 'Slide berikutnya', () => pilih(i + 1), 'kn'), luas = () => ALAT.besar(S.judul.map((t, n) => ({ src: berkas(n), samar: `img/slide-${no(n)}-mini.webp`, nama: `Slide ${n + 1}, ${t}`, lebar: true })), i, n => pilih(n));
  const unduh = buat('div', { class: 'unduh' }), kabar = buat('p', { class: 'kabar', role: 'status' }), muka = t => ikon('unduh') + `<span><b>${t}</b><small>${S.jumlah} halaman, ${S.ukuran}</small></span>`;
  /* di situs yang sudah di-hosting PDF-nya diunduh langsung. Di pratinjau Claude, berkasnya disimpan lewat izin unduhan */
  const ambilPdf = async maju => { const r = await fetch(S.pratinjau); if (!r.ok) throw { code: r.status }; const T = +r.headers.get('content-length') || 14.1e6; if (!r.body?.getReader) return r.blob(); const b = r.body.getReader(), P = []; let n = 0; for (;;) { const { done, value } = await b.read(); if (done) return new Blob(P, { type: 'application/pdf' }); P.push(value); n += value.length; maju(Math.min(1, n / T)); } };
  const simpan = async (d, b) => {
    nada(1.2); b.disabled = true; b.classList.add('jalan'); kabar.textContent = ''; const tulis = t => { b.querySelector('b').textContent = t; };
    try { const f = await ambilPdf(p => { b.style.setProperty('--p', p); tulis(`Mengunduh ${Math.round(p * 100)}%`); }); await d.save({ filename: S.pdf, data: f }); kabar.textContent = 'PDF tersimpan.'; }
    catch (e) { kabar.textContent = e?.code === 'declined' ? 'Unduhan dibatalkan.' : e?.code === 'host_unavailable' ? 'Buka halaman ini di browser laptop untuk mengunduh.' : 'PDF belum bisa diunduh. Coba sekali lagi.'; }
    b.disabled = false; b.classList.remove('jalan'); tulis('Unduh PDF');
  };
  if (document.documentElement.dataset.pdf === 'ada') unduh.append(buat('a', { class: 'tuts emas agung', href: S.pdf, download: S.pdf, onclick: () => nada(1.2), html: muka('Unduh PDF') }));
  else if (S.pratinjau && window.claude?.use) window.claude.use('downloads').then(d => { if (!d) return; const b = buat('button', { class: 'tuts emas agung', type: 'button', html: muka('Unduh PDF'), onclick: () => simpan(d, b) }); unduh.append(kabar, b); }).catch(() => {});
  layar.append(kr, buat('button', { class: 'bingkai', 'aria-label': 'Lihat slide ini sepenuh layar', onclick: () => { if (!usap) luas(); } }, gambar.e, buat('span', { class: 'tuts putih bulat pojok', html: ikon('perbesar') })), kn);
  isi.append(buat('div', { class: 'tayang' }, layar, buat('div', { class: 'bawah' }, buat('div', { class: 'ini' }, nm, alih), unduh), strip));
  let x0 = null, usap = false; gambar.e.addEventListener('pointerdown', e => { x0 = e.clientX; usap = false; }); gambar.e.addEventListener('pointerup', e => { if (x0 == null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 45) { usap = true; pilih(i + (d < 0 ? 1 : -1)); setTimeout(() => { usap = false; }, 50); } }); gambar.e.addEventListener('dragstart', e => e.preventDefault()); geserSamping(strip);
  j.pilih = id => pilih(+id - 1); j.panah = k => k === 'ArrowRight' ? pilih(i + 1) : k === 'ArrowLeft' ? pilih(i - 1) : false; pilih(0);
}

/* ---------- profil ---------- */
function profil(isi) {
  const P = ISI.profil, ket = buat('p', { class: 'guna', 'aria-live': 'polite' }, 'Tekan satu tuts untuk melihat dipakai di mana.'), semua = [];
  const kelompok = Object.entries(P.tingkat).map(([t, nama], g) => buat('div', { class: 'tingkat' }, buat('h4', {}, nama), buat('div', {}, ...P.perkakas.filter(a => a.t === t).map(a => { const b = buat('button', { class: 'tuts ' + ['emas', 'langit', 'putih'][g], onclick: () => { nada(); semua.forEach(c => c.setAttribute('aria-pressed', c === b)); ket.replaceChildren(buat('b', {}, a.n), '. ' + (a.di || (t === 'didalami' ? 'Masih saya pelajari.' : 'Saya pakai di beberapa tugas dan proyek.')) + ' ', a.ke ? pergi(a.ke, 'Lihat') : ''); } }, a.n); semua.push(b); return b; }))));
  isi.append(buat('div', { class: 'profil' }, buat('div', { class: 'potret' }, buat('img', { src: 'img/aqill-berdiri.webp', alt: 'Foto Muhammad Aqilla Ramadhan' })), buat('div', { class: 'diri' }, buat('div', {}, buat('p', { class: 'nm' }, ISI.nama), buat('h3', {}, P.judul), buat('p', { class: 'teks' }, P.teks)), buat('dl', {}, ...P.fakta.map(([a, b]) => buat('div', {}, buat('dt', {}, a), buat('dd', {}, b))))), buat('div', { class: 'perkakas' }, ...kelompok, ket)));
}

/* ---------- organisasi: garis waktu ---------- */
function organisasi(isi, j) {
  const L = ISI.linimasa, B = ISI.bulan, th = n => n < 4 ? 2025 : 2026, h = buat('h3'), peran = buat('p', { class: 'peran' }), teks = buat('p', { class: 'teks' }), aksi = buat('div', { class: 'aksi' }); let kini = -1;
  const lama = l => `${B[l.dari]} ${th(l.dari)} sampai ${l.kini ? 'sekarang' : `${B[l.ke]} ${th(l.ke)}`}`;
  const skala = buat('div', { class: 'skala', 'aria-hidden': 'true' }, ...B.map((b, n) => buat('span', {}, b, n === 0 || n === 4 ? buat('em', {}, th(n)) : null)));
  const baris = L.map((l, n) => buat('button', { class: 'lajur', style: `--a:${l.dari};--b:${l.ke + 1}`, onclick: () => { nada(); pilih(n); } }, buat('span', { class: 'tuts ' + l.warna }, buat('span', {}, l.nama), buat('small', {}, lama(l)))));
  const pilih = n => { if (n < 0 || n === kini) return; kini = n; const l = L[n]; baris.forEach((b, q) => b.setAttribute('aria-pressed', q === n)); h.textContent = l.nama; peran.textContent = `${l.peran}, ${lama(l)}`; teks.textContent = l.teks; aksi.replaceChildren(...(l.tautan ? [pergi(l.tautan, 'Lihat soal yang saya susun')] : [])); tampil(aksi, !!l.tautan); MEJA.bagian('organisasi', l.id); };
  isi.append(buat('div', { class: 'waktu' }, buat('div', { class: 'cerita' }, buat('div', {}, buat('div', { class: 'judulan' }, h, aksi), peran), buat('div', {}, teks)), buat('div', { class: 'garis' }, skala, ...baris), buat('div', { class: 'piala' }, ...ISI.prestasi.map(p => buat(p.ke ? 'button' : 'div', { class: 'tuts ' + (p.a.startsWith('Juara') ? 'emas' : 'putih'), 'data-buka': p.ke, title: p.ke ? 'Buka proyeknya' : null, html: ikon(p.a.startsWith('Juara') ? 'trofi' : p.a.startsWith('Special') ? 'bintang' : 'medali') + `<span><b>${p.a}</b>${p.b}<small>${p.c}</small></span>` })))));
  j.pilih = id => pilih(L.findIndex(l => l.id === id)); j.panah = k => /Down|Right/.test(k) ? pilih((kini + 1) % L.length) : pilih((kini - 1 + L.length) % L.length); pilih(3);
}

/* ---------- kontak ---------- */
function kontak(isi) {
  const kabar = buat('p', { class: 'sr', 'aria-live': 'polite' }), surel = ISI.kontak[0].teks; let tm = 0;
  const kartu = ISI.kontak.map(k => buat('a', { class: 'tuts ' + k.warna, href: k.url, target: k.id === 'email' ? null : '_blank', rel: 'noopener', onclick: () => nada(1.2), html: ikon(k.ikon) + `<span><b>${k.nama}</b><em>${k.teks.replace('@', '@<wbr>')}</em></span>` }));
  const salin = async () => { nada(1.2); try { await navigator.clipboard.writeText(surel); } catch { const t = buat('textarea', { style: 'position:fixed;opacity:0' }); t.value = surel; isi.append(t); t.select(); try { document.execCommand('copy'); } catch {} t.remove(); } const tanda = v => { kartu[0].querySelector('em').innerHTML = v ? 'Alamat sudah disalin' : surel.replace('@', '@<wbr>'); bS.innerHTML = ikon(v ? 'centang' : 'salin'); kabar.textContent = v ? 'Alamat email sudah disalin.' : ''; }; tanda(true); clearTimeout(tm); tm = setTimeout(tanda, 2400, false); };
  /* tombol salin menempel di kartu email supaya tidak ada dua tombol untuk alamat yang sama */
  const bS = buat('button', { class: 'tuts putih bulat', type: 'button', title: 'Salin alamat email', 'aria-label': 'Salin alamat email', onclick: salin, html: ikon('salin') });
  isi.append(buat('div', { class: 'sapaan' }, buat('h3', {}, 'Mari terhubung dan membuat proyek yang solutif, berdampak, dan teruji.'), buat('div', { class: 'empat' }, buat('div', { class: 'surel' }, kartu[0], bS), ...kartu.slice(1)), kabar, buat('p', { class: 'ket' }, ISI.catatan)));
}

ALAT.isi = (id, isi, j) => ({ profil, desain, organisasi, slide, kontak }[id] || ((a, b) => proyek(id, a, b)))(isi, j);

/* ---------- penampil gambar besar ---------- */
let lb, D = [], n = 0, balik = null, kabar = null, dekat = false; const luarnya = () => ['meja', 'jendela', 'bar', 'pesan'].map(i => document.getElementById(i));
const rasio = g => { const u = DATA.ukuran[g.src.slice(4, -5)] || [16, 9]; return u[0] / u[1]; };
/* gambar berikutnya langsung tampil samar, lalu menajam begitu selesai dimuat, jadi gambar lama tidak tertinggal di layar */
const tunjuk = q => {
  q = (q + D.length) % D.length; n = q; const g = D[q], L = D.length > 1; dekat = false; lb.dataset.jenis = g.pano ? 'pano' : g.lebar ? 'lebar' : 'poster'; lb.nama.replaceChildren(...(L ? [buat('b', {}, `${q + 1} / ${D.length}`), ' ' + g.nama] : [g.nama]));
  lb.lembar.style.setProperty('--r', rasio(g)); lb.gambar.tukar(g.src, g.samar, g.nama, L ? [D[(q + 1) % D.length].src, D[(q - 1 + D.length) % D.length].src] : []); tampil(lb.kr, L); tampil(lb.kn, L); ukur(); lb.gulir.scrollTo({ left: 0, top: 0, behavior: 'instant' }); kabar?.(q);
};
const ukur = (x = .5, y = .5) => { lb.classList.toggle('dekat', dekat); lb.zoom.innerHTML = ikon(dekat ? 'perkecil' : 'perbesar') + `<span>${dekat ? 'Kecilkan' : 'Perbesar'}</span>`; if (dekat) requestAnimationFrame(() => { lb.gulir.scrollTo({ left: x * lb.lembar.offsetWidth - lb.gulir.clientWidth / 2, top: y * lb.lembar.offsetHeight - lb.gulir.clientHeight / 2, behavior: 'instant' }); }); };
/* panorama digeser dulu sampai ujung, baru pindah ke karya berikutnya */
const maju = d => { const g = lb.gulir, m = g.scrollWidth - g.clientWidth; if (D[n].pano && !dekat && (d > 0 ? g.scrollLeft < m - 6 : g.scrollLeft > 6)) g.scrollBy({ left: d * g.clientWidth * .7, behavior: halus() }); else tunjuk(n + d); };
ALAT.besar = (daftar, q = 0, f) => {
  if (!lb) {
    const lembar = buat('div', { class: 'lembaran' }), gulir = buat('div', { class: 'gulir', tabindex: 0 }, lembar), nama = buat('p'), kr = bulat('kiri', 'Sebelumnya', () => maju(-1), 'kr'), kn = bulat('kanan', 'Berikutnya', () => maju(1), 'kn'), zoom = buat('button', { class: 'tuts putih', onclick: () => { nada(.7); dekat = !dekat; ukur(); } });
    lb = buat('div', { id: 'besar', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Gambar besar' }, buat('header', {}, nama, zoom, buat('button', { class: 'tuts pink', title: 'Tutup gambar', 'aria-label': 'Tutup gambar', onclick: () => { nada(.7); ALAT.tutupBesar(); } }, buat('span', { class: 'laptop' }, 'esc'), buat('span', { class: 'hp' }, 'Tutup'))), gulir, kr, kn, buat('i', { class: 'warnabar atas', 'aria-hidden': 'true' }), buat('i', { class: 'warnabar', 'aria-hidden': 'true' })); const gambar = MUAT.bingkai({}, lb); lembar.append(gambar.e); Object.assign(lb, { gambar, lembar, gulir, nama, kr, kn, zoom }); document.body.append(lb); geserSamping(gulir);
    let tk = null; lembar.addEventListener('pointerdown', e => { tk = [e.clientX, e.clientY]; }); lembar.addEventListener('click', e => { if (tk && Math.hypot(e.clientX - tk[0], e.clientY - tk[1]) > 8) return; const r = lembar.getBoundingClientRect(); dekat = !dekat; ukur((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); }); gulir.addEventListener('click', e => { if (e.target === gulir) ALAT.tutupBesar(); });
  }
  D = daftar; kabar = f; balik = MEJA.asal(); lb.hidden = false; for (const e of luarnya()) e.inert = true; tunjuk(q); lb.gulir.focus({ preventScroll: true });
};
ALAT.tutupBesar = () => { if (!lb || lb.hidden) return false; lb.hidden = true; for (const e of luarnya()) e.inert = false; MEJA.fokus(balik); return true; };
ALAT.tombolBesar = e => { if (!lb || lb.hidden) return false; const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { if (dekat) lb.gulir.scrollBy({ left: d * lb.gulir.clientWidth * .5, behavior: halus() }); else maju(d); e.preventDefault(); } return true; };
})();
