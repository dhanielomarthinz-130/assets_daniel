// Gambar semua ikon (SVG 32x32). Tambah ikon di objek COLOR, lalu jalankan: node src/build.js
const B = '#0064d9', L = '#d1efff', M = '#a6d8ff', Y = '#ffd27a', A = '#f59e0b', G = '#21a366', GL = '#d3f3e0', R = '#d20a0a', RL = '#ffd5da', O = '#e76500', OL = '#fff4e5', S = '#6a7a8b', SL = '#eef1f4', W = '#fff';
const p = (d, f = 'none', s = B, w = 2) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const f = (d, c) => `<path d="${d}" fill="${c}"/>`;
const c = (x, y, r, fl = L, s = B, w = 2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fl}" stroke="${s}" stroke-width="${w}"/>`;
const r = (x, y, w, h, q, fl = L, s = B, sw = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${fl}" stroke="${s}" stroke-width="${sw}"/>`;
const dot = (x, y, k, d) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${k}"/>` + p(d, 'none', W, 2.2);
const plus = (x, y, k = G) => dot(x, y, k, `M${x - 3} ${y}h6M${x} ${y - 3}v6`);
const okDot = (x, y) => dot(x, y, G, `m${x - 3} ${y}.2 2.1 2.1 3.800-4.200`);
const cloud = (fl = L) => p('M9 24a6 6 0 0 1-.8-11.950 8 8 0 0 1 15.400-1.300A6.700 6.700 0 0 1 23 24z', fl);
const doc = p('M7 3h12.500L27 10.500V27a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z', W) + p('M19.500 3v5.500a2 2 0 0 0 2 2H27z', M);
const user = (x = 16, fl = L) => p(`M${x - 10} 28c0-6 4-9.500 10-9.500S${x + 10} 22 ${x + 10} 28z`, fl) + c(x, 10.5, 5.5, Y);
const shield = p('M16 3 5.500 6.800V15c0 6.800 4.400 11.600 10.500 14 6.100-2.400 10.500-7.200 10.500-14V6.800z', L);
const pencil = (x, y) => `<g transform="translate(${x} ${y}) scale(.56)">` + p('m5 27 1.600-6.800L21 5.800a2 2 0 0 1 2.800 0l2.400 2.400a2 2 0 0 1 0 2.800L11.800 25.400z', Y, B, 3) + '</g>';
const gear = p('M13.600 3h4.800l.8 3.700 2.600 1.100 3.200-2 3.400 3.400-2 3.200 1.100 2.600 3.500.8v4.400l-3.500.8-1.100 2.600 2 3.200-3.400 3.400-3.200-2-2.600 1.100-.8 3.700h-4.800l-.8-3.700-2.600-1.100-3.200 2L3.600 26.800l2-3.200L4.500 21 1.500 20v-4.400l3-.8 1.100-2.600-2-3.200L7 5.800l3.200 2 2.600-1.100z', L);
const cal = r(4, 6, 24, 22, 3, W) + f('M5 9a2 2 0 0 1 2-2h18a2 2 0 0 1 2 2v4H5z', '#f87171') + p('M4 13h24M10.500 3v5.500M21.500 3v5.500');
const clip = r(5, 5, 22, 24, 3, W) + r(11, 2.5, 10, 5.5, 2, Y);
const pin = p('M16 29.500S6 20 6 12.500a10 10 0 0 1 20 0C26 20 16 29.500 16 29.500z', RL, R) + c(16, 12.5, 3.5, W, R);
const corners = p('M4 10V6a2 2 0 0 1 2-2h4M22 4h4a2 2 0 0 1 2 2v4M28 22v4a2 2 0 0 1-2 2h-4M10 28H6a2 2 0 0 1-2-2v-4', 'none', B, 2.6);
const bars = p('M9 10v12M13 10v12M18.500 10v12M23 10v12', 'none', '#223548', 2.2);
const eye = p('M2.500 16S7.500 7 16 7s13.500 9 13.500 9-5 9-13.500 9S2.500 16 2.500 16z', L) + c(16, 16, 4.5, B, B) + `<circle cx="17.500" cy="14.500" r="1.400" fill="${W}"/>`;
const turn = (k) => p('M26.500 16a10.500 10.500 0 1 1-3-7.400L27 12', 'none', k, 3) + p('M27 5.500V12h-6.500', 'none', k, 3);
const back = (k) => `<g transform="matrix(-1 0 0 1 32 0)">${turn(k)}</g>`;
const cyc = p('M5 14.500A11.200 11.200 0 0 1 25.500 10l2 2.500', 'none', B, 3) + p('M28 5.500v7h-7', 'none', B, 3) + p('M27 17.500A11.200 11.200 0 0 1 6.500 22l-2-2.500', 'none', G, 3) + p('M4 26.500v-7h7', 'none', G, 3);
const swap = p('M5 11h21m-5.500-6 6 6-6 6', 'none', B, 3) + p('M27 22H6m5.500-6-6 6 6 6', 'none', O, 3);
const disk = p('M4 6a2 2 0 0 1 2-2h16.500L28 9.500V26a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z', M) + r(9, 17.5, 14, 10.5, 1.5, W) + p('M10 4v6.500h10V4', Y) + p('M12.500 22h7');
const trash = p('M7.500 10h17l-1.300 17a2 2 0 0 1-2 1.900H10.800a2 2 0 0 1-2-1.900z', RL, R) + p('M5 9h22M12 8.500V5a1.500 1.500 0 0 1 1.500-1.500h5A1.500 1.500 0 0 1 20 5v3.500M13.300 15l.4 8.500m5-8.500-.4 8.500', 'none', R, 2.6);
const box = p('M5 12h22v15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z', Y, O) + r(3, 5, 26, 7.5, 2, OL, O) + p('M12.500 18h7', 'none', O, 2.6);
const people = p('M1.500 26c0-5 2.500-7.500 6.500-7.500M30.500 26c0-5-2.500-7.500-6.500-7.500', 'none') + c(7.5, 12.5, 3.5, GL, G) + c(24.5, 12.5, 3.5, OL, O) + p('M7.500 27.500c0-5.500 3.500-8.500 8.500-8.500s8.500 3 8.500 8.500z', L) + c(16, 11.5, 4.8, Y);
const table = r(3.5, 5, 25, 22, 2.5, W) + f('M4.500 7.500A1.500 1.500 0 0 1 6 6h20a1.500 1.500 0 0 1 1.500 1.500V12h-23z', M) + p('M3.500 12.500h25M3.500 19.500h25M12 12.500V27');
const db = p('M5 8v16c0 2.800 5 4.500 11 4.500s11-1.700 11-4.500V8', L) + p('M5 16c0 2.800 5 4.500 11 4.500S27 18.800 27 16') + '<ellipse cx="16" cy="8" rx="11" ry="4.500" fill="' + M + '" stroke="' + B + '" stroke-width="2"/>';
const drive = r(3.5, 5, 25, 9.5, 2.5, L) + r(3.5, 17.5, 25, 9.5, 2.5, L) + `<circle cx="9" cy="9.750" r="1.700" fill="${G}"/><circle cx="9" cy="22.250" r="1.700" fill="${A}"/>` + p('M15 9.800h8M15 22.300h8');
const shelf = r(6.5, 5, 7, 7, 1, Y, O) + r(17, 7, 6, 5, 1, GL, G) + r(8, 18.5, 6, 6, 1, GL, G) + r(17, 17.5, 7, 7, 1, Y, O) + p('M4 3v26M28 3v26M4 12.500h24M4 25h24', 'none', B, 2.4);
const bell = p('M16 4a8 8 0 0 0-8 8c0 7-3 9-3 11h22c0-2-3-4-3-11a8 8 0 0 0-8-8z', Y, O) + p('M12.800 26.500a3.300 3.300 0 0 0 6.400 0', 'none', O, 2.6);
const grid = r(4, 4, 10.5, 10.5, 2.5, M) + r(17.5, 4, 10.5, 10.5, 2.5, Y, O) + r(4, 17.5, 10.5, 10.5, 2.5, GL, G) + r(17.5, 17.5, 10.5, 10.5, 2.5, L);
const lens = c(14, 14, 9, L, B, 2.6) + p('m21 21 7 7', 'none', O, 3.6);
const funnel = p('M4 5h24l-9 11.500V25l-6 3.500v-12z', L);
const clock = c(16, 16, 12.5, W) + p('M16 8.500V16l5 3', 'none', O, 2.6);
const checks = (n) => p('m' + n, 'none', G, 2.6);
const list = checks('8.500 13.500 1.800 1.800 3-3.500M8.500 21.500l1.800 1.800 3-3.500') + p('M17 14h6M17 22h6');
const COLOR = {
    edit: p('m5 27 1.600-6.800L21 5.800a2 2 0 0 1 2.800 0l2.400 2.400a2 2 0 0 1 0 2.800L11.800 25.400z', Y) + p('m18.500 8.300 5.200 5.200'),
    delete: trash, save: disk, sync: cyc, refresh: cyc, cached: cyc, restart_alt: turn(B), replay: back(O), sync_alt: swap, compare_arrows: swap,
    delete_sweep: p('M27 3.500 18.500 15', 'none', O, 3) + p('M12 13.500 22 20c-1 4.500-4 8-8.500 9L3 22.500c4-.5 7-4 9-9z', Y, O) + p('M8.500 25.500c1.500-1 3-2.500 4-4', 'none', O),
    space_dashboard: grid, dashboard: grid, grid_view: grid,
    cloud_sync: cloud() + dot(23, 23, G, 'M20.300 22.300a3 3 0 0 1 5.200-.8M25.700 23.800a3 3 0 0 1-5.200.8'),
    cloud_upload: cloud() + p('M16 28V16.500m-4.500 4.500 4.500-4.700 4.500 4.700', 'none', G, 3), cloud_done: cloud() + okDot(23, 23),
    download: p('M4 20v6a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2v-6') + p('M16 4v15.500m-6-6 6 6 6-6', 'none', G, 3.2),
    dataset_linked: table + '<g transform="translate(13 13) scale(.6)">' + c(14, 14, 9, W, O, 4) + p('m21 21 7 7', 'none', O, 5) + '</g>',
    bolt: p('M18.500 2.500 6 18h8.500L13 29.500 26 13.500h-8.500z', Y, O), flash_on: p('M18.500 2.500 6 18h8.500L13 29.500 26 13.500h-8.500z', Y, O),
    analytics: r(3.5, 3.5, 25, 25, 3, W) + f('M8.500 17h3.500v7H8.500z', A) + f('M14.300 12h3.500v12h-3.500z', '#0070f2') + f('M20 8h3.500v16H20z', G),
    edit_note: doc + p('M10 15h7M10 20h4') + pencil(14, 14), history_edu: doc + p('M10 15h11M10 19.500h7') + pencil(14, 14),
    inventory_2: box, inventory: box + okDot(24, 23),
    add_box: r(3.5, 3.5, 25, 25, 5, GL, G) + p('M16 10v12M10 16h12', 'none', G, 3), add_circle: c(16, 16, 12.5, GL, G) + p('M16 10v12M10 16h12', 'none', G, 3),
    groups: people, group: people, group_add: people + plus(25, 24),
    table_chart: table, dataset: table, fact_check: clip + list, checklist: clip + list, playlist_add_check: clip + list,
    assignment_turned_in: clip + checks('10.500 17.500 4 4 7.500-8.500'), content_paste: clip + p('M10 14h12M10 19h12M10 24h7'),
    settings: `<g transform="translate(1.300 1.200) scale(.92)">${gear}${c(16, 18, 4.5, Y)}</g>`,
    tune: p('M4 8h24M4 16h24M4 24h24', 'none', B, 2.6) + c(20, 8, 3.4, Y, O) + c(10, 16, 3.4, GL, G) + c(22, 24, 3.4, M),
    manage_accounts: user(13) + dot(24, 23, S, 'M24 20.500v5M21.500 23h5'),
    admin_panel_settings: shield + c(16, 12.5, 3.2, Y) + p('M10.500 22c.5-3 2.500-4.500 5.500-4.500s5 1.500 5.500 4.500'), shield_person: shield + c(16, 12.5, 3.2, Y) + p('M10.500 22c.5-3 2.500-4.500 5.500-4.500s5 1.500 5.500 4.500'),
    verified_user: shield + p('m11 15.800 3.600 3.600 6.600-7', 'none', B, 3),
    manage_search: p('M3.500 7h10M3.500 14h6M3.500 21h8', 'none', S, 2.6) + '<g transform="translate(5.500 3) scale(.85)">' + lens + '</g>',
    bug_report: p('M10.500 9.500 7 6M21.500 9.500 25 6M9 17H3.500M28.500 17H23M9.500 22 5 26M22.500 22l4.500 4', 'none', R, 2.4) + p('M9 15a7 7 0 0 1 14 0v5a7 7 0 0 1-14 0z', RL, R) + p('M9 14.500h14M16 14.500V27', 'none', R) ,
    visibility: eye, visibility_off: p('M2.500 16S7.500 7 16 7s13.500 9 13.500 9-5 9-13.500 9S2.500 16 2.500 16z', SL, S) + c(16, 16, 4.5, W, S) + p('m5 27 22-22', 'none', R, 2.8),
    barcode_scanner: corners + bars, barcode_reader: corners + bars, barcode: p('M4 7v18M9 7v18M13 7v18M18.500 7v18M23 7v18M28 7v18', 'none', '#223548', 2.4),
    qr_code_scanner: corners + r(9.5, 9.5, 5, 5, 1, M) + r(17.5, 9.5, 5, 5, 1, M) + r(9.5, 17.5, 5, 5, 1, M) + p('M18 18h.1M22 18v4h-4', 'none', G, 2.4),
    qr_code_2: r(4, 4, 9, 9, 1.5, M) + r(19, 4, 9, 9, 1.5, M) + r(4, 19, 9, 9, 1.5, M) + p('M19 19h4v4M28 19v.1M28 24v4h-9v-.5', 'none', G, 2.6),
    upload_file: doc + p('M16 25v-9m-4 3.800 4-4 4 4', 'none', G, 2.8), csv: doc + p('M10 16h12M10 20.500h12M10 25h7', 'none', G, 2.4), receipt_long: p('M6 3h20v26l-3.300-2.500L19.300 29 16 26.500 12.700 29l-3.400-2.500L6 29z', W) + p('M11 10h10M11 15h10') + p('M11 20h5', 'none', G, 2.6),
    content_copy: r(4, 4, 17, 19, 2.5, M) + r(11, 9, 17, 19, 2.5, W) + p('M15.500 16h8M15.500 21h8'),
    print: p('M9 11V3.500h14V11', W) + r(3, 11, 26, 12, 2.5, M) + p('M9 19h14v9.500H9z', W) + p('M12.500 23.500h7') + `<circle cx="24.500" cy="15" r="1.500" fill="${G}"/>`,
    person: user(), account_circle: c(16, 16, 13, L) + c(16, 12.5, 4.5, Y) + p('M8 25.500c1-4.500 4-6.500 8-6.500s7 2 8 6.500', W), badge: r(4, 7, 24, 21, 3, W) + r(12.5, 3, 7, 6.5, 1.5, Y, O) + c(11.5, 16.5, 2.8, M) + p('M7.500 24c.4-2.400 1.800-3.500 4-3.500s3.600 1.100 4 3.500M20 16h4M20 21h4'),
    person_add: user(13) + plus(24.5, 23), person_check: user(13) + okDot(24.5, 23), person_remove: user(13) + dot(24.5, 23, R, 'M21.500 23h6'),
    database: db, storage: drive, hard_drive: drive,
    event_note: cal + p('M10 18.500h12M10 23h7'), calendar_today: cal + f('M9.500 17h4v3.500h-4z', A) + f('M16 17h4v3.500h-4z', M) + f('M9.500 22h4v3h-4z', M),
    calculate: r(5, 3, 22, 26, 3, L) + r(9, 7, 14, 5.5, 1.2, W) + [[10.5, 17.5, B], [16, 17.5, B], [21.5, 17.5, O], [10.5, 23.5, B], [16, 23.5, B], [21.5, 23.5, G]].map(([x, y, k]) => `<circle cx="${x}" cy="${y}" r="1.900" fill="${k}"/>`).join(''),
    photo_camera: p('M3 11a2.500 2.500 0 0 1 2.500-2.500H10l2-4h8l2 4h4.500A2.500 2.500 0 0 1 29 11v14a2.500 2.500 0 0 1-2.500 2.500h-21A2.500 2.500 0 0 1 3 25z', M) + c(16, 17.5, 5.5, W) + `<circle cx="16" cy="17.500" r="2.300" fill="${O}"/>`,
    shelves: shelf, location_on: pin, add_location_alt: pin + plus(25, 24),
    tag: p('M4 5.500A1.500 1.500 0 0 1 5.500 4H16l12 12a2 2 0 0 1 0 2.800L18.800 28a2 2 0 0 1-2.800 0L4 16z', Y, O) + c(10.5, 10.5, 2.2, W, O),
    warehouse: p('M3.500 12 16 4l12.500 8v16h-25z', L) + p('M9 28V16.500h14V28', W) + r(11.5, 21.5, 4.5, 6.5, .5, Y, O, 1.8) + r(16, 21.5, 4.5, 6.5, .5, Y, O, 1.8),
    filter_alt: funnel, filter_alt_off: funnel + dot(24, 23, R, 'm21.800 20.800 4.400 4.400m0-4.400-4.400 4.400'),
    layers: p('m16 17 12 6-12 6-12-6z', GL, G) + p('m16 10.500 12 6-12 6-12-6z', Y, O) + p('m16 3.500 12 6-12 6-12-6z', M),
    schedule: clock, notifications: bell, notifications_active: bell + p('M3 11c.2-3 1.300-5.300 3.300-7M29 11c-.2-3-1.300-5.300-3.300-7', 'none', R, 2.4),
    home: p('M5 14v13a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V14', L) + p('M2.500 15.500 16 3.500l13.500 12', 'none', O, 3) + p('M12.500 29v-9h7v9', Y),
    open_in_new: p('M14 6H7a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3v-7', L) + p('M19 4h9v9M28 4 15 17', 'none', O, 3),
    difference: doc + p('M16 14v6M13 17h6', 'none', G, 2.4) + p('M13 24.500h6', 'none', R, 2.4),
    remove_circle: c(16, 16, 12.5, RL, R) + p('M10 16h12', 'none', R, 3), search_off: lens + p('m11 11 6 6m0-6-6 6', 'none', R, 2.6),
    report: p('M16 4 2.500 27.500h27z', Y, O, 2.4) + p('M16 12.500v7M16 23.500v.1', 'none', O, 3),
    logout: p('M18 4H7a2.500 2.500 0 0 0-2.500 2.500v19A2.500 2.500 0 0 0 7 28h11', OL, O) + p('M12.500 16H28m-5.500-5.500L28 16l-5.500 5.500', 'none', R, 3),
    lock: p('M10 14v-4a6 6 0 0 1 12 0v4', 'none', S, 2.8) + r(5.5, 14, 21, 14.5, 3, Y, O) + p('M16 20v3', 'none', O, 3), lock_open: p('M10 14v-4a6 6 0 0 1 11.500-2.500', 'none', S, 2.8) + r(5.5, 14, 21, 14.5, 3, GL, G) + p('M16 20v3', 'none', G, 3)
};

const clk=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="6.500" fill="'+W+'" stroke="'+O+'" stroke-width="2"/>'+p('M'+x+' '+(y-3)+'v3.200l2.200 1.300','none',O,2);
const bang=(x,y)=>dot(x,y,R,'M'+x+' '+(y-3)+'v3.500M'+x+' '+(y+3)+'v.1');
const xDot=(x,y)=>dot(x,y,R,'m'+(x-2.2)+' '+(y-2.2)+' 4.400 4.400m0-4.400-4.400 4.400');
const frame=(x,y,w,h)=>r(x,y,w,h,2.5,L)+c(x+w*.3,y+h*.33,2.2,Y,O,1.8)+p('M'+(x+1.5)+' '+(y+h-2)+'l'+(w*.33)+'-'+(h*.4)+' '+(w*.2)+' '+(h*.2)+' '+(w*.15)+'-'+(h*.15)+' '+(w*.22)+' '+(h*.35)+'z',GL,G);
const tray=p('M4 18.500h6.500l2 3.500h7l2-3.500H28V26a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z',M);
const gift=r(5,14,22,14.5,2,RL,R)+p('M16 8.500c-2-5.500-8-6-8-2.500 0 2.500 4 2.500 8 2.500zM16 8.500c2-5.500 8-6 8-2.500 0 2.500-4 2.500-8 2.500z',Y,O)+r(3,8.5,26,6,1.5,Y,O)+p('M16 9v19','none',O,2.6);
const cart=p('M2.500 5h4l3.500 15h14.500','none')+p('M7.500 9h21L26 18H9.500z',Y,O)+c(12,25.5,2.5,M)+c(22.5,25.5,2.5,M);
const folder=p('M3.500 8a2 2 0 0 1 2-2h7l3 3.500h11a2 2 0 0 1 2 2V24a2 2 0 0 1-2 2h-21a2 2 0 0 1-2-2z',Y,O)+p('M3.500 13.500h25','none',O);
const lines=doc+p('M10 15h12M10 19.500h12M10 24h7');
const cube=p('m16 3 11.500 6.300v13.400L16 29 4.500 22.700V9.300z',Y,O)+p('m4.500 9.300 11.500 6.400 11.500-6.400M16 15.700V29','none',O)+p('m10 6.300 11.700 6.400','none',O);
const truck=r(2.5,8,17,15,2,M)+p('M19.500 12.500h5.500l4.500 5V23h-10z',Y,O)+c(9,24,3,W)+c(23.5,24,3,W);
const pallet=r(8,4,9,8.5,1,Y,O)+r(17,4,9,8.500,1,GL,G)+r(4.5,12.5,11.5,9,1,M)+r(16,12.5,11.5,9,1,Y,O)+p('M3 24h26M6 24v4.500M16 24v4.500M26 24v4.500','none',B,2.6);
const bub=p('M4 5.500h24a1.500 1.500 0 0 1 1.500 1.500v14a1.500 1.500 0 0 1-1.500 1.500H14L8 28v-5.500H4A1.500 1.500 0 0 1 2.500 21V7A1.500 1.500 0 0 1 4 5.500z',L);
const donut=c(16,16,12.5,M)+p('M16 3.500A12.500 12.500 0 0 1 28.500 16H21.500A5.500 5.500 0 0 0 16 10.500z',Y,O)+c(16,16,5.5,W);
const wrench=p('M20.500 4a7.500 7.500 0 0 0-7 10.300L4.200 23.600a3 3 0 0 0 4.200 4.200l9.300-9.300A7.500 7.500 0 0 0 27.500 9l-4.300 4.200-4-.4-.4-4L23 4.500A7.500 7.500 0 0 0 20.500 4z',M);
const bulb=p('M10.500 20.500C8 18.500 6.500 15.800 6.500 12.700a9.500 9.500 0 0 1 19 0c0 3.100-1.500 5.800-4 7.800V23h-11z',Y,O)+p('M11.500 26.500h9M13.500 29.500h5');
const hour=p('M8 3.500h16v4.500c0 4-5 5.500-5 8s5 4 5 8v4.500H8V24c0-4 5-5.500 5-8S8 12 8 8z',L)+p('M11.500 25.500c0-2.500 2.500-3.500 4.500-3.500s4.500 1 4.500 3.500z',Y,O)+p('M6 3.500h20M6 28.500h20','none',B,2.8);
const globe=c(16,16,12.5,L)+p('M3.500 16h25M16 3.500c-7.500 7-7.500 18 0 25M16 3.500c7.500 7 7.500 18 0 25');
const store=p('M6 14v12.500a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V14',W)+r(12.5,19,7,9.5,1,Y,O)+p('M6 4h20l3 8c0 2-1.500 3.500-3.300 3.500S22.500 14 22.500 12c0 2-1.500 3.500-3.200 3.500S16 14 16 12c0 2-1.500 3.500-3.300 3.500S9.500 14 9.500 12c0 2-1.500 3.500-3.200 3.500S3 14 3 12z',RL,R);
const key=c(10.5,21.5,6.5,Y,O,2.4)+p('m15.500 17 12-12m-4.500 4.500 4 4M19.500 13l3 3','none',O,2.8)+c(10,22,1.6,W,O,1.6);
const robot=p('M16 3.500V8','none')+c(16,3.8,1.6,O,O)+r(5,8.5,22,17.5,4,L)+c(11.5,15.5,2.2,B)+c(20.5,15.5,2.2,B)+p('M11.500 21.500h9','none',G,2.4)+p('M2.500 14.500v5M29.500 14.500v5','none',B,2.6);
const arrows=p('M11 27V6m-6 5.500L11 5l6 6.500','none',B,3)+p('M22 5v21m6-5.500L22 27l-6-6.500','none',O,3);
const net=r(11.5,3.5,9,7.5,1.5,Y,O)+r(3,21,9,7.5,1.5,M)+r(20,21,9,7.5,1.5,GL,G)+p('M16 11v5M7.500 21v-5h17v5');
const arm=p('M8 24 11 12l10-5','none',B,3.4)+c(11,12,3,Y,O)+c(21,7,2.6,Y,O)+p('M22.500 9.500 21 14.500M23.500 7.500l5 2.500','none',G,2.6)+p('M3.500 28.500 5.500 23h7l2 5.500z',M)+r(20,21,8,7.5,1,Y,O);
const enr=user()+p('M8.500 9.500a7.500 7.500 0 0 1 15 0zM7 9.700h18',Y,O);
const pic=frame(3.5,5,25,22);
Object.assign(COLOR,{
 send:p('M3 14.500 28.500 3.500 20.500 28.500l-5-10z',M)+p('M28.500 3.500 15.500 18.500'), history:back(B)+p('M16 10v6.500l4.500 2.500','none',O,2.6), manage_history:back(B)+p('M16 10v6.500l4.500 2.500','none',O,2.6),
 share:p('M10 14.500 21.500 8M10 17.500 21.500 24','none')+c(8,16,4.2,L)+c(23.5,7,4.2,GL,G)+c(23.5,25,4.2,Y,O), ios_share:p('M10 12H6.500V28h19V12H22',L)+p('M16 20V4m-5 5 5-5.200L21 9','none',O,3),
 redeem:gift,card_giftcard:gift,featured_seasonal_and_gifts:gift, image:pic,photo:pic,photo_library:r(8,3.5,21,18,2.5,W)+frame(3,8.5,21,18.5),add_photo_alternate:pic+plus(25,24),add_a_photo:COLOR.photo_camera+plus(25,24),
 move_to_inbox:tray+p('M16 3v12.500m-5-5 5 5 5-5','none',G,3),inbox:tray+p('M16 3v12.500m-5-5 5 5 5-5','none',G,3),input:tray+p('M16 3v12.500m-5-5 5 5 5-5','none',G,3),outbox:tray+p('M16 16.500V4m-5 5 5-5.200L21 9','none',O,3),output:tray+p('M16 16.500V4m-5 5 5-5.200L21 9','none',O,3),
 upload:p('M4 20v6a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2v-6')+p('M16 20V4.500m-6 6 6-6.200 6 6.200','none',G,3.2),
 folder:folder,folder_open:folder+p('M9 18.500h8','none',O,2.4), assignment:clip+p('M10 14h12M10 19h12M10 24h7'),assignment_late:clip+p('M16 13v6.500M16 23.500v.1','none',R,3),assignment_ind:clip+c(16,15,3,Y)+p('M10.500 24.500c.5-3 2.500-4.500 5.500-4.500s5 1.500 5.500 4.500',L),assignment_add:clip+p('M10 14h12M10 19h6')+plus(24,24),pending_actions:clip+p('M10 14h12M10 19h5')+clk(23.5,23.5),
 description:lines,notes:lines,summarize:lines,article:lines,list_alt:lines,sticky_note_2:lines,task:doc+p('m11 20 3.500 3.500 6.500-7','none',G,3),edit_document:COLOR.edit_note,
 autorenew:cyc,published_with_changes:cyc,sync_problem:cyc+bang(24.5,24), delete_forever:trash,cleaning_services:COLOR.delete_sweep,mop:COLOR.delete_sweep,
 shopping_cart:cart,add_shopping_cart:cart+plus(25,8),shopping_cart_checkout:cart+okDot(25,8),production_quantity_limits:cart+bang(25,8),shopping_bag:p('M6 10h20l1.500 18.500h-23z',Y,O)+p('M11 13.500V9a5 5 0 0 1 10 0v4.500','none',O,2.4),shopping_basket:p('M3.500 13h25L26 28H6z',Y,O)+p('M9 13l5-8.500M23 13l-5-8.500','none',O,2.6)+p('M12 18v5M16 18v5M20 18v5','none',O),
 public:globe,language:globe,pallet:pallet,local_shipping:truck,forklift:p('M19 4v21.500h10','none',B,2.8)+p('M4 14h6l2-6h3.500v15H4z',Y,O)+c(7,25,3,W)+c(14.5,25,3,W)+r(21.5,14.5,7,8,1,GL,G),precision_manufacturing:arm,package_2:cube,deployed_code:cube,view_in_ar:cube,
 chat:bub+p('M9 11.500h14M9 16.500h9'),forum:p('M4 4h16a1.500 1.500 0 0 1 1.500 1.500v10A1.500 1.500 0 0 1 20 17h-9l-5 4.500V17H4a1.500 1.500 0 0 1-1.500-1.500v-10A1.500 1.500 0 0 1 4 4z',L)+p('M14 20.500v1A1.500 1.500 0 0 0 15.500 23h5l5 4.500V23H28a1.500 1.500 0 0 0 1.500-1.500v-8A1.500 1.500 0 0 0 28 12h-2.500',Y,O)+p('M7.500 10.500h9'),support_agent:user()+p('M9 12v-2a7 7 0 0 1 14 0v2','none',O,2.6),
 category:p('m16 3.500 6.500 10.500h-13z',Y,O)+c(9,23,5.2,M)+r(18.5,18,10,10,1.5,GL,G),bar_chart:COLOR.analytics,monitoring:COLOR.analytics,leaderboard:COLOR.analytics,insights:COLOR.analytics,query_stats:COLOR.analytics,trending_up:p('M4 24l8-8.500 5 5L27.500 9','none',G,3.2)+p('M20 8.500h8v8','none',G,3.2),timeline:p('M5 23l7-9 7 5 8-11')+c(5,23,2.8,Y,O)+c(12,14,2.8,GL,G)+c(19,19,2.8,Y,O)+c(27,8,2.8,GL,G),
 add_task:c(14.5,15,11,GL,G)+p('m9.500 15 3.500 3.500 6.500-7','none',G,3)+plus(24.5,24),today:COLOR.calendar_today,event:COLOR.event_note,calendar_month:COLOR.calendar_today,date_range:COLOR.calendar_today,event_available:cal+okDot(24,24),event_busy:cal+xDot(24,24),
 smart_toy:robot,hourglass_top:hour,hourglass_empty:hour,hourglass_bottom:hour,zoom_in:lens+p('M14 10v8M10 14h8','none',G,2.6),table_rows:table,table_view:table,table_edit:table+pencil(14,14),view_list:table,
 key:key,vpn_key:key,lock_reset:COLOR.lock,lock_person:COLOR.lock,how_to_reg:COLOR.person_check,person_off:user(13)+xDot(24.5,23),group_off:people+xDot(25,24),engineering:enr,donut_large:donut,donut_small:donut,pie_chart:donut,storefront:store,store:store,rule:clip+list,
 route:p('M8 23V11a4.500 4.500 0 0 1 9 0v10a4.500 4.500 0 0 0 9 0V10','none',B,2.8)+c(8,25,3.4,GL,G)+c(25.5,7,3.4,RL,R),
 smartphone:r(8,2.5,16,27,3,L)+p('M14 25.500h4','none',O,2.6),desktop_windows:r(3,4.5,26,18,2.5,L)+p('M16 22.500v5M10.500 28h11','none',B,2.6),lightbulb:bulb,emoji_objects:bulb,lan:net,account_tree:net,build:wrench,construction:wrench,backup:COLOR.cloud_upload,shield:COLOR.verified_user,
 campaign:p('M4 12.500h6L24.500 5v21L10 19.500H4z',Y,O)+p('M8 19.500 10.500 28h4L12 20','none',O)+p('M28 12.500v6','none',R,3),music_note:p('M12 23V6l14-3v17','none',B,2.8)+c(8.5,23.5,3.6,M)+c(22.5,20.5,3.6,Y,O),library_music:p('M12 23V6l14-3v17','none',B,2.8)+c(8.5,23.5,3.6,M)+c(22.5,20.5,3.6,Y,O),
 military_tech:p('M9 3h14l-4 11h-6z',M)+c(16,20.5,8,Y,O)+p('m13 20.500 2.200 2.200 4-4.400','none',O,2.6),emoji_events:p('M9.500 4h13v8a6.500 6.500 0 0 1-13 0zM16 18.500V25M10.500 28h11',Y,O)+p('M9.500 6H4.500c0 5 2 7 5.500 7.500M22.500 6h5c0 5-2 7-5.500 7.500','none',O),
 keyboard:r(2.5,8,27,16,2.5,W)+p('M7.500 13h.1M12 13h.1M16.500 13h.1M21 13h.1M25 13h.1M10 19.500h12','none',B,2.8),flag:p('M7 3.500v26','none',B,2.8)+p('M7 5h18l-4 6 4 6H7z',RL,R),label:COLOR.tag,sell:COLOR.tag,new_label:COLOR.tag,timer:clock,schedule_send:clock,av_timer:clock,
 link:p('M13.500 18.500a5.500 5.500 0 0 1 0-7.500l4-4a5.500 5.500 0 0 1 7.800 7.800l-2.500 2.500','none',B,3)+p('M18.500 13.500a5.500 5.500 0 0 1 0 7.500l-4 4a5.500 5.500 0 0 1-7.800-7.800l2.500-2.500','none',G,3),notification_important:bell+bang(25,8),
 fmd_good:pin,pin_drop:pin,move_location:pin,edit_location_alt:pin+pencil(15,14),person_pin_circle:pin,swap_horiz:swap,swap_horizontal_circle:swap,swap_vert:arrows,
 wb_sunny:c(16,16,6,Y,O)+p('M16 3v3M16 26v3M3 16h3M26 16h3M6.800 6.800l2.100 2.100M23.100 23.100l2.100 2.100M6.800 25.200l2.100-2.100M23.100 8.900l2.100-2.100','none',O,2.6),dark_mode:p('M27 19.500A12 12 0 1 1 12.500 5a9.500 9.500 0 0 0 14.500 14.500z',M),
 login:p('M14 4h11a2.500 2.500 0 0 1 2.500 2.500v19A2.500 2.500 0 0 1 25 28H14',GL,G)+p('M4 16h14.500m-5.500-5.500 5.500 5.500-5.500 5.500','none',B,3),play_circle:c(16,16,12.5,L)+p('M13 10.500v11l9-5.500z',Y,O),edit_square:COLOR.edit,apps:grid,stacks:COLOR.layers,local_offer:COLOR.tag
});

// ---- File, ekspor & impor ----
const ABC={P:'M0 5.500V0h2.200a1.700 1.700 0 0 1 0 3.400H0',D:'M0 0v5.500h1.300a2.750 2.750 0 0 0 0-5.500z',F:'M3.800 0H0v5.500M0 2.700h3',X:'M0 0l4 5.500M4 0 0 5.500',L:'M0 0v5.500h3.600',S:'M3.800.600C3-.200.300-.200.300 1.500s3.500 1 3.500 2.600S1 5.800.200 4.900',C:'M4 .800A2.700 2.700 0 1 0 4 4.700',V:'M0 0l2 5.500L4 0',Z:'M0 0h4L0 5.500h4',I:'M2 0v5.500',O:'M2 0a2 2.750 0 1 0 .010 0z',T:'M0 0h4M2 0v5.500'};
const kind=(t,k)=>doc+r(3,16.5,26,11.5,2,k,k)+[...t].map((l,i)=>'<g transform="translate('+(6+i*8)+' 19.500)">'+p(ABC[l],'none',W,1.9)+'</g>').join('');
const out=dot(24.5,7.5,O,'M24.500 10.700V4.500m-2.700 2.700 2.700-2.700 2.700 2.700'), into=dot(24.5,7.5,G,'M24.500 4.300v6.200m-2.700-2.700 2.700 2.700 2.700-2.700');
const xls=kind('XLS','#107c41'), pdf=kind('PDF',R), csv=kind('CSV',G);
const exp=p('M15 5H7a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3v-3',L)+p('M11 19c0-6 4-9 10-9h6.500m-5-5.500 5.500 5.500-5.500 5.500','none',O,3);
const imp=p('M15 5H7a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3v-3',L)+p('M28 5 15 18m0-8.500V18h8.500','none',G,3);
const wifi=(k)=>p('M3.500 12.500a18 18 0 0 1 25 0M8 17.500a11.500 11.500 0 0 1 16 0M12 22a5.800 5.800 0 0 1 8 0','none',k,2.8)+c(16,26,1.6,k,k);
const slash=p('m5 4.500 22 23','none',R,3);
Object.assign(COLOR,{
 file_export:exp,export_notes:exp,file_download:COLOR.download,file_upload:COLOR.upload,picture_as_pdf:pdf,
 wifi:wifi(B),wifi_off:wifi(S)+slash,cloud_off:cloud()+slash,no_photography:COLOR.photo_camera+slash,link_off:COLOR.link+slash,timer_off:clock+slash,layers_clear:COLOR.layers+slash,
 touch_app:c(13,9,6,L)+p('M11 18.500V9a2 2 0 0 1 4 0v7l7.500 1.800a2.500 2.500 0 0 1 2 2.900L23.500 28H13.500L7.500 21.500a1.900 1.900 0 0 1 2.700-2.500z',Y,O),
 auto_awesome:p('M13 5c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9z',Y,O)+p('M24.500 18.500c.5 3 1.500 4 4.500 4.500-3 .5-4 1.500-4.500 4.500-.5-3-1.500-4-4.500-4.500 3-.5 4-1.500 4.500-4.500z',M)+p('M25 3v5M22.500 5.500h5','none',G,2.4),
 auto_fix_high:p('M4 25 18.500 10.500l3.500 3.500L7.500 28.500z',M)+p('M24 3v5M21.500 5.500h5M28 14v4M26 16h4M11 3.500v4M9 5.500h4','none',O,2.4),
 volume_up:p('M4 12h5l7.500-6.500v21L9 20H4z',M)+p('M21 11.500a6.500 6.500 0 0 1 0 9M24.500 7.500a12 12 0 0 1 0 17','none',O,2.8),
 partly_cloudy_day:c(21,11,5.5,Y,O)+p('M21 1.800v1.400M29 4l-1 1M31 11.500h-1.500M13 4l1 1','none',O,2.4)+'<g transform="translate(-1 5) scale(.9)">'+cloud()+'</g>'
});

// ---- Kurir, lokasi & komunikasi ----
const micD=r(11.5,3,9,15.5,4.5,M)+p('M6.500 14.500a9.500 9.500 0 0 0 19 0M16 24v4.500M11 28.500h10','none',B,2.6);
const tel=p('M9.500 3.500 13 11l-3.500 2.500c1.500 4 5 7.500 9 9L21 19l7.500 3.500c0 4-2.500 6-5.500 6C13 28.500 3.500 19 3.500 9c0-3 2-5.500 6-5.500z',GL,G);
const aim=(k)=>p('M16 2.500v5M16 24.500v5M2.500 16h5M24.500 16h5','none',k,2.8)+c(16,16,8.5,L,k,2.6);
const smile=c(16,16,12.5,Y,O)+c(11.8,13.5,1.3,O)+c(20.2,13.5,1.3,O)+p('M10.500 19c2.800 4 8.200 4 11 0','none',O,2.4);
const ticket=p('M3 8.500h26v5a3 3 0 0 0 0 6v5H3v-5a3 3 0 0 0 0-6z',Y,O)+p('M19.500 9v2.500M19.500 15v3M19.500 21.500V24','none',O,2.2);
Object.assign(COLOR,{
 two_wheeler:c(7,23,4.8,W)+c(25,23,4.8,W)+p('M4.500 15.500h9l3 5.500h3.500L22.500 12H19','none',B,2.8)+r(2.5,7.5,9.5,8,1.5,Y,O)+p('M11.500 23h8c0-4 2-6 5-6','none',O,2.8)+p('M19 8.500h4l2 8','none',B,2.8),
 tv:r(3,5,26,18,2.5,L)+p('M10 28h12','none',B,2.8)+p('M13.500 10v8l6.500-4z',Y,O),my_location:aim(B)+c(16,16,3,O,O),location_searching:aim(S),mic:micD,mic_off:micD+slash,
 call:tel,phone_in_talk:tel,call_end:'<g transform="rotate(135 16 16)">'+p('M9.500 3.500 13 11l-3.500 2.500c1.500 4 5 7.500 9 9L21 19l7.500 3.500c0 4-2.500 6-5.500 6C13 28.500 3.500 19 3.500 9c0-3 2-5.500 6-5.500z',RL,R)+'</g>',
 filter_list:p('M4 8h24','none',B,3)+p('M9 16h14','none',O,3)+p('M13.500 24h5','none',G,3),speed:p('M5.500 25a13 13 0 1 1 21 0z',L)+p('m16 19 6-7','none',R,3)+c(16,19.5,2.3,Y,O),
 alarm:c(16,17.5,10.5,W)+p('M16 11.500v6l4 2.500','none',O,2.6)+p('M3.500 9 9 4M28.500 9 23 4','none',R,3),lock_clock:COLOR.lock,shield_lock:shield+r(11.5,14,9,7,1.5,Y,O)+p('M13.300 14v-2a2.700 2.700 0 0 1 5.400 0v2','none',O,2.2),gpp_bad:shield+p('m12 12 8 8m0-8-8 8','none',R,3),
 receipt:COLOR.receipt_long,point_of_sale:r(7,3.5,14,7,1.5,GL,G)+p('M6 13h20l3 10H3z',M)+r(3,23,26,5.5,1.5,Y,O)+p('M11 18h.1M16 18h.1M21 18h.1','none',B,3),person_search:user(13)+c(22.5,21.5,4.5,W,O,2.6)+p('m26 25 3.500 3.500','none',O,3),
 face:smile,mood:smile,sentiment_satisfied:smile,familiar_face_and_zone:corners+c(16,16,7,Y,O)+c(13.7,14.8,.8,O)+c(18.3,14.8,.8,O)+p('M13.500 18.200c1.500 1.500 3.500 1.500 5 0','none',O,2),
 confirmation_number:ticket,cameraswitch:COLOR.photo_camera+dot(24.5,24,G,'M21.700 24h5.600m-2-2 2 2-2 2'),photo_camera_front:COLOR.photo_camera,add_link:COLOR.link+plus(25,24),
 add_comment:bub+p('M16 9v10M11 14h10','none',G,3),mark_chat_read:bub+p('m10.500 14 4 4 7.500-8','none',G,3),location_off:pin+slash,wrong_location:pin+xDot(25,24),
 terminal:r(3,5,26,22,2.5,'#223548','#223548')+p('m8.500 12 4.500 4-4.500 4','none','#33c481',2.8)+p('M16 21h7','none',W,2.8),dialpad:[8,16,24].map(y=>[8,16,24].map(x=>c(x,y,2.6,y===24&&x===16?Y:M,y===24&&x===16?O:B,1.8)).join('')).join(''),
 keyboard_hide:r(2.5,4,27,14,2.5,W)+p('M7.500 9h.1M12 9h.1M16.500 9h.1M21 9h.1M25 9h.1M10 14h12','none',B,2.8)+p('m12 23 4 4.500 4-4.500','none',O,3),shuffle:p('M4 9h4.500c6 0 9 14 15 14H28m-4-4.500 4.500 4.500L24 27.500','none',B,2.8)+p('M4 23h4.500c6 0 9-14 15-14H28m-4-4.500L28.500 9 24 13.500','none',O,2.8)
});

// ---- Hanya lewat kelas .ad-nama. Tidak dipasang otomatis oleh asset-daniel-imsula.js: di sistem, warna ikon status / panah ikut teksnya ----
const ring=(k,bg,d,w)=>c(16,16,12.5,bg,k)+p(d,'none',k,w||3);
const arr=(d)=>p(d,'none',B,3.2);
const EXTRA={
 export:exp,import:imp,excel:xls,pdf:pdf,word:kind('DOC',B),powerpoint:kind('PPT',O),file_csv:csv,zip:kind('ZIP',A),txt:kind('TXT',S),
 export_excel:xls+out,export_pdf:pdf+out,export_csv:csv+out,import_excel:xls+into,import_csv:csv+into,
 spreadsheet:doc+p('M10 14.500h12v10H10zM10 19.500h12M16 14.500v10','none',G,2.2),
 check:p('m5 17 7 7L27 8.500','none',G,4),done_all:p('m2.500 17 6 6L20 10M14.500 22l1.500 1.500L29.500 10','none',G,3.2),check_circle:ring(G,GL,'m10 16.500 4.200 4.200 8-9'),verified:p('m16 2.500 3.600 3 4.600-.5 1.300 4.500 4 2.500L28 16l1.500 4-4 2.500-1.300 4.500-4.600-.5-3.600 3-3.600-3-4.600.500L6.500 22.500l-4-2.500L4 16l-1.500-4 4-2.500L7.800 5l4.600.5z',GL,G)+p('m10.500 16.500 3.800 3.800 7.200-8','none',G,3),
 close:p('m7 7 18 18M25 7 7 25','none',R,3.8),error:ring(R,RL,'M16 9.500v8M16 22.300v.1'),info:ring(B,L,'M16 15v7.500M16 9.700v.1'),help:ring(B,L,'M12 12.500a4 4 0 1 1 5.800 3.600c-1.200.700-1.800 1.400-1.800 2.700M16 23v.1'),warning:COLOR.report,block:c(16,16,12.5,RL,R,3)+p('M7.500 7.500l17 17','none',R,3),
 search:lens,add:p('M16 5v22M5 16h22','none',G,3.8),remove:p('M5 16h22','none',R,3.8),
 arrow_back:arr('M27 16H5.500m9-9-9 9 9 9'),arrow_forward:arr('M5 16h21.500m-9-9 9 9-9 9'),arrow_upward:arr('M16 27V5.500m-9 9 9-9 9 9'),arrow_downward:arr('M16 5v21.500m-9-9 9 9 9-9'),
 chevron_left:arr('m20 6-10 10 10 10'),chevron_right:arr('m12 6 10 10-10 10'),expand_less:arr('m6 20 10-10 10 10'),expand_more:arr('m6 12 10 10 10-10'),
 menu:arr('M5 8h22M5 16h22M5 24h22'),more:c(6.5,16,2.6,B)+c(16,16,2.6,Y,O)+c(25.5,16,2.6,GL,G),undo:p('M10 5 4 11l6 6M4.500 11H19a8 8 0 0 1 0 16h-9','none',B,3),redo:p('m22 5 6 6-6 6M27.500 11H13a8 8 0 0 0 0 16h9','none',B,3),
 loading:p('M16 3.500v5.500','none',B,3.4)+p('M24.800 7.200 21 11M28.500 16H23M24.800 24.800 21 21','none',M,3.4)+p('M16 28.500V23M7.200 24.800 11 21','none',L,3.4)+p('M3.500 16H9M7.200 7.200 11 11','none',B,3.4),
 play:p('M9 5v22l18-11z',GL,G,2.4),pause:r(6.5,5,7,22,2,Y,O)+r(18.5,5,7,22,2,Y,O),stop:r(6,6,20,20,3,RL,R),power:p('M16 3.500V15M9.500 8a11 11 0 1 0 13 0','none',R,3.2),
 star:p('m16 3 4 8.300 9 1.200-6.600 6.300 1.700 9L16 23.500 7.900 27.800l1.700-9L3 12.500l9-1.200z',Y,O),favorite:p('M16 27.500S3 20 3 11.500A6.700 6.700 0 0 1 16 8.500a6.700 6.700 0 0 1 13 3C29 20 16 27.500 16 27.500z',RL,R),
 mail:r(3,6,26,20,2.5,L)+p('m4 8.500 12 9.500 12-9.500','none',B),phone:p('M9.500 3.500 13 11l-3.500 2.500c1.500 4 5 7.500 9 9L21 19l7.500 3.500c0 4-2.500 6-5.500 6C13 28.500 3.500 19 3.500 9c0-3 2-5.500 6-5.500z',GL,G),
 payments:r(2.5,7,27,18,2.5,GL,G)+c(16,16,4.5,W,G)+p('M7 12v.1M25 20v.1','none',G,3),wallet:p('M4 9a3 3 0 0 1 3-3h17v5',Y,O)+r(4,10,24,17,2.5,Y,O)+r(20,15.5,9.5,6.5,2,W,O)
};

// Tambahan untuk halaman operator (packstock & Instan Pickup)
Object.assign(EXTRA, {
 progress_activity:c(16,16,12,'none',L,3.4)+p('M16 4a12 12 0 1 1-12 12','none',B,3.4),
 task_alt:p('M27.500 14.500A11.500 11.500 0 1 1 21 5.800','none',G,3)+p('m10 15.500 5 5L28.500 7','none',G,3.400),
 play_arrow:p('M9 5v22l18-11z',GL,G,2.4),
 unfold_more:arr('m9 12 7-7 7 7M9 20l7 7 7-7'),
 keyboard_arrow_down:arr('m6 12 10 10 10-10'),
 priority_high:p('M16 5v14','none',R,4)+c(16,26,2.4,R,R,1)
});
Object.assign(COLOR, {
 playlist_add:p('M4 8h17M4 15h17M4 22h10','none',B,3)+plus(23.5,22.5),
 move_up:r(5,17,14,11,2.5,L)+p('M22 15V4.500m-4.500 4.500 4.500-4.500 4.500 4.500','none',O,3),
 handshake:r(2,10,5,11,1.5,Y,O)+r(25,10,5,11,1.5,Y,O)+p('M7 12l5-3 4 1.500 4-1.500 5 3v8l-6 5.500a2 2 0 0 1-2.800 0L7 20z',L)+p('M12 15.500l4 3.500M15 13l4.500 4','none',B,2),
 call_split:p('M16 28V17L6 6M16 17 26 6','none',B,3)+p('M6 13V5.500h7.500M26 13V5.500h-7.500','none',O,3),
 backspace:p('M11 6h15a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H11L2.500 16z',L)+p('m14 11.500 9 9M23 11.500l-9 9','none',R,3),
 network_check:wifi(B)+okDot(24.5,24.5)
});
module.exports = {COLOR, EXTRA};
