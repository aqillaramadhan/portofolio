/* Bar atas: deretan tuts menu dengan lampu, tombol suara, baterai dan jam milik pengunjung, plus balon pengingat */
MEJA.bar = (() => {
const { $, buat, jeda } = MEJA, nav = $('#bar nav'), T = {}; let siap = false;
for (const [id, J] of Object.entries(ISI.jendela)) {
  T[id] = buat('button', { class: 'cap ' + J.warna, type: 'button', 'data-sekali': true, title: J.judul, 'aria-expanded': 'false', onclick: () => { MEJA.bunyi(); if (MEJA.atas() === id) MEJA.kecilkan(id); else MEJA.buka(id, T[id]); } }, buat('span', {}, J.menu || J.judul), buat('i', { class: 'lampu' }));
  T[id].addEventListener('pointerenter', () => MEJA.siapkan?.(id)); nav.append(T[id]);
}
/* lampu menyala = jendelanya terbuka atau sedang dikecilkan. tuts tertekan = jendela yang paling depan */
const tandai = (id, st) => { const b = T[id]; b.classList.toggle('on', st === 'atas'); b.classList.toggle('nyala', !!st); b.setAttribute('aria-expanded', st === 'atas' || st === 'buka'); };
const sentuh = id => { const b = T[id]; b.classList.add('ketuk'); setTimeout(() => b.classList.remove('ketuk'), 130); };
$('#rumah').addEventListener('click', () => { MEJA.bunyi(); MEJA.meja(); });

/* suara tuts */
const tSuara = $('#suara'), suara = v => { MEJA.suara(v); const s = MEJA.suara(); tSuara.innerHTML = ikon(s ? 'suara' : 'bisu'); tSuara.setAttribute('aria-pressed', s); tSuara.title = s ? 'Matikan suara tuts' : 'Nyalakan suara tuts'; tSuara.setAttribute('aria-label', tSuara.title); };
tSuara.addEventListener('click', () => suara(!MEJA.suara())); suara();

/* jam mengikuti waktu di perangkat pengunjung, tiap angka satu tuts kecil */
const jam = $('#jam'), D = [0, 1, 2, 3].map(() => buat('b')), dua = n => String(n).padStart(2, '0'); jam.append(D[0], D[1], buat('i', { 'aria-hidden': 'true' }), D[2], D[3]); jam.setAttribute('role', 'img');
const pukul = (d = new Date()) => `${dua(d.getHours())}.${dua(d.getMinutes())}`;
let jadwal = 0;
function detik() {
  const d = new Date(), s = dua(d.getHours()) + dua(d.getMinutes()); D.forEach((e, i) => { if (e.textContent === s[i]) return; const awal = !e.textContent; e.textContent = s[i]; if (!awal) { e.classList.add('ketuk'); setTimeout(() => e.classList.remove('ketuk'), 160); } });
  try { jam.title = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d); } catch {} jam.setAttribute('aria-label', `Pukul ${pukul(d)}`);
  if (siap) ingatkan(); clearTimeout(jadwal); jadwal = setTimeout(detik, 60050 - d.getSeconds() * 1000 - d.getMilliseconds());
}
/* laptop yang baru dibuka lagi atau tab yang baru dilihat lagi langsung menampilkan jam yang benar */
detik(); document.addEventListener('visibilitychange', () => { if (!document.hidden) detik(); }); for (const n of ['focus', 'pageshow']) addEventListener(n, detik);

/* baterai: hanya tampil kalau browsernya mau memberi tahu (Chrome, Edge, dan sejenisnya) */
const kotak = $('#baterai'), sel = [0, 1, 2, 3, 4].map(() => buat('i')), persen = buat('b'), petir = buat('span', { class: 'petir', html: ikon('petir') }); kotak.append(buat('span', { class: 'sel' }, ...sel, petir), persen); let B = null;
function baterai() {
  const p = Math.round(B.level * 100), isi = B.charging, rendah = p < 30 && !isi; kotak.hidden = false; kotak.className = isi ? 'isi' : rendah ? 'rendah' : ''; persen.textContent = p + '%'; sel.forEach((e, i) => e.classList.toggle('ada', p > i * 20 + (i ? 4 : -1)));
  kotak.title = `Baterai kamu ${p}%${isi ? ', sedang diisi' : ''}`; kotak.setAttribute('aria-label', kotak.title);
}
const cari = (async () => { try { B = await navigator.getBattery?.(); if (!B) return; baterai(); for (const n of ['levelchange', 'chargingchange']) B.addEventListener(n, () => { baterai(); if (B.charging && /baterai|keduanya/.test(balon.dataset.soal)) tutup(); else if (siap) ingatkan(); }); } catch { B = null; } })();

/* balon pengingat: sekali untuk tiap alasan selama satu kunjungan. Munculnya di dalam bar, jadi nama, foto, dan jendela tidak tertutup */
const balon = $('#pesan'), bar = $('#bar'), sudah = new Set(); let tm = 0;
const ingat = k => { if (sudah.has(k)) return true; try { return !!sessionStorage.getItem('ingat-' + k); } catch { return false; } }, catat = k => { sudah.add(k); try { sessionStorage.setItem('ingat-' + k, '1'); } catch {} };
const tutup = () => { clearTimeout(tm); bar.classList.remove('ngantuk'); if (balon.hidden) return; delete balon.dataset.soal; balon.classList.remove('ada'); setTimeout(() => { if (!balon.classList.contains('ada')) balon.hidden = true; }, 200); };
/* di kiri jam dan baterai kalau muat. Di HP mulai dari tepi kiri bar, dan selebar bar kalau tempatnya kurang */
const letak = () => { const kiri = $('.layarmini').getBoundingClientRect().left - 15; balon.classList.remove('lebar', 'penuh'); balon.style.right = innerWidth - kiri + 'px'; const penuh = balon.offsetWidth > kiri - 8; balon.classList.toggle('penuh', penuh); balon.classList.toggle('lebar', penuh || innerWidth < 640 || innerWidth < 860 && kiri - balon.offsetWidth < $('#suara').getBoundingClientRect().right + 8); if (penuh) balon.style.right = '8px'; };
function pesan(k, teks) {
  clearTimeout(tm); balon.hidden = false; balon.dataset.soal = k;
  balon.replaceChildren(buat('span', { class: 'gb', html: ikon(k === 'baterai' ? 'colok' : 'bulan') }), buat('p', {}, ...teks.split('|').map(t => buat('span', {}, t.trim() + ' '))), buat('button', { class: 'tuts emas', type: 'button', onclick: () => { MEJA.bunyi(.8); tutup(); } }, 'Oke'));
  letak(); bar.classList.toggle('ngantuk', k === 'keduanya' && !balon.classList.contains('penuh')); void balon.offsetWidth; balon.classList.add('ada'); tm = setTimeout(tutup, 9000);
}
balon.addEventListener('pointerenter', () => clearTimeout(tm)); balon.addEventListener('pointerleave', () => { if (!balon.hidden) tm = setTimeout(tutup, 3000); });
addEventListener('resize', () => { if (!balon.hidden) letak(); });
/* baterai rendah dan sudah lewat tengah malam sekaligus = telur paskah. Ia tetap muncul walaupun salah satu pengingatnya sudah pernah tampil */
function ingatkan() {
  const d = new Date(), rendah = !!B && !B.charging && B.level < .3, malam = d.getHours() < 5, k = rendah && malam ? 'keduanya' : rendah ? 'baterai' : malam ? 'malam' : ''; if (!k || ingat(k) || document.hidden || $('#besar:not([hidden])')) return; /* di tab yang tidak sedang dilihat, pengingatnya menunggu */
  for (const a of k === 'keduanya' ? [k, 'baterai', 'malam'] : [k]) catat(a); pesan(k, ISI.pesan[k].replace('%j', pukul(d)).replace('%b', B ? Math.round(B.level * 100) : ''));
}
return { tuts: id => T[id].offsetParent ? T[id] : null, tandai, sentuh, mulai: async () => { await Promise.race([cari, jeda(600)]); siap = true; await jeda(1500); ingatkan(); }, ingatkan, diam: tutup };
})();
