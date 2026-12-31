/* Meja kerja: keyboard 3D, tata letak layar depan, dan jendela. Isi tiap jendela dibuat di jendela.js */
(() => {
const $ = (s, a = document) => a.querySelector(s), $$ = (s, a = document) => [...a.querySelectorAll(s)];
const buat = (tag, attr = {}, ...anak) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attr)) {
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v; else if (k === 'html') e.innerHTML = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'style') e.style.cssText = v; else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...anak.flat().filter(a => a != null && a !== false)); return e;
};
const batas = (v, a, b) => Math.max(a, Math.min(b, v)), jeda = ms => new Promise(r => setTimeout(r, ms));
const tenang = matchMedia('(prefers-reduced-motion: reduce)');
const simpan = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
const M = window.MEJA = { $, $$, buat, batas, jeda, tenang, pembuka: true }; /* pembuka = layar pembuka masih tampil. Selama itu alamat dengan # belum dibaca, jadi tidak boleh dihapus */
/* skala tampil sebuah elemen: isi jendela yang dikecilkan ikut mengecil, jadi gerak kursor di dalamnya dibagi angka ini */
M.skala = e => e.getBoundingClientRect().width / e.offsetWidth || 1;
/* fokus dan garis birunya hanya dikembalikan ke tombol asal kalau pengunjung berpindah dengan Tab. Dengan tetikus atau sentuhan
   fokusnya dilepas, supaya spasi dan Enter tetap jadi tuts pembuka jendela, bukan menekan ulang tombol yang terakhir diklik */
let lewatTab = false; const pakaiTab = v => { if (v !== lewatTab) document.documentElement.classList.toggle('tab', lewatTab = v); }; /* garis fokus hanya untuk orang yang menelusuri halaman dengan Tab */
addEventListener('keydown', e => { if (e.key === 'Tab') pakaiTab(true); }, true); addEventListener('pointerdown', () => pakaiTab(false), true);
M.asal = () => lewatTab && document.activeElement !== document.body ? document.activeElement : null;
M.fokus = e => { const a = e?.isConnected ? e : jendela.get(urutan.at(-1)); if (a) a.focus({ preventScroll: true }); else document.activeElement?.blur?.(); };
/* banyak orang terbiasa klik ganda, dan ketuk ganda di HP. Klik keduanya hanya berlaku untuk benda yang sama, jadi tidak mengenai isi jendela yang baru
   muncul di bawah kursor. Tombol bolak-balik (data-sekali) mengabaikannya, supaya tidak langsung kembali ke keadaan semula */
let tadi = { t: -1e4 }; const tombol = e => e.closest?.('button,a,label,[role=button]');
document.addEventListener('click', e => {
  if (!e.detail) return; const b = tombol(e.target) || e.target, ganda = e.timeStamp - tadi.t < 400 && Math.hypot(e.clientX - tadi.x, e.clientY - tadi.y) < 14;
  if (ganda && (b !== tadi.b && (tombol(b) || tombol(tadi.b) || !b.contains(tadi.b) && !tadi.b.contains(b)) || b.closest?.('[data-sekali]'))) { tadi.t = e.timeStamp; tadi.lewat = true; e.preventDefault(); e.stopPropagation(); } else tadi = { t: e.timeStamp, x: e.clientX, y: e.clientY, b };
}, true);
document.addEventListener('dblclick', e => { if (tadi.lewat) e.stopPropagation(); }, true);

/* ---------- suara tuts, dibuat langsung oleh browser ----------
   Di HP, mesin suara browser baru boleh menyala setelah jari diangkat, dan iPhone menghentikannya lagi setiap pindah aplikasi. Jadi mesinnya dinyalakan di setiap sentuhan,
   dan bunyi yang belum sempat keluar ditahan sebentar. Kalau terlanjur basi, bunyinya dibuang, supaya tidak menumpuk lalu terdengar belakangan */
