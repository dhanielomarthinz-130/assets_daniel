// Asset Daniel: mengganti ikon Google Material Symbols yang sudah ada menjadi ikon berwarna, otomatis.
// <script src="asset-daniel-imsula.js"></script> sesudah asset-daniel-imsula.css. Atribut opsional di tag script:
//   data-force="selector"  selalu berwarna walau latarnya gelap
//   data-class=".ms"      kelas ikon Material di sistem ini, kalau bukan .material-symbols-outlined
//   data-skip="selector"   jangan diubah
//   data-manual            jangan mengubah apa pun, hanya sediakan AssetDaniel.has(nama)
// Teks ikon tidak dihapus, jadi kode yang membaca / mengganti nama ikon tetap jalan.
(function () {
  'use strict';
  const NAMES = new Set('account-circle account-tree add-a-photo add-box add-circle add-comment add-link add-location-alt add-photo-alternate add-shopping-cart add-task admin-panel-settings alarm analytics apps article assignment assignment-add assignment-ind assignment-late assignment-turned-in auto-awesome auto-fix-high autorenew av-timer backup badge bar-chart barcode barcode-reader barcode-scanner bolt bug-report build cached calculate calendar-month calendar-today call call-end cameraswitch campaign card-giftcard category chat checklist cleaning-services cloud-done cloud-off cloud-sync cloud-upload compare-arrows confirmation-number construction content-copy content-paste csv dark-mode dashboard database dataset dataset-linked date-range delete delete-forever delete-sweep deployed-code description desktop-windows dialpad difference donut-large donut-small download edit edit-document edit-location-alt edit-note edit-square emoji-events emoji-objects engineering event event-available event-busy event-note export-notes face fact-check familiar-face-and-zone featured-seasonal-and-gifts file-download file-export file-upload filter-alt filter-alt-off filter-list flag flash-on fmd-good folder folder-open forklift forum gpp-bad grid-view group group-add group-off groups hard-drive history history-edu home hourglass-bottom hourglass-empty hourglass-top how-to-reg image inbox input insights inventory inventory-2 ios-share key keyboard keyboard-hide label lan language layers layers-clear leaderboard library-music lightbulb link link-off list-alt local-offer local-shipping location-off location-on location-searching lock lock-clock lock-open lock-person lock-reset login logout manage-accounts manage-history manage-search mark-chat-read mic mic-off military-tech monitoring mood mop move-location move-to-inbox music-note my-location new-label no-photography notes notification-important notifications notifications-active open-in-new outbox output package-2 pallet partly-cloudy-day pending-actions person person-add person-check person-off person-pin-circle person-remove person-search phone-in-talk photo photo-camera photo-camera-front photo-library picture-as-pdf pie-chart pin-drop play-circle playlist-add-check point-of-sale precision-manufacturing print production-quantity-limits public published-with-changes qr-code-2 qr-code-scanner query-stats receipt receipt-long redeem refresh remove-circle replay report restart-alt route rule save schedule schedule-send search-off sell send sentiment-satisfied settings share shelves shield shield-lock shield-person shopping-bag shopping-basket shopping-cart shopping-cart-checkout shuffle smart-toy smartphone space-dashboard speed stacks sticky-note-2 storage store storefront summarize support-agent swap-horiz swap-horizontal-circle swap-vert sync sync-alt sync-problem table-chart table-edit table-rows table-view tag task terminal timeline timer timer-off today touch-app trending-up tune tv two-wheeler upload upload-file verified-user view-in-ar view-list visibility visibility-off volume-up vpn-key warehouse wb-sunny wifi wifi-off wrong-location zoom-in'.split(' '));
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
  window.AssetDaniel = { has: n => NAMES.has(key(n)), key, onDark };
  const me = document.currentScript, opt = (me && me.dataset) || {};
  if ('manual' in opt) return;
  const SEL = opt.class || '.material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp', FORCE = opt.force || '', SKIP = opt.skip || '';

  const BG = { '-webkit-text-fill-color': 'transparent', 'background-image': 'var(--ad)', 'background-position': 'center', 'background-size': '1em 1em', 'background-repeat': 'no-repeat' };

  function want(el) {
    const n = key(el.textContent);
    if (!NAMES.has(n) || (SKIP && el.closest(SKIP))) return '';
    if (FORCE && el.matches(FORCE)) return n;
    if (parseFloat(getComputedStyle(el).fontSize) < 12 || onDark(el)) return '';
    return n;
  }
  function paint(els) {
    const todo = [];
    els.forEach(el => { const n = want(el); if ((el.dataset.ad || '') !== n) todo.push([el, n]); });
    todo.forEach(([el, n]) => {
      if (n) { el.dataset.ad = n; el.dataset.asset = 'asset-daniel-imsula'; } else { delete el.dataset.ad; delete el.dataset.asset; }
      el.classList.toggle('asset-daniel-imsula', !!n); // nama terlihat saat Inspect
      // Inline + important: tetap tampil walau CSS sistem memaksa "background: none !important"
      Object.entries(BG).forEach(([k, v]) => n ? el.style.setProperty(k, v, 'important') : el.style.removeProperty(k));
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
