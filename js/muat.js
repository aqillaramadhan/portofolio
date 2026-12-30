/* Semua urusan memuat: layar pembuka, kerangka jendela, dan gambar besar yang tampil bertahap */
const MUAT = (() => {
const { $, $$, buat, batas, jeda, tenang } = MEJA, pernah = new Map();
/* gambar yang sudah pernah selesai dibaca langsung tampil tanpa animasi muat */
const ambil = src => {
  if (pernah.has(src)) return pernah.get(src).janji; const im = new Image(), c = { selesai: false }; im.decoding = 'async'; im.src = src;
  c.janji = im.decode().then(() => { c.selesai = true; return true; }, () => { pernah.delete(src); return false; }); pernah.set(src, c); return c.janji;
};
const ada = src => !!pernah.get(src)?.selesai;

/* satu bingkai gambar: versi kecil yang samar tampil seketika, versi tajamnya menggantikan begitu siap */
const bingkai = (attr = {}, panggung) => {
  const samar = buat('img', { class: 'samar', alt: '', 'aria-hidden': 'true', draggable: 'false' }), utama = buat('img', { class: 'utama', draggable: 'false' }), e = buat('span', { ...attr, class: 'bertahap ' + (attr.class || '') }, samar, utama), wadah = panggung || e; let tuju = ''; wadah.append(buat('i', { class: 'garismuat' }));
  const tukar = (src, kecil, alt, tetangga = []) => {
    if (src === tuju) return; tuju = src; utama.alt = alt; const pasang = () => { if (tuju !== src) return; utama.src = src; const tampil = () => { if (tuju !== src) return; e.classList.remove('memuat'); wadah.classList.remove('memuat'); for (const t of tetangga) if (t) ambil(t); }; utama.decode ? utama.decode().then(tampil, tampil) : tampil(); };
    if (ada(src)) { samar.removeAttribute('src'); return pasang(); }
    if (kecil) samar.src = kecil; else samar.removeAttribute('src'); e.classList.add('memuat'); wadah.classList.add('memuat'); ambil(src).then(pasang);
  };
  return { e, utama, samar, tukar };
};

/* ---------- kerangka jendela, mengikuti susunan isinya ---------- */
const K = (k, ...n) => buat('i', { class: 'kr-' + k }, ...n), ulang = (n, k) => [...Array(n)].map(() => K(k));
const RANGKA = {
  profil: () => [K('foto'), K('kolom', K('judul'), K('baris'), K('baris'), K('baris pendek'), K('kotak', ...ulang(7, 'tuts')))],
  proyek: () => [K('tab', ...ulang(4, 'tuts')), K('teks', K('kolom', K('judul'), K('baris pendek')), K('kolom', K('baris'), K('baris'))), K('panggung')],
  desain: () => [K('rel', ...ulang(10, 'mini')), K('panggung'), K('teks', K('kolom', K('judul'), K('baris pendek')), K('kolom', K('baris'), K('baris pendek')))],
  slide: () => [K('rel', ...ulang(6, 'mini')), K('panggung', K('layar')), K('teks', K('baris pendek'), K('tuts'))],
};
async function jendela(j, isi) {
  const id = j.id.slice(2), t0 = performance.now(), k = buat('div', { class: 'kerangka k-' + (RANGKA[id] ? id : 'proyek'), 'aria-hidden': 'true' }, ...(RANGKA[id] || RANGKA.proyek)()), g = buat('i', { class: 'garismuat maju', style: '--p:.08' }), maju = v => g.style.setProperty('--p', v);
  j.dataset.muat = '1'; j.setAttribute('aria-busy', 'true'); const lebar = parseFloat(j.isi.style.width), tinggi = parseFloat(j.isi.style.height); if (lebar <= 900) k.classList.add('sedang'); if (lebar <= 560) k.classList.add('kecil'); if (tinggi > lebar * .8) k.classList.add('tegak');
  Object.assign(k.style, { width: j.isi.style.width, height: j.isi.style.height, transform: j.isi.style.transform }); j.isi.parentNode.append(k, g);
  if (!tenang.matches) await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); maju(.35);
  isi();
  const R = j.isi.getBoundingClientRect(), G = $$('img', j.isi).filter(im => { if (im.complete && im.naturalWidth || !im.src) return false; const r = im.getBoundingClientRect(); return r.width > 40 && r.right > R.left && r.left < R.right && r.bottom > R.top && r.top < R.bottom; }).slice(0, 16); let n = 0;
  const baca = im => (im.decode ? im.decode() : Promise.resolve()).catch(() => {}).then(() => maju(.35 + .6 * ++n / G.length)); if (!G.length) maju(.8);
  await Promise.race([Promise.all(G.map(baca)), jeda(4000)]); const sisa = 480 - (performance.now() - t0); if (sisa > 0 && !tenang.matches) await jeda(sisa); maju(1);
  if (!tenang.matches) await jeda(90); delete j.dataset.muat; j.removeAttribute('aria-busy'); k.classList.add('usai'); g.classList.add('usai'); setTimeout(() => { k.remove(); g.remove(); }, 260);
}
/* begitu kursor mendekati satu tuts, gambar pertama jendelanya sudah mulai diambil */
const AWAL = { profil: ['img/aqill-berdiri.webp'], desain: ['img/karya-ristek.webp'], slide: ['img/slide-01.webp', 'img/slide-02.webp'], kuliah: [], lomba: [] };
MEJA.siapkan = id => { for (const s of AWAL[id] || []) ambil(s); };

/* ---------- layar pembuka: namanya diketik seiring muatan, spasinya jadi bar muat ---------- */
MEJA.pembuka = true;
(async () => {
  const P = $('#pembuka'), H = $$('.enam b', P), S = $('.spasi', P), t0 = performance.now(); MEJA.atur();
  const kb = document.body.dataset.mode === 'kb', perlu = (kb ? ['kb', 'kb-turun', 'latar', 'aqill-duduk'] : ['pad', 'pad-turun', 'latar-hp', 'aqill-berdiri']).map(n => `img/${n}.webp`), G = [...perlu, ...$$('#orbit .map img').map(i => i.getAttribute('src'))]; let n = 0, p = 0;
  const tugas = [document.fonts?.ready, ...G.map(ambil)].map(t => Promise.resolve(t).then(() => { n++; })), semua = Promise.race([Promise.all(tugas), jeda(7000)]).then(() => { n = tugas.length; });
  let dulu = false; try { dulu = !!sessionStorage.getItem('sudah'); sessionStorage.setItem('sudah', '1'); } catch {} const minimal = tenang.matches ? 0 : dulu ? 350 : 1100;
  /* angka yang tampil tidak pernah mundur dan tidak mendahului waktu minimal */
  await new Promise(usai => { const l = () => { const q = Math.min(n / tugas.length, minimal ? (performance.now() - t0) / minimal : 1); p = Math.max(p, tenang.matches ? q : Math.min(q, p + .06)); S.style.setProperty('--p', p); $('span', S).textContent = Math.round(p * 100) + '%'; H.forEach((b, i) => b.classList.toggle('nyala', p >= (i + 1) / (H.length + .4))); if (p < .999) setTimeout(l, 30); else usai(); }; l(); }); await semua;
  if (!tenang.matches) await jeda(130); P.classList.add('buka'); document.body.classList.add('siap'); MEJA.pembuka = false; MEJA.atur(); MEJA.orbit.jeda('muat', false);
  setTimeout(() => P.remove(), 700); const langsung = location.hash && MEJA.bukaHash(); if (MEJA.antre) MEJA.buka(MEJA.antre); else if (!langsung) setTimeout(MEJA.ketik, 650); MEJA.bar.mulai();
  /* laptop yang berat: folder berhenti berputar, tetapi tetap bisa dibuka dan diputar dengan tangan */
  if (!tenang.matches) { await jeda(1600); let a = 0, b = performance.now(), m = 0; const u = t => { if (t - b < 400) { m += t - b; a++; } b = t; if (a < 50) requestAnimationFrame(u); else if (m / a > 42) MEJA.orbit.jeda('lambat', true); }; requestAnimationFrame(u); }
})();
return { ambil, ada, bingkai, jendela };
})();