let ctx, detak, tunda, suara = simpan.get('suara') === '1';
const padamkan = () => { ctx?.close().catch(() => {}); ctx = tunda = null; }, kini = () => performance.now();
const nyalakan = e => {
  if (!suara) return;
  try {
    if (ctx?.state === 'running' && kini() - detak[0] > 400 && ctx.currentTime - detak[1] < (kini() - detak[0]) / 2000) padamkan(); /* di iPhone mesinnya kadang macet walau mengaku menyala */
    if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); ctx.onstatechange = () => { if (tunda && ctx?.state === 'running') { const [keras, t] = tunda; tunda = null; if (kini() - t < 250) M.bunyi(keras); } }; }
    detak = [kini(), ctx.currentTime]; if (tunda && e && e.type !== 'pointerdown') tunda[1] = kini(); if (ctx.state !== 'running') ctx.resume().catch(() => {});
  } catch {}
};
for (const e of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, nyalakan, { capture: true, passive: true });
document.addEventListener('visibilitychange', () => { if (document.hidden) padamkan(); });
M.bunyi = (keras = 1) => {
  if (!suara) return; if (!ctx) nyalakan(); if (ctx?.state !== 'running') { tunda = [keras, kini()]; return; }
  try {
    const t = ctx.currentTime, r = .94 + Math.random() * .12, g = ctx.createGain(); g.gain.value = .5 * keras; g.connect(ctx.destination);
    const n = ctx.createBufferSource(), b = ctx.createBuffer(1, 1200, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < 1200; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / 160);
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1900 * r; f.Q.value = .8; n.buffer = b; n.connect(f).connect(g); n.start(t);
    const o = ctx.createOscillator(), a = ctx.createGain(); o.frequency.setValueAtTime(190 * r, t); o.frequency.exponentialRampToValueAtTime(82, t + .07); a.gain.setValueAtTime(.5, t); a.gain.exponentialRampToValueAtTime(.001, t + .11); o.connect(a).connect(g); o.start(t); o.stop(t + .12);
  } catch {}
};
M.suara = v => { if (v == null) return suara; suara = v; simpan.set('suara', v ? '1' : '0'); if (v) M.bunyi(); else padamkan(); return v; };

/* ---------- keyboard ---------- */
const meja = $('#meja'), sapa = $('#sapa'), alas = $('#lapisKeyboard').appendChild(buat('div', { id: 'alas' })), KE = {}; for (const [id, j] of Object.entries(ISI.jendela)) KE[j.tuts] = id;
$('.sub', sapa).textContent = ISI.sapa.sub.replace(/ (\S+)$/, '\u00a0$1'); /* kata terakhir tidak boleh turun sendirian */
let mode = '', tuts = {}, sela = new Map(), dunia;
const tulisan = (id, j) => id === 'Space' ? ikon('papan') + '<span>Buka slide portofolio</span>' : id === 'Enter' ? ikon('masuk') + `<span>${j.judul}</span>` : `<b translate="no">${id}</b><span>${j.menu || j.judul}</span>`;
/* satu potongan gambar tuts tertekan: kotaknya pada keyboard, lalu letaknya di gambar "-turun" */
const potongan = (tag, [x0, y0, x1, y1, sx, sy], ox = 0, oy = 0) => buat(tag, { style: `left:${x0 - ox}px;top:${y0 - oy}px;width:${x1 - x0}px;height:${y1 - y0}px;background-image:url(img/${mode}-turun.webp);background-position:-${sx}px -${sy}px` });
function bangun(m) {
  mode = m; document.body.dataset.mode = m; tuts = {}; sela.clear(); M.orbit?.foto.classList.remove('t'); $('.petunjuk', sapa).textContent = m === 'kb' ? ISI.sapa.petunjuk : ISI.sapa.petunjukHp;
  const T = TUTS[m]; dunia?.remove();
  dunia = buat('div', { id: 'dunia', style: `width:${T.W}px;height:${T.H}px` }, buat('img', { class: 'dasar', src: `img/${m}.webp`, alt: '', width: T.W, height: T.H - T.atas, style: `top:${T.atas}px` }));
  for (const [id, [x0, y0, x1, y1, ...turun]] of Object.entries(T.tuts)) {
    const j = ISI.jendela[KE[id]], g = T.geser?.[id];
    const e = buat(j ? 'button' : 'span', { class: 'k' + (j ? ' utama t-' + j.warna : ''), style: `left:${x0}px;top:${y0}px;width:${x1 - x0}px;height:${y1 - y0}px`, 'aria-label': j ? `Buka ${j.judul}` : null, title: j && m === 'kb' ? `${j.judul} (tekan ${id === 'Space' ? 'spasi' : id})` : null, 'aria-hidden': j ? null : 'true' },
      potongan('i', turun, x0, y0),
      j && g ? buat('span', { class: 'tl tl-' + KE[id], style: `--dx:${g[0]}px;--dy:${g[1]}px`, html: tulisan(id, j) }) : null, j ? buat('em', { class: 'lampu' }) : null);
    tuts[id] = e; dunia.append(e);
    e.addEventListener('pointerdown', ev => { if (ev.button) return; jari.set(ev.pointerId, id); tekan(id); });
    if (j) { e.addEventListener('click', () => M.buka(KE[id], e)); e.addEventListener('pointerenter', () => M.siapkan?.(KE[id])); }
  }
  $('#lapisKeyboard').prepend(dunia); tandai();
}
/* dua tuts bersebelahan yang turun bersamaan: di tempat tuts yang satu terlihat dinding tuts yang lain, jadi bagian itu ikut diganti */
function sambung() {
  const ya = id => tuts[id]?.matches('.t,.buka');
  for (const s of TUTS[mode].sela) { const [a, b, ...p] = s, dua = ya(a) && ya(b); if (dua && !sela.has(s)) { const e = potongan('u', p); dunia.append(e); e.offsetWidth; sela.set(s, e); } sela.get(s)?.classList.toggle('ya', dua); }
}
function tekan(id, diam) { const e = tuts[id]; if (!e || e.classList.contains('t')) return; e.classList.add('t'); sambung(); if (id === 'Enter' && mode === 'kb') M.orbit?.foto.classList.add('t'); if (!diam) M.bunyi(id === 'Space' || id === 'Enter' ? 1.25 : 1); }
function lepas(id) { if (!tuts[id]?.classList.contains('t')) return; tuts[id].classList.remove('t'); sambung(); if (id === 'Enter') M.orbit?.foto.classList.remove('t'); }
/* tiap jari mengangkat tutsnya sendiri. Kalau dilepas di luar layar dan kabarnya tidak sampai, tutsnya naik begitu kursor bergerak lagi */
const jari = new Map(), angkat = e => { const id = jari.get(e.pointerId); if (id == null) return; jari.delete(e.pointerId); if (![...jari.values()].includes(id)) lepas(id); };
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, angkat, true); addEventListener('pointermove', e => { if (!e.buttons) angkat(e); }, { capture: true, passive: true });

