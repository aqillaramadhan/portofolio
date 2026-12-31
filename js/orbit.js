/* Folder karya yang mengelilingi kepala di foto. Geraknya animasi bawaan browser, jadi ringan di laptop lama.
   Urutan depan dan belakang memakai translateZ: foto di tengah, folder lewat di belakang kepala lalu di depan dada. */
MEJA.orbit = (() => {
const { $, buat, tenang, batas } = MEJA, LANGKAH = 60, LAMA = 46000, SUMBER = { kb: ['img/aqill-duduk.webp', 'Muhammad Aqilla Ramadhan duduk di atas tuts Enter'], pad: ['img/aqill-berdiri.webp', 'Foto Muhammad Aqilla Ramadhan'] };
const foto = buat('img', { class: 'orang', draggable: 'false' }), alasan = new Set(['muat']); let gerak = [], ukuran = null, seret = null, geser = false, luncur = 0, fase = LAMA * .05;
const folder = ISI.folder.map(f => {
  const b = buat('b', {}, f.pendek || f.nama), e = buat('button', { class: 'folder f-' + f.warna, type: 'button', 'data-buka': 'desain/' + f.isi[0], 'aria-label': `Buka folder ${f.nama}`, draggable: 'false' },
    buat('span', { class: 'map' }, buat('img', { src: `img/folder-${f.warna}-belakang.webp`, alt: '' }), ...f.kertas.map((k, i) => buat('img', { class: `kertas k${f.kertas.length - i}`, src: `img/${k}.webp`, alt: '' })), buat('img', { src: `img/folder-${f.warna}-depan.webp`, alt: '' }), b));
  e.nama = b; return e;
});
const orbit = buat('div', { id: 'orbit' }, foto, ...folder); $('#lapisKeyboard').append(orbit);

/* sudut 0 = kanan, seperempat putaran = depan, setengah = kiri, tiga perempat = belakang */
const titik = (a, { rx, ry, F }) => { const c = Math.cos(a), s = Math.sin(a), d = (s + 1) / 2; return { x: rx * c - F / 2, y: ry * s - rx * c * .09 - F / 2, z: 60 * s, k: .68 + .32 * d, d }; };
const detik = () => (gerak[0]?.[0].currentTime ?? fase) % LAMA;
const terapkan = () => { for (const p of gerak) for (const a of p) if (alasan.size) a.pause(); else a.play(); };
function atur(u) {
  if (ukuran && ukuran.mode === u.mode && ukuran.kunci === (u.kunci = [u.F, u.rx, u.ry].map(v => v.toFixed(1)).join())) { letakkan(u); ukuran = u; return; }
  u.kunci ??= [u.F, u.rx, u.ry].map(v => v.toFixed(1)).join(); if (gerak.length) fase = detik(); for (const p of gerak) for (const a of p) a.cancel(); ukuran = u;
  const T = [...Array(LANGKAH + 1)].map((_, i) => titik(i / LANGKAH * Math.PI * 2, u)), jalur = T.map(t => ({ transform: `translate3d(${t.x.toFixed(1)}px,${t.y.toFixed(1)}px,${t.z.toFixed(1)}px) scale(${t.k.toFixed(3)})` })), nama = T.map(t => ({ opacity: batas((t.d - .3) * 2.4, 0, 1) }));
  orbit.style.setProperty('--f', u.F + 'px');
  gerak = folder.map((e, n) => [e.animate(jalur, { duration: LAMA, iterations: Infinity }), e.nama.animate(nama, { duration: LAMA, iterations: Infinity })].map(a => { a.currentTime = LAMA * 50 + (fase + LAMA * n / folder.length) % LAMA; return a; }));
  letakkan(u); terapkan();
}
function letakkan(u) {
  const [x, y, w, h] = u.foto, [src, alt] = SUMBER[u.mode]; if (foto.getAttribute('src') !== src) { foto.src = src; foto.alt = alt; }
  orbit.style.transform = `translate(${u.cx}px,${u.cy}px)`; Object.assign(foto.style, { left: x - u.cx + 'px', top: y - u.cy + 'px', width: w + 'px', height: h + 'px', clipPath: u.potong ? `inset(0 0 ${u.potong}px 0)` : '' });
}
const jeda = (k, v) => { if (v === alasan.has(k)) return; v ? alasan.add(k) : alasan.delete(k); terapkan(); };
const putar = d => { for (const p of gerak) for (const a of p) a.currentTime = LAMA * 50 + ((a.currentTime + d) % LAMA + LAMA) % LAMA; };
/* menyeret satu folder memutar semuanya, dan putarannya masih meluncur sebentar setelah dilepas.
   Geraknya dibaca dari seluruh halaman, jadi seretan yang dilepas di luar foldernya tetap selesai */
folder.forEach((e, n) => {
  e.addEventListener('pointerenter', ev => { if (ev.pointerType === 'mouse') jeda('kursor', true); MEJA.siapkan?.('desain'); }); e.addEventListener('pointerleave', () => jeda('kursor', false)); e.addEventListener('focus', () => { if (e.matches(':focus-visible')) jeda('fokus', true); }); e.addEventListener('blur', () => jeda('fokus', false)); e.addEventListener('dragstart', ev => ev.preventDefault());
  e.addEventListener('pointerdown', ev => { if (ev.button || seret && !ev.isPrimary) return; const a = (gerak[n][0].currentTime % LAMA) / LAMA * Math.PI * 2; seret = { e, id: ev.pointerId, x: ev.clientX, x0: ev.clientX, t: ev.timeStamp, v: 0, arah: Math.sin(a) >= -.15 ? -1 : 1 }; geser = false; cancelAnimationFrame(luncur); jeda('seret', true); });
  e.addEventListener('click', ev => { if (geser) { ev.stopPropagation(); ev.preventDefault(); geser = false; } }, true);
});
const usai = ev => {
  if (!seret || ev.pointerId !== seret.id) return; let v = ev.timeStamp - seret.t < 90 ? batas(seret.v, -40, 40) : 0, lalu = performance.now(); seret = null; orbit.classList.remove('seret');
  const l = t => { const dt = Math.min(40, t - lalu); lalu = t; putar(v * dt); v *= .94 ** (dt / 16); if (Math.abs(v) > 1.2) luncur = requestAnimationFrame(l); else jeda('seret', false); };
  if (geser && !tenang.matches && Math.abs(v) > 1.2) luncur = requestAnimationFrame(l); else jeda('seret', false); if (geser) setTimeout(() => { geser = false; }, 80); /* klik yang menyusul setelah seretan diabaikan */
};
addEventListener('pointermove', ev => {
  if (!seret || ev.pointerId !== seret.id) return; if (!ev.buttons) return usai(ev); if (!geser && Math.abs(ev.clientX - seret.x0) < 6) return; if (!geser) { geser = true; seret.e.setPointerCapture(ev.pointerId); orbit.classList.add('seret'); }
  const d = (ev.clientX - seret.x) * seret.arah * LAMA / (Math.PI * 2 * ukuran.rx); putar(d); const dt = Math.max(1, ev.timeStamp - seret.t); seret.v = seret.v * .6 + d / dt * .4; seret.x = ev.clientX; seret.t = ev.timeStamp;
});
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, usai);
if (tenang.matches) alasan.add('tenang'); tenang.addEventListener?.('change', () => jeda('tenang', tenang.matches));
/* perbandingan lebar dan tinggi foto berdiri, dari ukuran berkasnya */
return { e: orbit, foto, folder, atur, jeda, putar, alasan, berdiri: .7609 };
})();
