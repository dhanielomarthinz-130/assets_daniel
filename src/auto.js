// Asset Daniel: mengganti ikon Google Material Symbols yang sudah ada menjadi ikon berwarna, otomatis.
// <script src="asset-daniel-imsula.js"></script> sesudah asset-daniel-imsula.css. Atribut opsional di tag script:
//   data-force="selector"  selalu berwarna walau latarnya gelap
//   data-class=".ms"      kelas ikon Material di sistem ini, kalau bukan .material-symbols-outlined
//   data-skip="selector"   jangan diubah
//   data-manual            jangan mengubah apa pun, hanya sediakan AssetDaniel.has(nama)
// Di latar gelap, ukuran < 12px, dan ikon status (check, close, panah, info, ...) ikon tetap gambar Asset Daniel
// tetapi satu warna mengikuti warna teks (mode "mono", data-ad-mode="mono").
// Teks ikon tidak dihapus, jadi kode yang membaca / mengganti nama ikon tetap jalan.
(function () {
  'use strict';
  const NAMES = new Set('/*NAMES*/'.split(' ')); // berwarna
  const ALL = new Set('/*ALL*/'.split(' '));     // semua gambar (dipakai juga untuk mode mono)
  const key = n => String(n || '').trim().replace(/_/g, '-');
  function rgb(s) {
    const m = String(s).match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const v = m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat);
    return { l: 0.2126 * Math.pow(v[0] / 255, 2.2) + 0.7152 * Math.pow(v[1] / 255, 2.2) + 0.0722 * Math.pow(v[2] / 255, 2.2), a: v.length > 3 ? v[3] : 1 };
  }
  // Terang latar di belakang ikon
  function back(el) {
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      const cs = getComputedStyle(e);
      const g = e !== el && cs.backgroundImage.includes('gradient') ? rgb(cs.backgroundImage) : null;
      if (g && g.a > 0.5) return g.l;
      const b = rgb(cs.backgroundColor);
      if (b && b.a > 0.5) return b.l;
    }
    return 1;
  }
  // Ikon terang di latar gelap: garis biru tidak terbaca di sana
  function onDark(el) {
    const c = rgb(getComputedStyle(el).color);
    return !!c && (c.l > 0.8 || (c.l > 0.2 && back(el) < 0.35));
  }
  // ---- Mode mono: gambar yang sama dipakai sebagai masker, diisi warna teks (currentColor) ----
  const MASK = !!(window.CSS && CSS.supports && (CSS.supports('mask-image', 'url("a.svg")') || CSS.supports('-webkit-mask-image', 'url("a.svg")')));
  const monoCache = {};
  // Garis/isi tua -> penuh, isi muda -> samar, putih -> berlubang (detail di atas lingkaran berwarna tetap terlihat)
  function tone(c) {
    c = c.toLowerCase();
    if (c === 'white' || c === '#fff' || c === '#ffffff') return '#000';
    if (c === 'black' || c[0] !== '#') return '#fff';
    const h = c.length === 4 ? c.slice(1).split('').map(x => x + x) : [c.slice(1, 3), c.slice(3, 5), c.slice(5, 7)];
    const v = h.map(x => Math.pow(parseInt(x, 16) / 255, 2.2));
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2] > 0.45 ? '#8c8c8c' : '#fff';
  }
  function mono(n) {
    if (monoCache[n]) return monoCache[n];
    const t = document.createElement('i');
    t.setAttribute('data-ad', n); t.style.display = 'none';
    document.documentElement.appendChild(t);
    const v = getComputedStyle(t).getPropertyValue('--ad').trim();
    t.remove();
    const m = v.match(/^url\(["']?data:image\/svg\+xml,([\s\S]*?)["']?\)$/);
    if (!m) return ''; // CSS belum termuat
    let s;
    try { s = decodeURIComponent(m[1]); } catch (e) { return ''; }
    const inner = s.replace(/^\s*<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')
      .replace(/(fill|stroke)=(['"])([^'"]+)\2/g, (a, k, q, c) => c === 'none' ? a : k + '=' + q + tone(c) + q);
    const out = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><mask id='m' maskUnits='userSpaceOnUse' x='0' y='0' width='32' height='32'><g fill='#fff'>" + inner + "</g></mask><rect width='32' height='32' mask='url(#m)'/></svg>";
    return (monoCache[n] = 'url("data:image/svg+xml,' + encodeURIComponent(out) + '")');
  }
  window.AssetDaniel = { has: n => NAMES.has(key(n)), hasAny: n => ALL.has(key(n)), key, onDark, mono: n => mono(key(n)) };
  const me = document.currentScript, opt = (me && me.dataset) || {};
  if ('manual' in opt) return;
  const SEL = opt.class || '.material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp', FORCE = opt.force || '', SKIP = opt.skip || '';

  const BG = { '-webkit-text-fill-color': 'transparent', 'background-image': 'var(--ad)', 'background-position': 'center', 'background-size': '1em 1em', 'background-repeat': 'no-repeat' };

  const MONO_KEYS = ['background-color', '-webkit-mask', 'mask'];
  // Hasil: '' (biarkan ikon Material), 'nama' (berwarna) atau 'nama|m' (mono)
  function want(el) {
    const n = key(el.textContent);
    if (!ALL.has(n) || (SKIP && el.closest(SKIP))) return '';
    // font-size 0 (mis. panah grup sidebar yang digambar lewat ::after): jangan disentuh, ikonnya bukan teks ini
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs < 6) return '';
    const color = NAMES.has(n);
    if (color && FORCE && el.matches(FORCE)) return n;
    if (color && fs >= 12 && !onDark(el)) return n;
    if (!MASK) return '';
    // Ikon yang punya latar sendiri (lencana bulat dsb.) tidak dibuat mono: latarnya akan tertutup
    if (el.dataset.adMode !== 'mono') { const b = rgb(getComputedStyle(el).backgroundColor); if (b && b.a > 0.05) return ''; }
    return n + '|m';
  }
  const state = el => (el.dataset.ad || '') + (el.dataset.adMode === 'mono' ? '|m' : '');
  function paint(els) {
    const todo = [];
    els.forEach(el => { const w = want(el); if (state(el) !== w) todo.push([el, w]); });
    todo.forEach(([el, w]) => {
      const isMono = w.endsWith('|m'), n = isMono ? w.slice(0, -2) : w;
      const url = isMono ? mono(n) : '';
      if (isMono && !url) return; // CSS belum termuat: coba lagi di putaran berikutnya
      if (n) { el.dataset.ad = n; el.dataset.asset = 'asset-daniel-imsula'; } else { delete el.dataset.ad; delete el.dataset.asset; }
      if (isMono) el.dataset.adMode = 'mono'; else delete el.dataset.adMode;
      el.classList.toggle('asset-daniel-imsula', !!n); // nama terlihat saat Inspect
      // Inline + important: tetap tampil walau CSS sistem memaksa "background: none !important"
      Object.keys(BG).concat(MONO_KEYS).forEach(k => el.style.removeProperty(k));
      if (!n) return;
      if (isMono) {
        const m = url + ' center / 1em 1em no-repeat';
        el.style.setProperty('-webkit-text-fill-color', 'transparent', 'important');
        el.style.setProperty('background-image', 'none', 'important');
        el.style.setProperty('background-color', 'currentColor', 'important');
        el.style.setProperty('-webkit-mask', m, 'important');
        el.style.setProperty('mask', m, 'important');
      } else {
        Object.entries(BG).forEach(([k, v]) => el.style.setProperty(k, v, 'important'));
      }
    });
  }
  const all = () => { const l = document.querySelectorAll(SEL); if (l.length < 3000) paint([...l]); };

  new MutationObserver(ms => {
    const set = new Set();
    for (const m of ms) {
      const t = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      if (t && t.matches(SEL)) set.add(t);
      for (const n of m.addedNodes) if (n.nodeType === 1) {
        if (n.matches(SEL)) set.add(n);
        n.querySelectorAll(SEL).forEach(x => set.add(x));
      }
    }
    const l = [...set].filter(e => e.isConnected);
    if (l.length) paint(l);
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });

  // Warna tombol berubah saat diklik / disorot: cek ulang sesudah transisinya
  document.addEventListener('DOMContentLoaded', all);
  window.addEventListener('load', () => { all(); setTimeout(all, 600); });
  document.addEventListener('click', () => { setTimeout(all, 60); setTimeout(all, 400); });
  const near = e => {
    const b = e.target.closest && e.target.closest('button, a, label, [role="button"], .group');
    if (!b) return;
    const f = () => { const l = b.querySelectorAll(SEL); if (l.length < 60) paint([...l]); };
    requestAnimationFrame(f); setTimeout(f, 220);
  };
  document.addEventListener('pointerover', near, { passive: true });
  document.addEventListener('pointerout', near, { passive: true });
})();