/* ---------- tata letak mengikuti ukuran layar ---------- */
/* daerah aman di iPhone: poni di kiri kanan saat dimiringkan, garis di bawah. Nilainya 0 di layar lain */
const aman = () => { const g = getComputedStyle(meja); return { ki: parseFloat(g.paddingLeft) || 0, ka: parseFloat(g.paddingRight) || 0, ba: parseFloat(g.paddingBottom) || 0 }; };
function atur() {
  const w = meja.clientWidth, h = meja.clientHeight, A = aman(), B = $('#jendela').offsetTop, bawah = batas(h * .02, 8, 28), tinggi = TUTS.kb.badan[3] - TUTS.kb.aqill[1], Ukb = Math.min(w / TUTS.kb.W, (h - B - 10 - bawah) / (tinggi + 40));
  /* HP yang direbahkan: tuts keyboard lengkap terlalu kecil untuk jari, jadi dipakai tuts besar di sisi kanan, nama dan foto di sisi kiri */
  const rebah = h < 520 && w / h > 1.25 && Ukb < .36, m = rebah || w < 1000 && !(w >= 640 && w / h > 1.45) || w / h < 1.15 ? 'pad' : 'kb'; if (m !== mode) bangun(m); document.body.classList.toggle('rebah', rebah);
  const T = TUTS[m], S = [$('h1', sapa), $('.sub', sapa), $('.petunjuk', sapa)]; let U, x, y, dua = false;
  if (m === 'kb') {
    /* seluruh keyboard dan kepala di foto harus muat; sisa tinggi dipakai untuk nama */
    U = Ukb;
    const sisa = h - B - 10 - bawah - tinggi * U; x = (w - T.W * U) / 2; y = h - bawah - T.badan[3] * U - Math.min(Math.max(0, sisa - 24) * .3, 48);
    const foto = [x + T.aqill[0] * U, y + T.aqill[1] * U, T.aqill[2] * U, T.aqill[3] * U], F = batas(176 * U, 62, 190), cx = foto[0] + foto[2] * .475, cy = foto[1] + foto[2] * .277, rx = Math.min(F * 1.92, w - cx - F * .5 - 6), ry = Math.min(F * .54, cy - B - F * .3);
    M.orbit?.atur({ mode: m, foto, F, cx, cy, rx, ry });
    const kiri = x + T.tuts.Tab[0] * U, ada = y + T.badan[1] * U - B, lebar = cx - rx - F * .5 - kiri - 12, f = batas(Math.max(Math.min(lebar / 14.6, ada / 2.7), Math.min(lebar / 9, ada / 3.75)), 26, 108);
    sapa.style.cssText = `left:${kiri}px;top:${B}px;width:${Math.min(lebar, f * 14.6)}px`; S[0].style.fontSize = f + 'px'; S[1].style.fontSize = batas(f * .37, 15, 30) + 'px'; S[2].style.fontSize = batas(f * .28, 14, 21) + 'px'; S[2].hidden = ada < 150;
    sapa.style.top = B + Math.max(6, (ada - sapa.offsetHeight) * .5) + 'px';
    dunia.style.setProperty('--besar', 54 + 'px'); dunia.style.setProperty('--kecil', Math.min(33, Math.max(10.5, Math.min(16, 23.2 * U)) / U) + 'px'); dunia.style.setProperty('--sedang', Math.max(15, 40 * U) / U + 'px');
  } else if (rebah) {
    /* kotak = bagian gambar yang berisi delapan tuts, dipotong tepat di celah antar tuts, lalu diberi rangka */
    const [a0, b0, a1, b1] = [674, 50, 1724, 828], t = 28; const ha = h - A.ba * .6, wa = w - A.ki - A.ka; U = Math.min((ha - B - 24) / (b1 - b0 + t * 2), wa * .5 / (a1 - a0 + t * 2)); const lp = (a1 - a0 + t * 2) * U, tp = (b1 - b0 + t * 2) * U, px = w - lp - Math.max(14, Math.min(wa * .03, 40), A.ka), py = B + (ha - B - tp) / 2 - 2;
    x = px + (t - a0) * U; y = py + (t - b0) * U; alas.style.cssText = `left:${px}px;top:${py}px;width:${lp}px;height:${tp}px;--u:${U}`;
    const kiri = Math.max(16, Math.min(wa * .03, 40), A.ki), lebar = px - kiri - 12, R = M.orbit?.berdiri || .5; dua = lebar > (h - B) * 1.7; S[0].classList.toggle('dua', dua); S[2].hidden = true;
    let f, ruang, tinggi, cx, F, rx;
    if (dua) {
      /* layarnya pendek sekali, misalnya Safari yang menampilkan bar alamat dan bar tab: namanya dua baris di kiri, jadi fotonya bisa setinggi layar di sebelahnya */
      ruang = h - B - 10; tinggi = ruang / .56; cx = px - 2 - tinggi * R * .46; const kolom = cx - tinggi * R * .135 - 16 - kiri; f = batas(Math.min(kolom / 8.5, ruang * .17), 17.5, 46); F = batas(ruang * .27, 46, 104); rx = Math.min(px - cx - F * .5, F * 2.6);
      sapa.style.cssText = `left:${kiri}px;top:${B + 14}px;width:${kolom}px`; S[0].style.fontSize = f + 'px'; S[1].style.fontSize = batas(f * .42, 12, 19) + 'px';
    } else {
      f = batas(Math.min(lebar / 14.6, (h - B) * .125), 17.5, 46); sapa.style.cssText = `left:${kiri}px;top:${B + f * .42}px;width:${lebar}px`; S[0].style.fontSize = f + 'px'; S[1].style.fontSize = batas(lebar / 22.5, 12, 19) + 'px';
      ruang = h - (B + f * .42 + sapa.offsetHeight) - 6; tinggi = batas(ruang / .56, 120, 700); cx = kiri + lebar / 2; F = batas(ruang * .36, 46, 104); rx = Math.min(lebar / 2 - F * .5, F * 2.6);
    }
    M.orbit?.atur({ mode: m, foto: [cx - tinggi * R / 2, h - ruang, tinggi * R, tinggi], potong: Math.max(0, tinggi - ruang - 2), F, cx, cy: h - ruang + tinggi * (dua ? .315 : .262), rx, ry: F * .42 });
  } else {
    /* HP tegak: fotonya yang diutamakan. Di layar pendek (misalnya Safari dengan bar alamatnya) petunjuknya disembunyikan dulu, lalu namanya
       mengecil sampai jadi satu baris, dan terakhir tutsnya sedikit mengecil, supaya ukuran badannya tetap sebanding dengan lebar layar.
       tepian = ukuran terkecil supaya gambar tutsnya masih menutup layar dari tepi ke tepi */
    const K = T.tuts, lebarTuts = K.L[2] - K.P[0], perLebar = (K.Enter[3] - 27) / lebarTuts, dasar = Math.max(10, h * .018, A.ba), orang = Math.min(w * .56, h * .32) + 4, tepian = (w / 2 + 6) / (T.W / 2) * lebarTuts, penuh = Math.max(Math.min(w * .945, h * .66, 520), tepian), kiri = Math.max(16, w / 2 - penuh / 2), lebar = Math.min(w - 32, penuh), s1 = batas(lebar / 22.5, 13.5, 22), s2 = batas(lebar / 24, 15, 18);
    const sisa = h - B - orang - dasar - penuh * perLebar - s1 * 1.8, duaBaris = Math.min(lebar * .117, 60), p = s2 * 1.95; let petunjuk = (sisa - p) / 2.44 >= Math.min(duaBaris, 36), f = Math.min(duaBaris, (sisa - (petunjuk ? p : 0)) / 2.44); const satu = f < 33; if (satu) { f = Math.min(lebar / 14.6, 32); petunjuk = sisa >= f * 1.42 + p; }
    const lp = satu ? batas((sisa - f * 1.42) / perLebar + penuh, Math.max(penuh * .8, tepian), penuh) : penuh; U = lp / lebarTuts; x = w / 2 - (K.P[0] + K.L[2]) / 2 * U; y = h - K.Enter[3] * U - dasar; const atas = y + 27 * U;
    sapa.style.cssText = `left:${kiri}px;top:${B + f * .4}px;width:${lebar}px`; S[0].style.fontSize = f + 'px'; S[1].style.fontSize = s1 + 'px'; S[2].style.fontSize = s2 + 'px'; S[2].hidden = !petunjuk; dua = !satu;
    S[0].classList.toggle('dua', dua);
    /* foto berdiri di belakang keyboard: badannya tertutup tepi atas keyboard (27 px di gambar pad), jadi tidak ada potongan yang terlihat */
    const ruang = atas - (B + f * .4 + sapa.offsetHeight) - 4, tinggi = batas(ruang / .52, 150, 900), lebarFoto = tinggi * (M.orbit?.berdiri || .5), F = batas(Math.min(ruang * .33, w * .215), 50, 118), cy = atas - ruang + tinggi * .262;
    M.orbit?.atur({ mode: m, foto: [w / 2 - lebarFoto / 2, atas - ruang, lebarFoto, tinggi], potong: Math.max(0, tinggi - ruang - 40), F, cx: w / 2, cy, rx: Math.min(w / 2 - F * .55 - 4, F * 2.5), ry: F * .42 });
  }
  dunia.style.transform = `translate3d(${x}px,${y}px,${m === 'pad' ? 90 : 0}px) scale(${U})`; /* di HP keyboardnya di depan semua folder, termasuk di Safari */
  for (const j of jendela.values()) muat(j); tepi();
}
M.atur = atur;
/* Safari di iPhone mengambil warna daerah di belakang bar alamatnya dari elemen tetap di tepi halaman, lalu menyimpannya sampai ada elemen tetap yang baru.
   Pita ini tidak terlihat, warnanya sama dengan latar body, dan dibuat ulang setiap warna itu berganti */
let pita; function tepi() { const w = getComputedStyle(document.body).backgroundColor; if (pita?.style.backgroundColor === w) return; pita?.remove(); pita = buat('i', { class: 'warnabar', 'aria-hidden': 'true', style: `background-color:${w}` }); document.body.append(pita); }

/* ---------- gerak halus mengikuti kursor ---------- */
let mx = 0, my = 0, cx = 0, cy = 0, jalan = false, lalu = 0, lambat = 0; /* di laptop yang berat, gerak ini mati sendiri */
const lapis = [[$('#lapisLatar'), -9, -6], [$('#lapisKeyboard'), 5, 3]];
function halus(t) { const d = t - lalu; lalu = t; if (d > 40 && d < 400 && ++lambat > 14) { for (const [e] of lapis) e.style.transform = ''; jalan = false; return; } cx += (mx - cx) * .09; cy += (my - cy) * .09; for (const [e, a, b] of lapis) e.style.transform = `translate3d(${(cx * a).toFixed(2)}px,${(cy * b).toFixed(2)}px,0)`; if (Math.abs(mx - cx) + Math.abs(my - cy) > .004) requestAnimationFrame(halus); else jalan = false; }
if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => { if (tenang.matches || lambat > 14 || document.body.dataset.jendela) return; mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; if (!jalan) { jalan = true; requestAnimationFrame(halus); } }, { passive: true });

/* ---------- jendela ---------- */
const jendela = new Map(), wadah = $('#jendela'); let zz = 1, urutan = [], terakhir = [];
const layarHp = matchMedia('(max-width:759px),(max-height:519px)'), layarPendek = matchMedia('(max-height:705px)'), layarPalingPendek = matchMedia('(max-height:590px)'); M.sempit = () => layarHp.matches; /* sama persis dengan syarat di situs.css */
/* ukuran bawaan di layar ini. Isi jendela dirancang pas untuk ukuran bawaan, lalu diperkecil atau diperbesar bersama jendelanya */
function bawaan(J) { const W = wadah.clientWidth, H = wadah.clientHeight; return { W, H, w: Math.min(J.lebar ? 1600 : 1240, W - 48), h: Math.min(J.h || 9999, J.lebar ? 960 : 760, H - (layarPalingPendek.matches ? 18 : 26)) }; }
function muat(j) {
  const { W, H, w: w0, h: h0 } = bawaan(j.J), hp = M.sempit(), L = j.letak, penuh = hp || !!j.dataset.penuh; let w = W, h = H, x = 0, y = 0;
  if (!penuh) {
    w = batas(L.w ?? w0, Math.max(300, w0 * .4), W - 8); h = batas(L.h ?? h0, Math.max(200, h0 * .4), H - 8);
    const sisi = Math.max(0, (W - w) / 2 - 6); x = batas(L.x ?? (W - w) / 2 + batas(L.n * 20, -sisi, sisi), 90 - w, W - 90); y = batas(L.y ?? batas((H - h) / 2 - 4 + Math.abs(L.n) * 7, 6, Math.max(6, H - h - 10)), 0, H - 50);
  }
  const A = penuh ? aman() : { ki: 0, ka: 0 }, k0 = layarPalingPendek.matches && !hp ? 42 : layarPendek.matches ? 46 : 54, hs = hp ? 1 : batas(Math.min(w / w0, h / h0), .62, 1.15), k = Math.round(k0 * hs), s = hp ? 1 : batas(Math.min(w / w0, (h - k) / (h0 - k0)), .3, 1.4);
  j.classList.toggle('penuh', penuh); j.s = s; Object.assign(j.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' }); j.style.setProperty('--hs', hs); j.style.setProperty('--k', k + 'px');
  j.isi.style.setProperty('--vh', hp ? meja.clientHeight + 'px' : (h - k) / s + k0 + 72 + 'px'); Object.assign(j.isi.style, { width: (w - A.ki - A.ka) / s + 'px', height: (h - k) / s + 'px', transform: Math.abs(s - 1) < .002 ? 'none' : `scale(${s})` });
}
function depan(id) { const j = jendela.get(id); if (!j) return; j.style.zIndex = ++zz; urutan = urutan.filter(a => a !== id); urutan.push(id); tandai(); }
function tandai() {
  const atas = urutan.at(-1); if (atas) { document.body.dataset.jendela = urutan.length; document.body.dataset.atas = atas; } else { delete document.body.dataset.jendela; delete document.body.dataset.atas; } tepi();
  for (const [id, J] of Object.entries(ISI.jendela)) { const st = id === atas ? 'atas' : urutan.includes(id) ? 'buka' : jendela.get(id)?.mini ? 'mini' : ''; tuts[J.tuts]?.classList.toggle('buka', st === 'atas' || st === 'buka'); tuts[J.tuts]?.classList.toggle('turun', st === 'mini'); M.bar?.tandai(id, st); } sambung();
  M.orbit?.jeda('jendela', !!atas); M.jaga?.();
  const bg = atas && jendela.get(atas).dataset.bagian, h = atas ? '#' + atas + (bg ? '-' + bg : '') : location.pathname + location.search; if (M.pembuka) return; try { history.replaceState(null, '', h); } catch {}
}
M.bagian = (id, sub) => { const j = jendela.get(id); if (!j) return; j.dataset.bagian = sub; if (urutan.at(-1) === id) tandai(); };
/* jendela tumbuh dari tutsnya, dan mengecil kembali ke sana */
function terbang(j, el, masuk) {
  const r = { left: j.offsetLeft, top: j.offsetTop + wadah.offsetTop, width: j.offsetWidth, height: j.offsetHeight }, q = el?.getBoundingClientRect?.(), k = q?.width ? q : { left: innerWidth / 2 - 40, top: innerHeight * .8, width: 80, height: 40 };
  const kecil = { transform: `translate(${k.left + k.width / 2 - r.left - r.width / 2}px,${k.top + k.height / 2 - r.top - r.height / 2}px) scale(${Math.max(.03, k.width / r.width)},${Math.max(.03, k.height / r.height)})`, opacity: masuk ? .4 : .2 }, utuh = { transform: 'none', opacity: 1 };
  return j.animate(masuk ? [kecil, utuh] : [utuh, kecil], { duration: masuk ? 320 : 230, easing: masuk ? 'cubic-bezier(.2,.85,.25,1)' : 'cubic-bezier(.5,0,.7,.4)' });
}
const tombolKepala = (nama, ik, k, f) => buat('button', { class: 'tuts ' + k, type: 'button', 'data-sekali': true, title: nama, 'aria-label': nama, onclick: f, html: ik });
function rangka(id, J) {
  const isi = buat('div', { class: 'isi', tabindex: '-1' }), jd = 'jd-' + id;
  const j = buat('section', { class: `jdl w-${J.warna} i-${id}`, id: 'w-' + id, role: 'dialog', 'aria-labelledby': jd, tabindex: '-1' },
    buat('header', {}, buat('img', { src: `img/ikon-${J.ikon}.webp`, alt: '' }), buat('h2', { id: jd }, buat('span', { class: 'laptop' }, J.judul), buat('span', { class: 'hp' }, J.menu || J.judul)),
      tombolKepala('Kecilkan ke bar', ikon('mini'), 'putih kecilkan', () => kecilkan(id)), tombolKepala('Penuhi layar', ikon('maks'), 'putih besar', () => penuhkan(j)),
      tombolKepala('Tutup jendela', '<span class="laptop">esc</span><span class="hp">Tutup</span>', 'pink tutup', () => tutup(id))), buat('div', { class: 'badan' }, isi), buat('div', { class: 'ubah', 'aria-hidden': 'true' }));
  const n = jendela.size % 4; Object.assign(j, { J, isi, letak: { n: J.lebar ? 0 : n % 2 ? -Math.ceil(n / 2) : n / 2 } }); jendela.set(id, j); wadah.append(j); muat(j); gerakkan(j); j.addEventListener('pointerdown', () => { if (!j.pergi && urutan.at(-1) !== id) depan(id); }, true);
  return j;
}
M.buka = (alamat, dari) => {
  const [id, bagian] = alamat.split('/'), J = ISI.jendela[id]; if (!J) return; let j = jendela.get(id); const baru = !j, muncul = baru || j.hidden || j.pergi; dari ??= tuts[J.tuts];
  if (baru) j = rangka(id, J);
  else if (muncul) { j.pergi?.cancel(); j.pergi = null; j.hidden = false; j.classList.remove('pergi'); tahan(); if (!j.mini) j.letak = { n: j.letak.n }; j.mini = false; muat(j); }
  if (M.sempit()) M.bar?.diam(); depan(id); if (bagian) { if (j.pilih) j.pilih(bagian); else j.tunda = bagian; }
  if (muncul) { const a = M.asal(); j.dari = a && !j.contains(a) ? a : null; }
  if (baru) isiJendela(id, j); if (muncul && !tenang.matches) terbang(j, dari, true);
  j.focus({ preventScroll: true });
};
/* pertama kali dibuka: kerangkanya tampil dulu, isinya menyusul setelah gambar yang terlihat selesai dimuat */
async function isiJendela(id, j) {
  const isi = () => { ALAT.isi(id, j.isi, j); if (j.tunda) { j.pilih?.(j.tunda); delete j.tunda; } }; if (j.J.muat === false) return isi();
  await MUAT.jendela(j, isi);
}
/* selama ada jendela yang mengecil, klik kedua dari klik ganda tidak boleh tembus ke tuts atau folder di belakangnya */
const tahan = () => wadah.classList.toggle('tahan', [...jendela.values()].some(j => j.pergi));
function pergi(id, ke, mini) {
  const j = jendela.get(id); if (!j || j.hidden || j.pergi) return; urutan = urutan.filter(a => a !== id); j.mini = mini; tandai(); M.bunyi(.8);
  const selesai = () => { j.pergi = null; j.hidden = true; j.classList.remove('pergi'); tahan(); if (mini) M.bar?.sentuh(id); }; if (tenang.matches) selesai(); else { j.classList.add('pergi'); const a = j.pergi = terbang(j, ke, false); a.onfinish = selesai; tahan(); }
  const w = jendela.get(urutan.at(-1)); M.fokus(j.dari && (!w || w.contains(j.dari)) ? j.dari : w);
}
const tutup = id => { const j = jendela.get(id); if (j?.dataset.penuh) setPenuh(j, false); pergi(id, tuts[ISI.jendela[id].tuts], false); }, kecilkan = id => pergi(id, M.bar?.tuts(id) || tuts[ISI.jendela[id].tuts], true);
const tutupAtas = () => { const id = urutan.at(-1); if (id) tutup(id); return !!id; };
M.kecilkan = kecilkan; M.atas = () => urutan.at(-1); M.terbuka = id => urutan.includes(id);
/* tombol logo: semua jendela turun ke bar, tekan lagi untuk mengembalikannya */
M.meja = () => {
  if (urutan.length) { terakhir = [...urutan]; for (const id of terakhir) kecilkan(id); return; }
  const L = terakhir.filter(id => jendela.get(id)?.mini); terakhir = []; if (L.length) for (const id of L) M.buka(id, M.bar?.tuts(id)); else M.ketik();
};
function setPenuh(j, p) { if (p) j.dataset.penuh = 1; else delete j.dataset.penuh; const b = $('.besar', j); b.innerHTML = ikon(p ? 'normal' : 'maks'); b.title = p ? 'Kembalikan ukuran' : 'Penuhi layar'; b.setAttribute('aria-label', b.title); }
const penuhkan = j => { if (M.sempit()) return; setPenuh(j, !j.dataset.penuh); muat(j); };
/* di HP dan tablet Android, tombol atau usapan kembali menutup yang paling depan dulu, tidak langsung meninggalkan situs */
let penjaga; const sentuh = matchMedia('(pointer:coarse)');
M.jaga = () => { if (!window.CloseWatcher || !sentuh.matches || !urutan.length && !ALAT.besarTampil?.()) { penjaga?.destroy(); penjaga = null; return; } if (penjaga) return; penjaga = new CloseWatcher(); penjaga.onclose = () => { penjaga = null; ALAT.tutupBesar() || tutupAtas(); M.jaga(); }; };
function gerakkan(j) {
  const kepala = $('header', j), sudut = $('.ubah', j); let a = null;
  const mulai = (ev, jenis) => { if (ev.button || M.sempit() || ev.target.closest('button') || j.dataset.penuh) return; a = { jenis, x: ev.clientX, y: ev.clientY, l: j.offsetLeft, t: j.offsetTop, w: j.offsetWidth, h: j.offsetHeight }; ev.currentTarget.setPointerCapture(ev.pointerId); };
  const gerak = ev => { if (!a) return; if (!ev.buttons) return usai(); const dx = ev.clientX - a.x, dy = ev.clientY - a.y; Object.assign(j.letak, { x: a.l, y: a.t }, a.jenis === 'geser' ? { x: a.l + dx, y: a.t + dy } : { w: a.w + dx, h: a.h + dy }); muat(j); };
  const usai = () => { a = null; };
  kepala.addEventListener('pointerdown', e => mulai(e, 'geser')); sudut.addEventListener('pointerdown', e => mulai(e, 'ubah'));
  for (const e of [kepala, sudut]) { e.addEventListener('pointermove', gerak); e.addEventListener('pointerup', usai); e.addEventListener('pointercancel', usai); }
  kepala.addEventListener('dblclick', e => { if (!e.target.closest('button')) penuhkan(j); });
}

/* ---------- mengetik di keyboard asli ---------- */
const nama = e => { const k = e.key || ''; if (k.length === 1) return k === ' ' ? 'Space' : k.toUpperCase(); if (k === 'CapsLock') return 'Caps'; if (k === 'Control') return 'Ctrl'; if (e.code === 'ShiftRight') return 'Shift2'; return k; };
/* tuts dicatat menurut letaknya, karena namanya bisa berubah selagi ditekan (titik koma jadi titik dua begitu Shift ikut ditekan) */
const turun = new Map(), bersih = () => { turun.clear(); jari.clear(); for (const id in tuts) lepas(id); };
addEventListener('keydown', e => {
  if (e.ctrlKey && e.key !== 'Control' || e.metaKey && e.key !== 'Meta' || e.altKey && e.key !== 'Alt') return; const id = nama(e), di = e.target.closest?.('button,a,input,select,textarea'), ketik = e.target.closest?.('input:not([type=range]),textarea');
  if (ketik) return; if (!e.repeat) { turun.set(e.code || id, id); tekan(id); if (id === 'Caps') setTimeout(lepas, 160, id); /* di Mac, tuts ini baru melapor naik saat Caps Lock dimatikan */ }
  if (e.key === 'Escape') { if (ALAT.tutupBesar?.() || tutupAtas()) e.preventDefault(); return; }
  if (ALAT.tombolBesar(e)) return;
  if (e.repeat && KE[id]) return;
  const atas = jendela.get(urutan.at(-1)); if (/^Arrow/.test(e.key) && atas?.panah && !(di && di.matches('input,[role=tab]'))) { if (atas.panah(e.key) !== false) e.preventDefault(); return; }
  /* tombol yang sedang difokus dipencet seperti biasa hanya untuk pengunjung Tab, atau di dalam jendela milik tuts itu sendiri */
  if (di && (id === 'Space' || id === 'Enter') && (lewatTab || KE[id] === urutan.at(-1) && atas.contains(di))) return;
  if (KE[id]) { e.preventDefault(); di?.blur(); if (M.pembuka) M.antre = KE[id]; else M.buka(KE[id], tuts[id]); }
});
addEventListener('keyup', e => {
  const k = e.code || nama(e); lepas(turun.get(k) ?? nama(e)); turun.delete(k);
  if (!e.shiftKey) { lepas('Shift'); lepas('Shift2'); } /* dua Shift ditekan bersamaan: Windows hanya melaporkan satu yang naik */
  if (e.key === 'Meta') bersih(); /* selama Cmd ditahan, Mac tidak melaporkan tuts lain yang naik */
});
addEventListener('blur', bersih);
document.addEventListener('click', e => { const b = e.target.closest('[data-buka]'); if (b) { M.bunyi(); M.buka(b.dataset.buka, b); } });

/* ---------- keyboard mengetik namanya sendiri ---------- */
const huruf = $$('h1 [data-h]', sapa); let mengetik = false;
M.ketik = async () => {
  if (mengetik || tenang.matches || mode !== 'kb') return; mengetik = true;
  for (const e of huruf) { if (urutan.length) break; const id = e.dataset.h; tekan(id, true); e.classList.add('lompat1'); await jeda(105); lepas(id); e.classList.remove('lompat1'); await jeda(45); }
  mengetik = false;
};
M.bukaHash = () => { let h = location.hash.slice(1); try { h = decodeURIComponent(h); } catch {} const ada = Object.hasOwn(ISI.jendela, h.split('-')[0]); if (ada) M.buka(h.replace('-', '/')); else tandai(); return ada; }; /* alamat yang tidak dikenal dirapikan lagi */
addEventListener('hashchange', () => { if (!M.pembuka) M.bukaHash(); }); addEventListener('resize', atur);
/* di iPhone ukuran layar kadang baru benar sesaat setelah HP selesai diputar */
let putaran = 0; new ResizeObserver(() => { cancelAnimationFrame(putaran); putaran = requestAnimationFrame(atur); }).observe(meja);
})();
