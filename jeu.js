
const ART = { logo: '<i class="im lgw" role="img" aria-label="La Criée"><b class="lking"><i class="im i-roib"></i><i class="im i-roiL"></i><i class="im i-roiR"></i><i class="im i-roi1"></i><i class="im i-roi2"></i></b><i class="im i-logo"><i class="im i-flamme lflame"></i></i></i>' };
const FISH = [
  { k: 'chat', n: 'Le Bigorneau', v: 50, r: 1, t: 'Trois fois rien…' },
  { k: 'mouton', n: 'Le Maquereau', v: 200, r: 2, t: 'Un classique du marché.' },
  { k: 'ane', n: 'La Morue', v: 400, r: 3, t: 'Radine comme pas deux.' },
  { k: 'cochon', n: 'Le Bar', v: 700, r: 4, t: 'Seul maître à bord\u00a0!' },
  { k: 'cheval', n: 'Le Thon', v: 1000, r: 5, t: 'Le roi de la criée.' },
];
const BASE = FISH.map(f => f.k), ALL = [...FISH,
  { k: 'crevette', n: 'La Crevette', v: 50, r: 1, t: 'Son huitième café, et il est 9 h.' }, { k: 'sardine', n: 'La Sardine', v: 50, r: 1, t: 'Studio meublé, bien situé, un peu serré.' },
  { k: 'huitre', n: 'L’Huître', v: 200, r: 2, t: 'Ne se laisse pas ouvrir par n’importe qui.' }, { k: 'oursin', n: 'L’Oursin', v: 200, r: 2, t: 'Câlin\u00a0? Non\u00a0? Personne\u00a0?' },
  { k: 'homard', n: 'Le Homard', v: 400, r: 3, t: 'Il ne pince pas, il cogne.' }, { k: 'fugu', n: 'Le Fugu', v: 400, r: 3, t: 'Surtout, ne le contrarie pas.' },
  { k: 'narval', n: 'Le Narval', v: 700, r: 4, t: 'Se prend pour une licorne.' }];
const F = Object.fromEntries(ALL.map(f => [f.k, f]));
const RNAME = { 1: 'Commune', 2: 'Peu commune', 3: 'Spéciale', 4: 'Rare', 5: 'Légendaire' };
const SET = 3; // cartes par collection
const DENOMS = [0, 10, 50, 100, 200, 500];
const START_BILLS = [10, 10, 10, 10, 10, 50, 100];
const PSEUDOS = ['hugo_lmt', 'Camille.R', 'maxou13', 'leaa_', 'Nico', 'thomas.b', 'Sarah_94', 'jb.mrt', 'Ines', 'Kevin_L', 'mathis07', 'juju59', 'Emma.dls', 'antho_', 'Lucas33', 'clairefnt', 'Yanis', 'romaiin', 'Manon_P', 'theo.gr', 'Charlotte', 'Bast1', 'pauline_v', 'Quentin.M', 'chloe22', 'Alex', 'Mehdi_75', 'louise.c', 'Flo_31', 'Tom.A', 'marinette_', 'Seb77', 'Anaïs', 'gab_rl', 'Lola.S', 'Vince_', 'zoe.lb', 'ArthurD', 'Nadia', 'simon_ptt'];
const STYLES = ['prudente', 'flambeur', 'maline'];
const $ = s => document.querySelector(s);
const SPD = Math.max(1, +(new URLSearchParams(location.search).get('vitesse')) || 1); // pour les tests automatiques
let HURRY = 1, RUN = 0; const sleep = ms => { const r = RUN; return new Promise(ok => setTimeout(async () => { if (typeof G !== 'undefined' && G && G.hold) await G.hold; if (r === RUN) ok(); }, ms * (typeof G !== 'undefined' && G && !$('#fx').firstChild ? G.tide && !G.duel && !calme() ? .8 : 1.14 : 1) * HURRY / SPD)); };
const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
const plural = (n, w) => n + ' ' + w + (n > 1 ? 's' : '');
const sum = a => a.reduce((s, v) => s + v, 0);
const rnd = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let HAP = null; // iPhone : Safari ne connaît pas vibrate ; sur certaines versions, basculer un interrupteur donne un petit coup
const tick1 = () => { try { if (!HAP) { HAP = document.createElement('label'); HAP.style.display = 'none'; HAP.innerHTML = '<input type="checkbox" switch>'; HAP.addEventListener('click', e => e.stopPropagation()); document.head.appendChild(HAP); } HAP.click(); } catch (e) {} };
const vib = p => { try { if (navigator.vibrate) navigator.vibrate(p); else if (/iP(hone|ad|od)/.test(navigator.userAgent)) { let t = 0; [].concat(p).forEach((d, i) => { if (i % 2 === 0) for (let x = 0; x < d; x += 70) setTimeout(tick1, t + x); t += d; }); } } catch (e) {} };

let UID = 0;
const uniq = svg => { const u = 'u' + (++UID) + '_', own = new Set([...svg.matchAll(/id="([^"]+)"/g)].map(m => m[1]));
  return svg.replace(/id="([^"]+)"/g, (m, i) => `id="${u}${i}"`).replace(/url\(#([^)]+)\)/g, (m, i) => own.has(i) ? `url(#${u}${i})` : m).replace(/href="#([^"]+)"/g, (m, i) => own.has(i) ? `href="#${u}${i}"` : m); };
const NOEY = ['bt6'], eyed = (k, i) => NOEY.includes(k) ? '' : `<b class="ey eL y-${k}-L"></b><b class="ey eR y-${k}-R"></b><b class="ey eB y-${k}-B"></b><b class="ey eW y-${k}-W"></b>`; // seuls les yeux bougent : regards, clignements, surprise
const fishArt = (k, sm, ey) => `<span class="fish"><i class="im i-${k}${sm ? '-s' : ''}"${ey ? ` style="--ed:${(5.2 + (k.length * 7 + k.charCodeAt(k.length - 1)) % 5 * .45).toFixed(2)}s;--ad:${(-performance.now() / 1000 - k.charCodeAt(0) % 7).toFixed(2)}s"` : ''}>${ey ? eyed(k) : ''}</i></span>`;
const AVI = ['fermier', 'fermiere', 'maquignon', 'meme', 'gamin', 'notaire', 'boulangere', 'berger', 'aviatrice', 'cowboy', 'magicienne', 'simon', 'gregoire', 'madeleine', 'barth'];
const av = (key, px) => key === 'fermier' || key[1] === ':' ? `<span class="av lay" style="width:${px}px;height:${px}px">${px <= 64 ? gLook(sansAmi(key === 'fermier' ? LOOK() : key), 1) : layers(sansAmi(key === 'fermier' ? LOOK() : key))}</span>` : `<span class="av" style="width:${px}px;height:${px}px"><i class="im i-av${Math.max(0, AVI.indexOf(key))}"></i></span>`;
const bill = (v, sm) => `<span class="bill i-b${v} ${sm ? 'sm' : ''}" role="img" aria-label="billet de ${v}"></span>`;
const grpBills = l => `<span class="dep">${[10, 50, 100, 200, 500].map(v => [v, l.filter(x => x === v).length]).filter(x => x[1]).map(([v, n]) => `<span>${n}\u00a0×${bill(v)}</span>`).join('') || 'Plus rien'}</span>`;
const backs = (n, sm = true) => n ? Array.from({ length: Math.min(n, 8) }, () => `<span class="bill i-bb ${sm ? 'sm' : ''}"></span>`).join('') + (n > 8 ? ` +${n - 8}` : '') + (sm ? '' : `<b class="nbb">${n} billet${n > 1 ? 's' : ''}</b>`) : '<span style="color:var(--muted)">aucun billet</span>';
const billsLine = (arr, sm = true) => arr.length ? [...arr].sort((a, b) => a - b).map(v => bill(v, sm)).join('') : '<span style="color:var(--muted)">aucun billet</span>';
const groupHTML = arr => DENOMS.filter(d => arr.includes(d)).map(d => { const n = arr.filter(x => x === d).length, k = Math.min(3, n); return `<span class="wg" data-d="${d}"><span class="stk" style="width:${44 + (k - 1) * 3}px">${bill(d, true).repeat(k)}</span>×${n}</span>`; }).join('') || '<span class="wg">Plus un billet !</span>';
const fanHTML = n => { const k = Math.min(5, n); return `<span class="fan">${Array.from({ length: k }, (_, i) => `<span class="bill i-bb" style="--r:${(i - (k - 1) / 2) * 13}deg"></span>`).join('')}</span><span class="cntb">${n}<u> billet${n > 1 ? 's' : ''}</u></span>`; };

// ---------- niveau du joueur
const XP = () => +ls('lc_xp') || 0;
const NAME = () => ls('lc_name') || 'Toi';
const lvlOf = xp => Math.floor(xp / 300) + 1;
const lvlPct = xp => (xp % 300) / 3;

// ---------- sons
// ---------- sons : fond du port + effets, synthétisés pour La Criée
let SOUND = ls('lc_fx') !== 'off', AMB = ls('lc_amb') !== 'off', AC = null, BUF = {}, BUS = null, sceneSnd = 'port';
const lastSnd = {};
const b64buf = s => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a.buffer; };
const decode = s => new Promise((ok, ko) => { const p = AC.decodeAudioData(b64buf(s), ok, ko); if (p && p.catch) p.catch(ko); });
function wakeAudio() {
  try {
    if (!AC) {
      if (!SOUND && !AMB) return;
      AC = new (window.AudioContext || window.webkitAudioContext)();
      const out = AC.createDynamicsCompressor(); out.threshold.value = -14; out.ratio.value = 5; out.connect(AC.destination);
      const fx = AC.createGain(), amb = AC.createGain(), lp = AC.createBiquadFilter(); fx.gain.value = .8; amb.gain.value = 0; lp.type = 'lowpass'; lp.frequency.value = 16000; amb.connect(lp); lp.connect(out); fx.connect(out); BUS = { fx, amb, lp };
      decode(SND_FX).then(b => { BUF.fx = b; }).catch(() => {}); decode(SND_BED).then(b => { BUF.bed = b; bedLoop(); }).catch(() => {});
      setAmb(sceneSnd);
    }
    if (AC.state !== 'running' && !document.hidden) AC.resume().catch(() => {});
  } catch (e) {}
}
['pointerdown', 'pointerup', 'touchend', 'click'].forEach(t => document.addEventListener(t, wakeAudio, { passive: true, capture: true }));
document.addEventListener('visibilitychange', () => { if (AC) (document.hidden ? AC.suspend() : AC.resume()).catch(() => {}); });
function play(n, vol = 1, rate = 1, { bus = 'fx', pan = 0, delay = 0, gap = 45 } = {}) {
  if (bus === 'fx' ? !SOUND : !AMB) return;
  if (!AC || !BUF.fx || AC.state !== 'running' || !SND_AT[n]) return;
  const now = performance.now(); if (now - (lastSnd[n] || -1e4) < gap) return; lastSnd[n] = now;
  try { const [o, d] = SND_AT[n], s = AC.createBufferSource(), g = AC.createGain(); s.buffer = BUF.fx; s.playbackRate.value = rate; g.gain.value = vol; s.connect(g); let e = g;
    if (pan && AC.createStereoPanner) { e = AC.createStereoPanner(); e.pan.value = pan; g.connect(e); } e.connect(BUS[bus]); s.start(AC.currentTime + delay / SPD, o, d + .05); } catch (e) {}
}
// les vagues tournent en boucle, avec un fondu entre deux passages
function bedLoop() {
  if (!BUF.bed) return; const L = BUF.bed.duration, X = 3, t = AC.currentTime + .05, s = AC.createBufferSource(), g = AC.createGain(); s.buffer = BUF.bed; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.75, t + X); g.gain.setValueAtTime(.75, t + L - X - .1); g.gain.linearRampToValueAtTime(.0001, t + L - .1);
  s.connect(g); g.connect(BUS.amb); s.start(t); s.stop(t + L); const next = () => { if (AC.currentTime >= t + L - X - .2) bedLoop(); else setTimeout(next, 250); }; setTimeout(next, 1000);
}
// port : dehors ; salle : pendant une vente, le port s'éloigne ; eau : tout est étouffé
function setAmb(s) {
  sceneSnd = s; if (!BUS) return; const t = AC.currentTime, [g, f] = { port: [.75, 16000], salle: [.42, 3200], eau: [.75, 380] }[s];
  BUS.amb.gain.cancelScheduledValues(t); BUS.amb.gain.setTargetAtTime(AMB ? g : 0, t, .35); BUS.lp.frequency.cancelScheduledValues(t); BUS.lp.frequency.setTargetAtTime(f, t, .15);
}
function soundSheet() {
  const row = (k, on, t, d) => `<button class="toggle ${on ? 'on' : ''}" data-k="${k}" aria-pressed="${on}"><span class="bx">${on ? '✓' : ''}</span><span><b>${t}</b></span></button>`;
  modal(`<h2>Sons</h2>${row('sndamb', AMB, 'Ambiance du port', '')}${row('sndfx', SOUND, 'Effets du jeu', '')}<p class="cred">Instruments\u00a0: FluidR3 GM (CC BY 3.0). Bruitages\u00a0: SFX Kit de Wyzowl. Port\u00a0: Joseph Sardin.</p><button class="b bi" data-k="close">Fermer</button>`);
}
function sndIcon() { return SOUND || AMB
    ? '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>'
    : '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m22 9-6 6M16 9l6 6"/></svg>'; }
const sWin = () => play('gain', .8);
const sBid = () => play('bid', .8);
const sOut = () => play('outb', .9);
const sBeat = (t = .5) => play('beat', .45 + .55 * t, 1 + .12 * t);
const sLose = () => play('loss', .8);
const sReveal = r => play('rev' + r, 1);
const sHammer = () => play('gavel', .9);

// ---------- choix
let PICK = null;
function ask() { return new Promise(r => { PICK = r; }); }
let DOWN = null; document.addEventListener('pointerdown', e => { const b = e.target.closest('[data-k]'); DOWN = b ? { k: b.dataset.k, t: performance.now() } : null; }, true);
document.addEventListener('click', e => {
  let b = e.target.closest('[data-k]'); if (DOWN && (!b || b.dataset.k !== DOWN.k) && performance.now() - DOWN.t < 700) b = document.querySelector(`[data-k="${DOWN.k}"]`) || b; DOWN = null; if (!b || b.disabled) return; // l'écran a pu être redessiné sous le doigt
  const k = b.dataset.k; if (/\b(b|ic|opt|toggle|me-chip|link|stepc|recb|hero)\b/.test(b.className) && !/^b\d|^blow/.test(k)) play('tap', .7);
  if (k === 'close' && b.classList.contains('modal') && e.target !== b) return;
  if (k === 'tete' || (k === 'sous' && b.dataset.p !== '0')) return void teteBul(G && G.players[+b.dataset.p]);
  if (k === 'sous') return void sousSheet(G && G.players[+b.dataset.p]);
  if (k === 'card' && G && G.first) return; // tutoriel : pas de fiche qui s'ouvre
  if (k === 'card') return showCard(b.dataset.f);
  if (k === 'close') return closeModal();
  if (k === 'sound') return soundSheet();
  if (k === 'rec') return record();
  if (k === 'rules') return rulesSheet();
  if (k === 'tro') return troSheet();
  if (k === 'gifts') return giftSheet();
  if (k === 'shop') return attSheet();
  if (k === 'style') return shopSheet();
  if (k === 'dpart') return void defPart();
  if (k === 'defi' && defFait()) return defSheet();
  if (k === 'compte') return modal(COMPTE);
  if (k === 'hnow') return void stealNow();
  if (/^att-/.test(k)) return void attNow(k.slice(4));
  if (k === 'pts') return ptsSheet();
  if (/^ile-/.test(k)) { play('tap'); ls('lc_iret', ''); if (+k.slice(4) !== ILE()) { ls('lc_ile', k.slice(4)); ls('lc_next', ''); } return home(); }
  if (/^buy-/.test(k)) { play('tap'); return attBuy(k.slice(4)); }
  if (/^pay-/.test(k)) return attPay(k.slice(4));
  if (/^acc-/.test(k)) return accPay(+k.slice(4));
  if (/^voir-/.test(k)) return accVoir(RARE.find(r => r[0] === +k.slice(5)));
  if (k === 'salle') { ls('lc_salle', ls('lc_salle') === '1' ? '' : '1'); play('got', .7); putPort(); return refait(shopSheet); }
  if (k === 'racc') return accBuy();
  if (k === 'atts') return attSheet();
  if (/^eq-/.test(k)) { if (SKI[k.slice(3)]) ls('lc_sk', k.slice(3)); else attPut(k.slice(3)); play('card', .8); vib(12); const m = $('#modal .box'), y = m ? m.scrollTop : 0; attSheet(); const n = $('#modal .box'); if (n) { n.style.animation = 'none'; n.scrollTop = y; } return; }
  if (k === 'album') return albumSheet();
  if (k.startsWith('alb-')) return albumCard(k.slice(4));
  if (/^wear\d+$/.test(k)) { ls('lc_look', wear(+k.slice(4))); closeModal(); play('got'); if (!G) { PICK = null; home(); } return; }
  if (k === 'logo') { play('ready', .8, .8 + Math.random() * .5); vib(12); if (!REDUCE()) b.firstChild.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12,.86)', offset: .2 }, { transform: 'scale(.93,1.1)', offset: .45 }, { transform: 'scale(1.04,.97)', offset: .7 }, { transform: 'scale(1)' }], { duration: 520, easing: 'ease-out' }); return; }
  if (k === 'sndfx') { SOUND = !SOUND; ls('lc_fx', SOUND ? 'on' : 'off'); wakeAudio(); play('tap'); return soundSheet(); }
  if (k === 'sndamb') { AMB = !AMB; ls('lc_amb', AMB ? 'on' : 'off'); wakeAudio(); setAmb(sceneSnd); return soundSheet(); }
  if (k === 'rule') return ruleSheet();
  if (k === 'quit') return quitAsk();
  if (k === 'quit2') return quitSur();
  if (k === 'quityes') { ls('lc_enc', ''); if (G && G.defi) defGarde({ n: G.defi.n, q: 1 }); closeModal(); $('#fx').innerHTML = ''; G = null; RUN++; MM++; PICK = null; return home(); }
  if (PICK) { const r = PICK; PICK = null; r(k); }
});
function clearFx() { document.querySelectorAll('.float,.toast,.flyer,.ptag,.wire,.emo,#gullw,#inkw').forEach(e => e.remove()); }
const calmFx = () => document.querySelectorAll('.toast,.emo').forEach(e => e.remove()), voling = () => !!document.querySelector('#sea,.pickh') || !!(G && G.hold);
function toast(t, cls = '') { if (voling()) return; const d = document.createElement('div'); d.className = 'toast ' + cls; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 1400); }

// ---------- fenêtres
function modal(html, closable = true) { $('#modal').innerHTML = `<div class="modal" ${closable ? 'data-k="close"' : ''}><div class="box">${html}</div></div>`; }
function closeModal() { $('#modal').innerHTML = ''; }
// ---------- décor, transitions, icônes
const HARP = '<i class="im ih i-iharp"></i>';
const PUFF = '<i class="im iv i-ivent"></i>';
const stage = on => { document.body.classList.toggle('ingame', on); if (!on) document.body.classList.remove('vente', 'enc', 'hvac', 'hnoir'); document.body.classList.remove('salle'); };
const room = () => { document.body.classList.add('salle'); setHall(); };
const avE = (key, px) => key[1] === ':' ? `<span class="av lay" style="width:${px}px;height:${px}px">${layers(key)}</span>` : av(key, px);
const panHTML = (p, i) => { const a = G.pan && G.pan[p.id]; if (!a) return ''; const n = G.panNew === p.id; if (n) G.panNew = null; return `<span class="pan p${i} ${G.lead === p.id ? (n ? 'new' : '') : 'old'}"><i><b>${fmt(a)}</b></i></span>`; };
// la salle se cale sur le bord de la table : les bustes sont posés juste derrière
function layHall() {
  const r = document.documentElement.style, H = innerHeight, W = Math.min(innerWidth, 480), sw = Math.min((W - 46) / 5, H < 600 ? 44 : H < 660 ? 50 : H < 760 ? 58 : 66), bh = H < 600 ? 50 : H < 660 ? 56 : 62;
  r.setProperty('--sw', sw + 'px'); r.setProperty('--bh', bh + 'px'); r.setProperty('--cw', Math.round(Math.max(66, Math.min(168, W * .4, (H - (H < 600 ? 122 : 118) - sw * 1.42 - 2 * bh - bh - 108) / 1.42))) + 'px');
}
function setHall() {
  const b = document.querySelector('.vente .bots'); const r = document.documentElement.style; if (!b) { const w = Math.max(Math.min(innerWidth, 560), innerHeight / 2.1667); r.setProperty('--hw', w + 'px'); document.querySelector('#hall .hb').style.top = '0px'; return; } const y = b.getBoundingClientRect().bottom, w = Math.max(Math.min(innerWidth, 560), (innerHeight - y) / 2.1667 / (1 - .3645)), h = w * 2.1667;
  r.setProperty('--hw', w + 'px'); document.querySelector('#hall .hb').style.top = y - h * .3645 + 'px'; const c = $('#pcard'); if (c) { const q = c.getBoundingClientRect(); r.setProperty('--ly', q.top + q.height * .6 + 'px'); }
}
const burst = (x, y, n = 22, big = 1) => { if (REDUCE()) return; const C = ['#FFD23F', '#FF5D6E', '#4C9BFA', '#46D97F', '#fff'];
  const o = document.createElement('i'); o.className = 'ring'; o.style.left = x + 'px'; o.style.top = y + 'px'; document.body.appendChild(o); o.animate([{ transform: 'scale(.3)', opacity: 1 }, { transform: `scale(${11 * big})`, opacity: 0, borderWidth: '1px' }], { duration: 480 / SPD, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'both' }); setTimeout(() => o.remove(), 700);
  for (let i = 0; i < n; i++) { const e = document.createElement('i'), a = Math.random() * 6.283, d = (60 + Math.random() * 120) * big, X = Math.cos(a) * d, Y = Math.sin(a) * d * .8 - 60; e.className = 'conf' + (i % 3 ? '' : ' c'); e.style.cssText = `left:${x}px;top:${y}px;background:${i % 3 ? C[i % 5] : '#FFC928'}`; document.body.appendChild(e); const t = 800 + Math.random() * 600;
    e.animate([{ transform: 'translate(-50%,-50%) scale(.4)' }, { transform: `translate(${X}px,${Y}px) rotate(${Math.random() * 400}deg)`, offset: .45, easing: 'ease-in' }, { transform: `translate(${X * 1.25}px,${Y + 190}px) rotate(${Math.random() * 900}deg)`, opacity: 0 }], { duration: t / SPD, easing: 'cubic-bezier(.1,.8,.4,1)', fill: 'both' }); setTimeout(() => e.remove(), t + 100); } };
const shakeAll = a => { if (REDUCE()) return; for (const q of ['#app', '#hall']) { const e = $(q); e && e.animate([{ transform: 'none' }, { transform: `translate(${a}px,${a}px)` }, { transform: `translate(${-a}px,${-a * .6}px)` }, { transform: `translate(${a * .5}px,${-a * .4}px)` }, { transform: 'none' }], { duration: 300 / SPD }); } };
// le personnage saute de joie, pour de vrai, aux grands moments seulement
const hop = (sel = '#pcard') => { const e = document.querySelector(sel + ' .art'); if (e && !REDUCE()) e.animate([{ transform: 'none' }, { transform: 'scale(1.12,.84)', offset: .14 }, { transform: 'translateY(-24%) scale(.93,1.12) rotate(-6deg)', offset: .36 }, { transform: 'scale(1.1,.88)', offset: .56 }, { transform: 'translateY(-11%) scale(.97,1.05) rotate(5deg)', offset: .75 }, { transform: 'none' }], { duration: 1050 / SPD, easing: 'ease-in-out' }); };
async function wipe(fn) {
  if (REDUCE()) return fn();
  const w = document.createElement('div'); w.id = 'wipe';
  w.innerHTML = '<svg viewBox="0 0 400 1000" preserveAspectRatio="none"><path fill="#fff" d="M0 40q50-46 100 0t100 0 100 0 100 0V1000H0z"/><path fill="#1C6FB0" d="M0 58q50-46 100 0t100 0 100 0 100 0V1000H0z"/><path fill="#12508A" d="M0 120q50 46 100 0t100 0 100 0 100 0V1000H0z"/></svg>';
  document.body.appendChild(w); play('wave', .8);
  const go = (a, b, d) => new Promise(r => { const an = w.animate([{ transform: `translateY(${a})` }, { transform: `translateY(${b})` }], { duration: d / SPD, easing: 'cubic-bezier(.5,0,.4,1)', fill: 'forwards' }); an.onfinish = r; setTimeout(r, d / SPD + 300); });
  await go('110vh', '-12vh', 380); const out = fn(); await go('-12vh', '-135vh', 420); w.remove(); return out;
}
// st : off, lit, on, vac, smoke
const CANDLE_MAX = 27000;
// w : ce qui reste de cire, de 1 à 0. Blanc, puis orange, puis rouge : dans le rouge, elle peut s’éteindre à tout moment
const candleHTML = (st, w = 1) => `<div class="candle seg ${st === 'smoke' ? 'off smoke' : st}" id="candle" style="--w:${w.toFixed(3)}"><i class="halo"></i><b class="smk"></b><b class="smk"></b><b class="smk"></b>
  <span class="fl"><i class="im i-flamme"></i></span>
  <span class="wax i-cire"></span><span class="dish i-pied"></span></div>`;

// ---------- cartes : un décor marin par poisson, dessiné pour La Criée
const hsCard = (k, w = 130, id = '', nac = false) => { const f = F[k], big = w >= 100, ho = big && (f.r >= 4 || nac);
  return `<div class="cd r${f.r} ${nac ? 'nac' : ''} ${ho ? 'idle' : ''} ${w < 100 ? 'mini2' : w < 120 ? 'sm2' : ''}" ${id ? `id="${id}"` : ''} style="--w:${w}px"><span class="cbg"><span class="win"></span></span>
  ${ho ? '<span class="ho"></span>' : ''}<span class="art">${fishArt(k, w < 58, w >= 84)}</span><span class="tag"><b>${f.v}</b></span>
  <span class="pl"><span class="cname"${f.n.length > 10 ? ` style="--ns:${(10.2 / f.n.length).toFixed(2)}"` : ''}>${f.n}</span><span class="bu">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= f.r ? 'on' : ''}"></i>`).join('')}</span></span></div>`; };
// la carte en grand suit le doigt
document.addEventListener('pointermove', e => {
  const t = e.target.closest && e.target.closest('.tilt'); if (!t) return;
  const c = t.querySelector('.cd'), r = t.getBoundingClientRect(), x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), y = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
  c.classList.remove('idle'); c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%'); c.style.setProperty('--ry', (x - .5) * 34 + 'deg'); c.style.setProperty('--rx', (.5 - y) * 26 + 'deg');
});
const crateSVG = () => '<i class="im i-caisse0"></i>';
const CLOVER = '<svg class="luck" viewBox="0 0 32 32" aria-hidden="true"><g stroke="#101A33" stroke-width="2.4" fill="#37D26C"><path d="M16 17c-2 6-1 9 2 12" fill="none" stroke="#101A33" stroke-width="5"/><circle cx="11" cy="10" r="6"/><circle cx="21" cy="10" r="6"/><circle cx="11" cy="19" r="6"/><circle cx="21" cy="19" r="6"/></g><circle cx="16" cy="14.500" r="5" fill="#37D26C"/></svg>';
const numHTML = n => n ? `<i class="im cn i-n${n}"></i>` : '';
async function pickCrate(n) { // rend la place de la caisse choisie dans la pioche ; chaque caisse garde son numéro toute la partie
  const real = G && !G.train, luck = +ls('lc_luck') || 0, c = 3, left = real ? FISH.map(f => [f, G.deck.filter(k => k === f.k).length]) : [];
  const cell = real ? Array.from({ length: G.num.length + Object.keys(G.open).length }, (_, i) => i + 1) : [7, 13, 3].slice(0, n);
  $('#fx').innerHTML = `<div class="fx kx pickall"><h1>Quel numéro\u00a0?</h1>${real && G.num.includes(luck) ? `<p class="lucky">Le ${luck} t’a déjà porté chance</p>` : ''}<div class="crates ${cell.length > 3 ? 'many' : ''}" id="crates">${cell.map((q, i) => real && G.open[q] ? `<span class="gone" aria-label="Caisse ${q} déjà ouverte">${fishArt(G.open[q], true)}</span>` : `<button class="crate" data-k="c${q}" aria-label="Caisse numéro ${q}" style="animation-delay:${i * .03}s">${crateSVG()}${numHTML(q)}${real && G.peek && G.peek[q] ? `<span class="pkf">${fishArt(G.deck[G.num.indexOf(q)], true)}</span>` : ''}${q === luck && real ? CLOVER : ''}</button>`).join('')}</div>
    ${left.length ? `<div class="left5"><b>Encore dedans</b><div>${left.map(([f, q]) => `<span class="l5 r${f.r} ${q ? '' : 'no'}" aria-label="${f.n} : ${q}">${fishArt(f.k, true)}<em>${q}</em></span>`).join('')}</div></div>` : ''}</div>`;
  let i = -1; while (i < 0) { const k = await ask(); if (/^c\d+$/.test(k)) i = +k.slice(1); }
  play('knock'); vib(20);
  $('#crates').classList.add('done'); const e = document.querySelector(`.crate[data-k="c${i}"]`); if (e) e.classList.add('sel');
  await sleep(320); return real ? G.num.indexOf(i) : i;
}
function spray(r, nac) {
  const box = $('#sbox'); if (!box || REDUCE()) return;
  const cols = nac ? ['#fff', '#BFE9FF', '#FFC9EC', '#C9FFE8'] : [[], ['#9FB0BC'], ['#7BE3A7', '#CFFCE4'], ['#F2A469', '#FFE39A'], ['#C8A2FF', '#8CF7F0', '#FF8FD4'], ['#FFD24A', '#FF9A1F', '#FFF6D0']][r];
  for (let i = 0, n = [0, 5, 14, 22, 34, 56][r] + (nac ? 20 : 0); i < n; i++) {
    const s = document.createElement('i'), z = 6 + Math.random() * 12, a = Math.random() * 6.283, d = 110 + Math.random() * (90 + r * 28);
    s.className = 'pt'; s.style.width = s.style.height = z + 'px'; s.style.background = rnd(cols); box.appendChild(s);
    const x = Math.cos(a) * d, y = Math.sin(a) * d;
    s.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 }, { transform: `translate(${x}px,${y}px) scale(1) rotate(135deg)`, opacity: 1, offset: .6 }, { transform: `translate(${x * 1.1}px,${y + 90}px) scale(.5) rotate(200deg)`, opacity: 0 }],
      { duration: (700 + Math.random() * 700) / SPD, easing: 'cubic-bezier(.15,.7,.4,1)', fill: 'both' }).onfinish = () => s.remove();
  }
}
function showCard(k) {
  if (!G) return albumCard2(k);
  const f = F[k]; let hm = 0; modal(`<div class="tilt">${hsCard(k, innerHeight < 620 ? 145 : 210)}</div><p><b>${RNAME[f.r]}</b> · ${f.t}</p><p>Tu en as <b>${cnt(ME(), k)} sur ${SET}</b>. La famille vaut <b>${fmt(f.v)}</b> et te fait gagner la carte.</p><button class="b bi" data-k="close">Fermer</button>`);
  const tl = document.querySelector('#modal .tilt'); if (tl) tl.onclick = () => { hm = hm % 3 + 1; mood(hm, '#modal .tilt'); play(['', 'got', 'miss', 'out'][hm], .5); vib(12); };
}
function albumCard2(k) { // depuis l'accueil : une carte à gagner dans la prochaine partie
  const f = F[k], n = alb()[k] || 0; modal(`<div class="tilt">${hsCard(k, innerHeight < 620 ? 145 : 210, '', albLv(n) === 3)}</div>${n ? stars(n) : ''}<p><b>${RNAME[f.r]}</b> · ${f.t}</p><p>${n ? `Tu l’as <b>${n} fois</b>.` : '<b>Pas encore dans ton album.</b>'} Réunis-en 3 en partie pour la gagner.</p><button class="b bi" data-k="close">Fermer</button>`);
}
const enjeu = () => G && (G.defi || G.mise);
function quitAsk() { modal(`<h2>Pause</h2><button class="b bo" data-k="close">Continuer</button><button class="b bi" data-k="sound">Sons</button><button class="b batk" data-k="${enjeu() ? 'quit2' : 'quityes'}">Quitter</button>`); }
function quitSur() { play('miss', .4); modal(`<h2>Quitter la partie\u00a0?</h2><p class="perd">${G.defi ? 'Ton essai du jour sera perdu.' : `Tu perds tes ${perle(G.mise)}`}</p><button class="b bo" data-k="close">Rester</button><button class="b bi" data-k="quityes">Quitter</button>`); }
addEventListener('popstate', () => { if (!G) return; retour(); if ($('#modal').firstChild) return; enjeu() ? quitSur() : quitAsk(); }); // le bouton « retour » du téléphone
const retour = () => { try { history.pushState({ jeu: 1 }, ''); } catch (e) {} };
async function tip(key, title, text) {
  if (G && G.first) return;
  if (ls('lc_tip3_' + key)) return;
  modal(`<h2>${title}</h2><p>${text}</p><button class="b bo" data-k="tipok">OK</button>`, false);
  await new Promise(r => { const b = $('#modal .b'), iv = setInterval(() => { if (!b.isConnected) { clearInterval(iv); r(); } }, 200); b.onclick = e => { e.stopPropagation(); clearInterval(iv); play('tap'); r(); }; }); ls('lc_tip3_' + key, '1'); closeModal(); // sa propre écoute : une surenchère au même instant ne peut plus la bloquer
}

// ---------- chargement au lancement
async function boot() {
  $('#app').innerHTML = `<div class="load"><div class="logo">${ART.logo}</div><div class="lbar" style="--d:.6s"><i></i></div><div class="ltip">Ouverture de la criée…</div></div>`;
  wakeAudio(); await Promise.all([sleep(700), GOK]);
  if ((SOUND || AMB) && AC && AC.state !== 'running') {
    $('.lbar').remove(); $('.ltip').outerHTML = '<div class="gate">Touche l’écran pour embarquer</div>';
    await new Promise(r => { const go = e => { if (HAP && HAP.contains(e.target)) return; document.removeEventListener('click', go, true); wakeAudio(); r(); }; document.addEventListener('click', go, true); $('.load').style.minHeight = '100dvh'; });
  }
  ls('lc_tuto4', '1'); home();
}
async function askName(again) {
  closeModal(); stage(true); room();
  $('#app').innerHTML = `<div class="load" style="justify-content:flex-start;padding-top:30px">${av('fermier', 96)}
    <h1 style="font-size:2rem">${again ? 'Change de pseudo' : 'Choisis ton pseudo'}</h1>
    <p class="ltip">C’est le nom que verront tes adversaires à la table.</p>
    <input id="pseudo" class="pseudo" maxlength="14" autocomplete="nickname" placeholder="Ex. : Hadrien_29" value="${again ? (ls('lc_name') || '').replace(/"/g, '') : ''}">
    <p class="warn" id="perr" style="min-height:20px"></p>
    <button class="b bo" data-k="savename" style="max-width:340px">${again ? 'Enregistrer' : 'C’est parti\u00a0!'}</button>
    ${again ? '<button class="link" data-k="back">Annuler</button>' : ''}</div>`;
  const inp = $('#pseudo'); setTimeout(() => inp.focus(), 100);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter' && PICK) { const r = PICK; PICK = null; r('savename'); } });
  for (;;) {
    const k = await ask();
    if (k === 'back') { stage(false); return again ? lookEdit() : home(); }
    const v = (inp.value || '').trim().replace(/[<>&"]/g, '');
    if (v.length < 2) { $('#perr').textContent = 'Au moins 2 caractères.'; continue; }
    ls('lc_name', v.slice(0, 14)); stage(false); return again ? lookEdit() : startPlay();
  }
}

// ---------- accueil
const PEN = n => `<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="#101A33"><path d="M4 16.5V20h3.5L18.6 8.9l-3.5-3.5zM20.7 6.8a1.2 1.2 0 0 0 0-1.7l-1.8-1.8a1.2 1.2 0 0 0-1.7 0L15.9 4.6l3.5 3.5z"/></svg>`;
// ---------- le voyage : 3 coupes, on bat le patron, nouveau port. Les coupes ne se perdent jamais.
const TRO = () => Math.max(0, +ls('lc_tro') || 0), PORTS = [['Le Ponton', 0], ['La Crique', 100], ['Le Vieux-Port', 250], ['Le Marché de Nuit', 450], ['La Banquise', 700], ['La Criée d’Or', 1000]]; // les trophées restent cachés : ils règlent la force des adversaires
const NC = 3, isF = n => /Rosa|Luna/.test(n);
const CP = () => { let v = ls('lc_cp'); if (v === null || v === undefined || v === '') { const p = PORT(), n = PORTS[p + 1]; v = n ? Math.max(0, Math.min(NC, Math.floor((TRO() - PORTS[p][1]) / (n[1] - PORTS[p][1]) * NC))) : 0; ls('lc_cp', v); } return Math.max(0, Math.min(NC, +v || 0)); };
const cups = (n, neu = 0) => `<span class="cps">${Array.from({ length: NC }, (_, i) => `<i class="im i-coupe ${i < n ? '' : 'vide'} ${i < n && i >= n - neu ? 'neuf' : ''}"></i>`).join('')}</span>`;
const PATRONS = [['Gaston', 'L:4.0.1.0.1.0.0.0.1.0.0'], ['Rosa', 'L:8.4.4.1.6.0.1.4.5.0.4'], ['Barbarin', 'L:3.5.0.0.1.1.0.0.6.0.0'], ['Luna', 'L:7.4.3.4.6.0.7.7.0.0.5'], ['Boris', 'L:0.3.3.0.3.9.0.5.7.0.0']];
const VED = [['chat', 'mouton', 'cochon'], ['crevette', 'oursin', 'homard'], ['sardine', 'huitre', 'ane'], ['huitre', 'fugu', 'bt0'], ['sardine', 'homard', 'narval'], ['cochon', 'cheval', 'bt1']]; // poissons qu'on y croise plus souvent
const portOf = t => PORTS.filter(p => t >= p[1]).length - 1;
const PORT = () => { let v = ls('lc_port'); if (v === null || v === undefined || v === '') { v = Math.max(0, portOf(TRO()) - 1); ls('lc_port', v); } return Math.max(0, Math.min(PORTS.length - 1, +v || 0)); };
// ---------- les skills : un par île à partir de la deuxième, on en emporte un par partie
const SKI = {
  harp: { at: 1, n: 'Harponneur', p: l => `${l}\u00a0harpon${l > 1 ? 's' : ''} de plus au départ.`, d: '<path d="M22 78L66 34" stroke="#1B1430" stroke-width="16" stroke-linecap="round"/><path d="M22 78L66 34" stroke="#C98243" stroke-width="7" stroke-linecap="round"/><path d="M56 20L88 12L80 44L70 38L62 30Z" fill="#DCE8F4" stroke="#1B1430" stroke-width="6" stroke-linejoin="round"/><path d="M20 26H44M32 14V38" stroke="#1B1430" stroke-width="15" stroke-linecap="round"/><path d="M20 26H44M32 14V38" stroke="#46D97F" stroke-width="7" stroke-linecap="round"/>' },
  puff: { at: 2, n: 'Grand souffle', p: l => `Tu souffles la bougie ${l + 1}\u00a0fois par partie.`, d: '<path d="M10 36H58Q74 36 74 22Q74 10 62 10Q52 10 50 20M10 54H76Q92 54 92 70Q92 84 78 84Q66 84 64 72M10 72H42Q52 72 52 82Q52 92 42 92" fill="none" stroke="#1B1430" stroke-width="16" stroke-linecap="round"/><path d="M10 36H58Q74 36 74 22Q74 10 62 10Q52 10 50 20M10 54H76Q92 54 92 70Q92 84 78 84Q66 84 64 72M10 72H42Q52 72 52 82Q52 92 42 92" fill="none" stroke="#8FD8FF" stroke-width="7" stroke-linecap="round"/>' },
  purse: { at: 3, n: 'Bonne bourse', p: l => `${l * 50} de plus au départ.`, d: '<path d="M36 30Q8 52 12 74Q16 92 50 92Q84 92 88 74Q92 52 64 30Z" fill="#C98243" stroke="#1B1430" stroke-width="6" stroke-linejoin="round"/><path d="M34 30L24 10L42 16L50 6L58 16L76 10L66 30Z" fill="#E0A05A" stroke="#1B1430" stroke-width="6" stroke-linejoin="round"/><circle cx="50" cy="62" r="17" fill="#FFC928" stroke="#1B1430" stroke-width="5"/><path d="M50 53V71M41 62H59" stroke="#1B1430" stroke-width="5" stroke-linecap="round"/>' },
  flair: { at: 4, n: 'Flair', p: l => `Tu vois ${l > 1 ? l + '\u00a0caisses' : 'une caisse'} dès le début.`, d: '<path d="M6 50Q50 4 94 50Q50 96 6 50Z" fill="#fff" stroke="#1B1430" stroke-width="7" stroke-linejoin="round"/><circle cx="50" cy="50" r="19" fill="#2E8BF0" stroke="#1B1430" stroke-width="6"/><circle cx="50" cy="50" r="8" fill="#1B1430"/><circle cx="57" cy="43" r="5" fill="#fff"/>' },
  assur: { at: 5, n: 'Assurance', p: l => l > 1 ? 'Dernier\u00a0? Tu récupères ta mise.' : 'Dernier\u00a0? Tu récupères la moitié de ta mise.', d: '<circle cx="50" cy="50" r="32" fill="none" stroke="#1B1430" stroke-width="30"/><circle cx="50" cy="50" r="32" fill="none" stroke="#fff" stroke-width="18"/><circle cx="50" cy="50" r="32" fill="none" stroke="#F2453C" stroke-width="18" stroke-dasharray="25.1 25.1"/>' }
}, SKK = Object.keys(SKI);
const skO = () => { try { return JSON.parse(ls('lc_skl')) || {}; } catch (e) { return {}; } }, skLv = k => SKI[k] && PORT() >= SKI[k].at ? Math.max(1, Math.min(2, skO()[k] || 1)) : 0;
const skNow = () => { const k = ls('lc_sk'); return skLv(k) ? k : SKK.filter(skLv).pop() || ''; }, skIco = k => `<span class="skg"><svg viewBox="0 0 100 100">${SKI[k].d}</svg></span>`;
const ileAtt = i => ATK.find(k => i && ATT[k].at === i), ileSk = i => SKK.find(k => SKI[k].at === i), ileDon = i => i ? `${aIco(ileAtt(i))}${ATT[ileAtt(i)].n} · ${skIco(ileSk(i))}${SKI[ileSk(i)].n}` : `${aIco('gull')}Mouette · ${aIco('ink')}Poulpe`;
// ---------- les perles : chacun mise, le pot est partagé selon la place. À sec, on revient le lendemain.
const MISE = [50, 100, 250, 500, 1000, 2500], PART = [.6, .3, .1, 0], PJS = [200, 250, 350, 500, 800, 1200], TAXE = [0, 3, 6, 9, 12, 15]; // le port garde une part des gains, plus grosse sur les grandes îles
const PJO = () => PJS[PORT()], PER = () => { let v = ls('lc_per'); if (v === null || v === undefined || v === '') { v = Math.max(500, 2 * MISE[PORT()]); ls('lc_per', v); } return Math.max(0, +v || 0); }, perAdd = n => { const v = Math.max(0, PER() + n); ls('lc_per', v); return v; };
const perle = n => `<span class="pl1"><i class="im i-perle"></i>${n === undefined ? '' : fmt(n)}</span>`;
const ILE = () => { const v = ls('lc_ile'), p = PORT(); return v === null || v === undefined || v === '' ? p : Math.max(0, Math.min(p, +v || 0)); }; // l'île choisie, parmi celles qui sont ouvertes
const minuit = () => { const a = new Date(), b = new Date(a.getFullYear(), a.getMonth(), a.getDate() + 1), m = Math.ceil((b - a) / 6e4); return m >= 60 ? `${Math.floor(m / 60)}\u00a0h ${String(m % 60).padStart(2, '0')}` : `${m}\u00a0min`; };
const ileBas = () => { let j = -1; MISE.forEach((m, i) => { if (i <= ILE() && m <= PER()) j = i; }); return j; }; // la plus grande île qu'on peut encore payer
const ileRet = () => { const r = ls('lc_iret'); if (r && PER() >= MISE[+r]) { ls('lc_ile', r); ls('lc_iret', ''); ls('lc_next', ''); } }; // les perles sont revenues : on retourne sur son île
function tropCher() {
  home(); const x = ILE(), j = ileBas(), d = dayReady(); play('miss', .5);
  modal(`<h2>Mise trop chère</h2><p>${PORTS[x][0]}\u00a0: <b>${fmt(MISE[x])}\u00a0perles</b>.<br>Tu en as <b>${fmt(PER())}</b>.</p>${d ? `<button class="b bo col" data-k="day">Caisse du jour<span class="nvo">+${perle(PJO())}</span></button>` : ''}<button class="b ${d ? 'bi' : 'bo'} col" data-k="bas">Jouer\u00a0: ${PORTS[j][0]}<span class="nvo">mise ${perle(MISE[j])}</span></button><button class="link" data-k="close">Plus tard</button>`);
}
function demain() { // plus de quoi miser
  home(); const d = dayReady(); play('miss', .5);
  modal(`<h2>Plus de perles\u00a0!</h2><i class="im i-perle dem"></i><p>${d ? `Ouvre ta caisse du jour\u00a0: <b>${PJO()} perles</b> t’attendent.` : `Reviens <b>demain</b>\u00a0: ${PJO()} perles t’attendront.<br>Plus que <b>${minuit()}</b>.`}</p>${d ? '<button class="b bo" data-k="day">Ouvrir ma caisse</button>' : ''}<button class="b bi" data-k="close">${d ? 'Plus tard' : 'À demain\u00a0!'}</button>`);
}
const bossNow = () => { const p = PORT(); return p < PATRONS.length && ILE() === p && CP() >= NC && (NIV() > 3) ? { id: 'patron', name: PATRONS[p][0], av: PATRONS[p][1], style: 'maline', lv: 9, boss: 1 } : null; };
const SKYS = (() => { // un ciel par île : de grandes formes, aucun détail
  const vag = (y, c) => `<path d="M-20 ${y}q30-16 60 0t60 0t60 0t60 0t60 0t60 0t60 0V700H-20Z" fill="${c}"/>`, ray = o => `<g fill="#fff" opacity="${o}">` + [[-200, -300, -20, -420], [120, -500, 280, -500], [460, -420, 640, -240], [760, -40, 800, 180], [-340, 640, -420, 420], [-420, 160, -380, -60]].map(q => `<path d="M180 230L${q[0]} ${q[1]}L${q[2]} ${q[3]}Z"/>`).join('') + '</g>';
  const nu = (c, o) => `<g fill="${c}" opacity="${o}"><path d="M14 160q14-26 40-14q18-24 44 0q24-6 28 14z"/><path d="M240 128q12-22 34-12q18-20 40 2q20-4 24 10z"/></g>`, et = '<g fill="#FFF6C8">' + [[24, 150, 2.6], [66, 118, 1.8], [112, 170, 2.2], [150, 104, 1.6], [232, 112, 2.4], [292, 150, 1.8], [336, 118, 2.6], [320, 196, 1.8], [44, 206, 1.8], [96, 60, 2], [210, 40, 2], [300, 60, 2]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}"/>`).join('') + '</g>';
  const g = (a, b, c, mid, m) => `<svg viewBox="0 0 360 686" preserveAspectRatio="xMidYMin slice" width="100%" height="100%"><defs><linearGradient id="skg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><rect width="360" height="276" fill="url(#skg)"/>${mid}<rect y="272" width="360" height="414" fill="${m[1]}"/>${vag(250, m[1])}${vag(330, m[2])}${vag(420, m[3])}</svg>`;
  const sol = c => `<circle cx="180" cy="232" r="96" fill="${c}"/>`;
  return [
    g('#5B3FA8', '#E8688A', '#FFB45E', ray(.1) + sol('#FFD97A') + nu('#fff', .28), ['#2457B8', '#3A78DA', '#2E68C8', '#1F4FA8']),
    g('#1F9FE0', '#5CCBF0', '#BFF3F0', ray(.12) + sol('#FFF3B0') + nu('#fff', .7), ['#0F8FA6', '#2CC4C4', '#17A9B5', '#0E7E98']),
    g('#5A6FC0', '#B79AD8', '#FFD0C0', ray(.1) + sol('#FFE9C8') + nu('#fff', .4), ['#355FA8', '#6E93D6', '#4B78C2', '#2E5798']),
    g('#0C1240', '#2B2C80', '#5B4AA6', et + sol('#FFF0B8') + '<g fill="#F3DC92"><circle cx="150" cy="206" r="13"/><circle cx="212" cy="190" r="9"/></g>', ['#1B2468', '#3A44A0', '#2A3286', '#161D58']),
    g('#173A6E', '#2F7FA8', '#BFEFF6', '<path d="M-10 150Q90 60 190 130T370 90V150Q290 190 190 190T-10 220Z" fill="#6FF0C0" opacity=".55"/><path d="M-10 90Q100 20 200 70T370 30V70Q280 120 200 120T-10 150Z" fill="#A98BFF" opacity=".45"/>' + sol('#F4FDFF'), ['#2B78AE', '#9BDCF2', '#5FB4DC', '#24699C']),
    g('#D9780F', '#FFB92E', '#FFE58A', ray(.22) + sol('#FFF6C0') + nu('#fff', .5), ['#1F6FA8', '#F5C95A', '#3C93C4', '#195C90']),
    g('#8E6BE0', '#F0A8DC', '#FFE3F4', ray(.2) + sol('#fff') + nu('#fff', .6), ['#6B5AC8', '#D9C2FF', '#9C86E6', '#5646B0'])];
})();
const putSky = n => { const e = document.querySelector('#hall .sky'); if (e && e.dataset.n !== '' + n) { e.dataset.n = n; e.innerHTML = SKYS[n] || SKYS[0]; } };
const putPort = () => { const p = ILE(), c = document.body.classList, sa = ls('lc_salle') === '1' && hasRare(144); DECOR(p); if (sa) DECOR(6); putSky(sa ? 6 : p); c.toggle('salon', sa); if (!c.contains('po' + p)) { for (let i = 0; i < 6; i++) c.toggle('po' + i, i === p); } };
const TODAY = (d = 0) => { const x = new Date(); x.setDate(x.getDate() + d); return `${x.getFullYear()}-${x.getMonth() + 1}-${x.getDate()}`; }, dayReady = () => ls('lc_day') !== TODAY();
const vedHTML = i => `<span class="pved">${VED[i].map(k => fishArt(k, true)).join('')}</span>`;
// la règle, en trois images
const voyHTML = () => { const p = PORT(), q = Math.min(p, PATRONS.length - 1), n = CP(), b = PATRONS[q]; DECOR(q + 1); return `<div class="voy"><span class="${n < NC ? 'on' : ''}"><i class="vb">${cups(n)}</i>Gagne 3\u00a0coupes</span><b>➜</b><span class="${n >= NC ? 'on' : ''}"><i class="vb">${av(b[1], 64)}</i>Bats ${b[0]}</span><b>➜</b><span><i class="vb"><i class="pth p${q + 1}"></i></i>Nouveau port</span></div>`; };
const nextTxt = () => { const p = PORT(), n = NC - CP(); return ILE() < p ? 'Les coupes se gagnent sur ta dernière île' : p >= PATRONS.length ? 'Tu as fini le voyage\u00a0!' : n <= 0 ? `Tu peux défier <b>${PATRONS[p][0]}</b>\u00a0!` : `<b>${plural(n, 'coupe')}</b> avant ${PATRONS[p][0]}`; };
const LOCK = '<svg width="24" height="28" viewBox="0 0 24 28"><path d="M6 13V9a6 6 0 0 1 12 0v4" fill="none" stroke="#fff" stroke-width="3.6"/><rect x="2" y="12" width="20" height="15" rx="4" fill="#fff"/></svg>';
function troSheet() {
  const a = PORT(), x = ILE(), row = i => { DECOR(i); const o = i <= a, t = o ? 'button' : 'div', non = o && PER() < MISE[i]; return `<${t} class="prow ${i === x ? 'ici' : o ? 'fait' : i === a + 1 ? 'loin suiv' : 'loin'} ${non ? 'non' : ''}" ${o ? `data-k="ile-${i}"` : ''}><i class="pth p${i}"></i><div class="pin"><b>${o ? '' : LOCK}${PORTS[i][0]}</b><small>${non ? 'Pas assez de perles pour miser' : i > a + 1 ? `Après ${PORTS[i - 1][0].replace(/^Le /, 'le ').replace(/^La /, 'la ')}` : ileDon(i)}</small></div><span class="ms"><i>mise</i>${perle(MISE[i])}</span></${t}>`; };
  modal(`<h2>Les îles</h2>${a < PATRONS.length ? `<p class="ptip"><b>Pour ouvrir ${PORTS[a + 1][0].replace(/^Le /, 'le ').replace(/^La /, 'la ')}\u00a0:</b></p><div class="etp"><div class="${CP() >= NC ? 'ok' : ''}"><em>${CP() >= NC ? '✓' : 1}</em><span><b>Gagne 3\u00a0coupes</b><small class="nw">1er\u00a0+2, 2e\u00a0+1</small></span><span>${cups(CP())}</span></div><div><em>2</em><span><b>Bats ${PATRONS[a][0]}</b><small>${CP() >= NC ? 'Touche «\u00a0Défier\u00a0» sur l’accueil' : `Il t’attend après la 3e\u00a0coupe`.replace('Il', /Rosa|Luna/.test(PATRONS[a][0]) ? 'Elle' : 'Il')}</small></span>${av(PATRONS[a][1], 40)}</div></div>${x < a ? `<p class="ptip"><small>Les coupes se gagnent sur ${PORTS[a][0].replace(/^Le /, 'le ').replace(/^La /, 'la ')}.</small></p>` : ''}` : '<p class="ptip">Tu as battu tous les patrons\u00a0!</p>'}<div class="pmap">${PORTS.map((_, i) => row(i)).join('')}</div>${TAXE[x] ? `<p class="ptip"><small>Ici, le port garde ${TAXE[x]}\u00a0% des gains.</small></p>` : ''}<button class="b bi" data-k="close">Fermer</button>`);
  const m = $('#modal .pmap'), e = m && m.querySelector('.ici'); if (e) m.scrollTop = Math.max(0, e.offsetTop - m.offsetTop - 60);
}
function troEnd(place, boss) { // appelé une fois par partie
  const t = TRO(), w = place === 0 ? (+ls('lc_win') || 0) + 1 : 0; let d = [30, 10, -8, -16][place] + (w > 1 ? Math.min(15, 5 * (w - 1)) : 0); if (boss) d = Math.max(0, d); const n = Math.max(0, t + d); ls('lc_win', w); ls('lc_tro', n);
  const c = CP(), k = boss || PORT() >= PATRONS.length || ILE() < PORT() ? c : Math.min(NC, c + [2, 1, 0, 0][place]); ls('lc_cp', k); return { d: n - t, n, w, c: k - c, boss: !!boss };
}
const sayBoss = () => { const p = PORT(); play('horn', .8, .9); vib([40, 40, 80]); return say(`<div class="tidebig">${PATRONS[p][0]}</div><div class="bossav">${av(PATRONS[p][1], 104)}</div>${center(`Le patron de l’île. Niveau ${p + 1}\u00a0: ${200 + 100 + 50 * p} au départ et ${3 + Math.floor(p / 2)}\u00a0harpons.<br><b>Finis devant ${PATRONS[p][0] === 'Rosa' || PATRONS[p][0] === 'Luna' ? 'elle' : 'lui'}\u00a0!</b>`)}`.replace('Le patron', /Rosa|Luna/.test(PATRONS[p][0]) ? 'La patronne' : 'Le patron'), 3400); };
// le patron est battu : on découvre le nouveau port et un accessoire
const portGain = () => { const n = PORT() + 1; ls('lc_port', n); ls('lc_cp', 0); ls('lc_ile', n); ls('lc_iret', ''); ls('lc_next', ''); perAdd(2 * MISE[n]); ls('lc_sk', ileSk(n)); malAdd(ileAtt(n), LOT); attPut(ileAtt(n)); ls('lc_fetei', n); return n; };
let PUP = null;
function portUp() { // montre l'île qui vient de s'ouvrir, une seule fois ; rend la main quand on part
  const n = +ls('lc_fetei') || 0; if (!n || n !== PORT()) return Promise.resolve(); if (!PUP) { PUP = {}; PUP.p = new Promise(r => { PUP.ok = r; }); } if ($('#fx').firstChild) return PUP.p; DECOR(n);
  $('#fx').innerHTML = `<div class="fx gfx open pup"><div class="rays r5 on"></div><h1>Nouvelle île\u00a0!</h1><div class="pcar"><i class="pth p${n}"></i><b>${PORTS[n][0]}</b></div><div class="pgot g3"><span><small>Attaque</small>${aIco(ileAtt(n))}<b>${ATT[ileAtt(n)].n} ×${LOT}</b></span><span><small>Skill</small>${skIco(ileSk(n))}<b>${SKI[ileSk(n)].n}</b></span><span><small>Cadeau</small><i class="im i-perle"></i><b>${fmt(2 * MISE[n])}</b></span></div><button class="b bo" id="pok">En route\u00a0!</button></div>`;
  play('rev5', .9); play('win', .7, 1, { delay: .3 }); vib([40, 40, 80, 40, 120]); burst(innerWidth / 2, innerHeight * .4, 50, 1.6);
  $('#pok').onclick = e => { e.stopPropagation(); play('tap'); ls('lc_fetei', ''); const q = PUP; PUP = null; if (q) setTimeout(q.ok, 0); $('#fx').innerHTML = ''; putPort(); const b = $('#app [data-k="again"]'); if (b) b.textContent = 'Rejouer'; }; return PUP.p;
}
// petites réactions des adversaires
function emo(p, list, d = 300) { if (!p || !p.bot || !G || Math.random() < .3) return; const g = G; setTimeout(() => { const s = G === g && seatEl(p); if (!s || voling() || document.querySelector('.kx')) return; document.querySelectorAll('.emo').forEach(e => e.remove()); const r = s.getBoundingClientRect(), e = document.createElement('div'); e.className = 'emo'; e.textContent = rnd(list); e.style.left = Math.max(60, Math.min(innerWidth - 60, r.left + r.width / 2)) + 'px'; e.style.top = r.top + r.height * .56 + 'px'; document.body.appendChild(e); setTimeout(() => e.remove(), 2100); }, d / SPD); }
const EMO = { win: ['À moi\u00a0!', 'Haha\u00a0!', 'Merci bien', 'Yes\u00a0!'], hurt: ['Hé\u00a0!!', 'Ma carte\u00a0!', 'Oh non…', 'Grrr'], miss: ['Raté\u00a0!', 'Presque…', 'Mince\u00a0!'], pay: ['Aïe, cher', 'Ça pique…', 'Bon…'] };
// la visite de l'accueil : une fois, après la 2e partie (et à la fin du tutoriel revu par « ? »)
const MALLE = () => `<svg viewBox="0 0 100 100"><path d="M10 46V30Q10 12 30 12H70Q90 12 90 30V46Z" fill="#E0A05A" stroke="${ZO}" stroke-width="6" stroke-linejoin="round"/><path d="M10 46H90V84Q90 90 84 90H16Q10 90 10 84Z" fill="#C97A36" stroke="${ZO}" stroke-width="6" stroke-linejoin="round"/><path d="M26 13V89M74 13V89" stroke="${ZO}" stroke-width="13"/><path d="M26 15V87M74 15V87" stroke="#FFC928" stroke-width="5"/><rect x="39" y="37" width="22" height="24" rx="6" fill="#FFC928" stroke="${ZO}" stroke-width="5"/><path d="M50 46V53" stroke="${ZO}" stroke-width="6" stroke-linecap="round"/></svg>`;
async function homeTour() {
  const libre = () => $('.home') && !G && !$('#modal').firstChild && !$('#fx').firstChild, vu = () => (ls('lc_hv') || '').split(','), anc = ls('lc_acc') || ls('lc_niv') === '4';
  if (!games() || NIV() < 4 || !libre()) return; const h = HB(), neuf = !vu().includes('per');
  const L = [['per', '.home .tch.per', 'Tes perles', anc ? 'Touche-les pour <b>acheter des attaques</b>. La malle est maintenant ici.' : 'Tu en mises à chaque partie. Touche-les pour <b>acheter des attaques</b>.', 1],
    ['tro', '.home .stepc[data-k="tro"]', 'Îles', 'Gagne 3\u00a0coupes, bats le patron\u00a0: <b>une nouvelle île s’ouvre</b>.', h.includes('tro') && !anc],
    ['gifts', '.home .stepc[data-k="gifts"]', 'Cadeaux', `Chaque jour, une caisse avec <b>${PJO()}\u00a0perles</b>.`, h.includes('gifts') && !anc],
    ['hero', '.home .hero', 'Ton marin', '<b>Touche-le pour l’habiller.</b>', h.includes('gifts') && !anc],
    ['defi', '.home .stepc[data-k="defi"]', 'Défi du jour', 'Une partie par jour, <b>les mêmes caisses pour tout le monde</b>.', h.includes('defi') && !anc]];
  if (NEUF[4]) ls('lc_nivu', '4');
  for (const [k, sel, t, x, on] of L) { if (!on || vu().includes(k)) continue; if (!libre()) return; ls('lc_hv', [...vu().filter(Boolean), k].join(',')); await spot(sel, t, x, { btn: 'Compris', quit: () => {} }); }
  if (h.length > 1 && !ls('lc_acc')) ls('lc_acc', '1');
  if (neuf && !anc && libre() && window.installer) window.installer();
}
// les boutons du bas arrivent un par un : Îles après la 2e partie, Cadeaux après la 3e (défi du jour retiré pour l'instant : remettre 'defi' dans la liste)
const HB = () => { const n = ls('lc_niv') === '4' ? 9 : games(); return ['gifts', 'tro'].filter(k => n >= { tro: 2, gifts: 3 }[k]); };
function home() {
  HURRY = 1; lecOff(); unfete(); clearFx(); closeModal(); PICK = null; $('#fx').innerHTML = ''; ileRet();
  const best = +ls('lc_best2') || 0, xp = XP(), tro = TRO();
  stage(false); putPort(); const bs = bossNow(), nx = PORTS[PORT() + 1]; if (sceneSnd !== 'port') setAmb('port');
  $('#app').innerHTML = `<div class="home" style="display:contents"><div style="display:flex;align-items:center;justify-content:space-between">
      <span class="hd1 ${NIV() < 4 ? 'cache' : ''}"><button class="tch per" data-k="shop" aria-label="${PER()} perles"><i class="im i-perle"></i>${fmt(PER())}<s class="plus">+</s></button></span>
      <span class="hd2"><button class="ic" data-k="rules" aria-label="Aide et réglages">?</button></span></div>
    <button class="logo" data-k="logo" aria-label="La Criée">${ART.logo}</button>
    <div class="hrow">${NIV() > 3 ? `<button class="hero" data-k="look" aria-label="Habiller mon marin"><span class="bd">${layersEy(LOOK())}</span><u>${PEN(16)}</u></button>` : `<div class="hero fige"><span class="bd">${layersEy(LOOK())}</span></div>`}</div>
    <div class="sp"></div>
    <button class="b bo col ${bs ? 'def' : ''}" data-k="play" style="min-height:76px;font-size:${bs ? 1.42 : 2}rem">${bs ? `Défier ${bs.name}` : 'Jouer'}${NIV() > 3 ? `<span class="nvo">${PORTS[ILE()][0]} · mise ${perle(MISE[ILE()])}</span>` : ''}</button>
    ${NIV() < 4 ? (games() ? '<div style="height:14px"></div>' : '<button class="link dja" data-k="deja">J’ai déjà joué : passer le tuto</button>') : `<div class="tt ${['', 't1', 't2', ''][HB().length]}">${HB().map(k => ({gifts: `<button class="stepc" data-k="gifts"><i class="im i-caisse"></i>Cadeaux${dayReady() && ls('lc_tuto4') ? '<em>1</em>' : ''}</button>`, defi: `<button class="stepc" data-k="defi"><i class="im i-coupe"></i>Défi${defFait() ? '' : '<em>1</em>'}</button>`, tro: `<button class="stepc" data-k="tro"><i class="im mdi"><svg viewBox="0 0 100 100"><path d="M54 66Q50 40 40 26" fill="none" stroke="${ZO}" stroke-width="15" stroke-linecap="round"/><path d="M54 66Q50 40 40 26" fill="none" stroke="#C98243" stroke-width="6" stroke-linecap="round"/><path d="M40 28Q12 14 6 40Q22 30 40 28Q20 40 24 58Q32 38 40 28Q58 34 62 56Q68 32 40 28Q62 6 78 26Q58 20 40 28Z" fill="#46D97F" stroke="${ZO}" stroke-width="6" stroke-linejoin="round"/><path d="M10 86Q26 60 54 60Q82 60 92 86Z" fill="#FFE27A" stroke="${ZO}" stroke-width="6" stroke-linejoin="round"/><path d="M2 88Q14 78 26 88T50 88T74 88T98 88" fill="none" stroke="#8FD8FF" stroke-width="8" stroke-linecap="round"/></svg></i>Îles</button>` })[k]).join('')}</div>`}</div>`;
  if (ls('lc_fetei')) setTimeout(() => { if ($('.home') && !G && !$('#fx').firstChild) portUp().then(() => { if ($('.home') && !G) home(); }); }, 500);
  if (+ls('lc_enc')) { const m = +ls('lc_enc'); ls('lc_enc', ''); setTimeout(() => { if ($('.home') && !G && !$('#modal').firstChild) modal(`<h2>Partie abandonnée</h2><p>Tu es parti avant la fin.</p><p class="perd">Tu as perdu tes ${perle(m)}</p><button class="b bo" data-k="close">Compris</button>`); }, 500); }
  setTimeout(homeTour, 650);
  ask().then(k => k === 'sans' ? (ls('lc_sans', 2), matchmaking()) : k === 'bas' ? (ls('lc_iret', ILE()), ls('lc_ile', ileBas()), ls('lc_next', ''), matchmaking()) : k === 'day' ? dayCrate() : k === 'defi' ? defi() : k === 'deja' ? toutPasser() : k === 'play' ? (ls('lc_name') ? startPlay() : askName()) : k === 'lecon' ? lesson(true) : k === 'bref' ? (closeModal(), tutorial(false)) : k === 'look' ? lookEdit() : home());
}

// ---------- tutoriel
const TUTO = [
  { t: 'Ouvre une caisse', p: 'Poisson rare = gros points.', pic: () => `<div style="display:flex;gap:10px;align-items:flex-end">${hsCard('chat', 92)}${hsCard('cheval', 130)}</div>` },
  { t: 'Mise\u00a0!', p: 'Le dernier à miser gagne la carte.', pic: () => `<div style="display:flex;gap:26px;align-items:center">${candleHTML('on', .8)}${hsCard('cochon', 110)}</div>` },
  { t: 'Vole\u00a0!', p: 'Harponne les cartes des autres.', pic: () => `<span style="width:38px;height:120px;display:block;overflow:hidden;transform:rotate(62deg);margin-right:20px"><i class="im i-harpon" style="width:38px;height:400px"></i></span>${hsCard('cochon', 110)}` },
  { t: '3 pareilles = points', p: 'Et tu gagnes leur carte\u00a0!', pic: () => `<div style="display:flex">${[-7, 0, 7].map(r => `<span style="transform:rotate(${r}deg);margin:0 -6px">${hsCard('cheval', 88)}</span>`).join('')}</div>` },
];
async function tutorial(thenPlay) {
  stage(true); room();
  for (let i = 0; i < TUTO.length; i++) {
    const s = TUTO[i];
    $('#app').innerHTML = `<div class="tut"><div class="step"><button class="link" data-k="skip">Passer</button></div>
      <div class="pic">${s.pic()}</div><div class="tutc"><h1>${s.t}</h1><p>${s.p}</p>${i === TUTO.length - 1 ? '<p class="botnote">Tu joues contre l’ordinateur.</p>' : ''}</div><div class="sp"></div>
      <div class="dots">${TUTO.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div>
      <button class="b bo" data-k="next">${i < TUTO.length - 1 ? 'Suivant' : thenPlay ? 'Jouer\u00a0!' : 'Compris'}</button></div>`;
    const k = await ask(); if (k === 'skip') break;
  }
  ls('lc_tuto4', '1'); ls('lc_tip3_trois', '1');
  return thenPlay ? matchmaking() : home();
}

// ---------- la leçon : une vraie table, le jeu s'arrête et n'éclaire qu'une chose à la fois
const until = f => new Promise(ok => { const r = RUN, iv = setInterval(() => { if (r !== RUN) return clearInterval(iv); if (f()) { clearInterval(iv); ok(); } }, 40); }); // attend sans dépendre de la pause de la partie
const coaching = () => !!document.getElementById('coach');
function spot(sel, title, text, o = {}) { // o.tap : il faut toucher l'endroit éclairé ; sinon, un bouton
  return new Promise(res => {
    const d = document.createElement('div'); d.id = 'coach'; d.className = (o.tap ? 'tap' : '') + (sel || o.rect ? '' : ' mid');
    d.innerHTML = `<i class="sh"></i><i class="sh"></i><i class="sh"></i><i class="sh"></i><i class="hole"></i><div class="cbub"><span class="cf">${fishArt('cheval', true)}</span><h2>${title}</h2><p>${text}</p>${o.tap ? '' : `<button class="b bo" type="button">${o.btn || 'Compris'}</button>`}</div>${o.tap ? `<span class="chand">${HAND}</span>` : ''}${o.force ? '' : '<button class="cskip" type="button">Passer</button>'}`;
    const m = $('#modal'); m.innerHTML = ''; m.appendChild(d); play('ready', .5); vib(10);
    const sh = [...d.querySelectorAll('.sh')], hole = d.querySelector('.hole'), bub = d.querySelector('.cbub'), hand = d.querySelector('.chand');
    let fini = 0, perdu = performance.now(); const box = () => { if (o.rect) return o.rect(); if (!sel) return null; const l = [...document.querySelectorAll(sel)].map(e => e.getBoundingClientRect()).filter(r => r.width); if (!l.length) return null;
      const a = Math.min(...l.map(r => r.left)), b = Math.min(...l.map(r => r.top)), c = Math.max(...l.map(r => r.right)), e = Math.max(...l.map(r => r.bottom)); return { left: a, top: b, right: c, bottom: e }; };
    const put = (e, x, y, w, h) => { e.style.cssText = `left:${x}px;top:${y}px;width:${Math.max(0, w)}px;height:${Math.max(0, h)}px`; };
    const place = () => {
      if (fini) return; if (!d.isConnected) { fini = 1; document.removeEventListener('click', cap, true); return res(); } const W = innerWidth, H = innerHeight, r = box(), bh = bub.offsetHeight;
      if (o.tap && sel) { const t = performance.now(), q = r && document.elementsFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2).find(e => !d.contains(e)), ok = r && (document.querySelectorAll(sel).length > 1 || !q || !q.closest('#fx') || q.closest(sel)); if (ok) perdu = t; else if (t - perdu > 500) { end(); return res(); } }
      if (!r) { put(sh[0], 0, 0, W, H); for (const s of sh.slice(1)) put(s, 0, 0, 0, 0); hole.style.display = 'none'; bub.style.top = Math.max(20, (H - bh) / 2) + 'px'; }
      else { const p = 8, x = Math.max(4, r.left - p), y = Math.max(4, r.top - p), x2 = Math.min(W - 4, r.right + p), y2 = Math.min(H - 4, r.bottom + p);
        put(sh[0], 0, 0, W, y); put(sh[1], 0, y2, W, H - y2); put(sh[2], 0, y, x, y2 - y); put(sh[3], x2, y, W - x2, y2 - y); put(hole, x, y, x2 - x, y2 - y);
        const room = o.tap ? 74 : 26, below = H - y2 - room, top = below > bh + 10 ? y2 + room : y - bh - 26 > 8 ? y - bh - 26 : below > y ? H - bh - 10 : 10; bub.style.top = top + 'px';
        if (hand) { hand.style.left = Math.min(W - 70, (x + x2) / 2 - 20) + 'px'; hand.style.top = Math.min(H - 66, y2 - 22) + 'px'; } }
      requestAnimationFrame(place);
    };
    const end = () => { fini = 1; document.removeEventListener('click', cap, true); d.remove(); };
    const cap = e => { if (!d.isConnected) return document.removeEventListener('click', cap, true); if (HAP && HAP.contains(e.target)) return; if (o.tap && !d.contains(e.target)) { if (sel && !(e.target.closest && e.target.closest(sel))) { e.stopPropagation(); e.preventDefault(); return; } end(); res(); } }; // le toucher continue vers le vrai bouton
    document.addEventListener('click', cap, true);
    d.addEventListener('click', e => { e.stopPropagation(); if (e.target.closest('.cskip')) { play('tap', .7); end(); if (o.quit) { o.quit(); return res(); } return lessonOut(); } if (e.target.closest('.cbub .b')) { play('tap', .7); end(); res(); } });
    place();
  });
}
const lessonSeen = () => { ls('lc_lecon', '1'); ls('lc_tip3_bougie', '1'); ls('lc_tirs', LTIRS); };
let LTIRS = '', LBACK = false;
function lessonOut() { lecOff(); lessonSeen(); clearFx(); document.getElementById('famx')?.remove(); closeModal(); $('#fx').innerHTML = ''; G = null; RUN++; PICK = null; return LBACK ? home() : matchmaking(); }
function sansAtt() { // vrai si on a proposé la malle
  if (!games() || NIV() < 4 || attEq().length || (+ls('lc_sans') || 0) > 1 || PER() < APX.gull + MISE[0]) return false; ls('lc_sans', (+ls('lc_sans') || 0) + 1); home();
  modal(`<h2>Plus d’attaques\u00a0!</h2><div class="shc" style="flex-direction:row;justify-content:center">${aIco('gull')}${aIco('ink')}</div><p>Prends des attaques avant de jouer.<br>3 pour <b>${perle(APX.gull)}</b></p><button class="b bo" data-k="atts">Acheter des attaques</button><button class="b bi" data-k="sans">Jouer sans</button>`); return true;
}
// déjà joué ailleurs (dans TikTok, par exemple) : ni tutoriel, ni parties guidées, ni visite
function toutPasser() { ls('lc_lecon', '1'); ls('lc_niv', '4'); ls('lc_nivu', '4'); ls('lc_acc', '1'); ls('lc_hv', 'per'); ls('lc_next', ''); for (const k of ['souffle', 'bougie', 'attaques', 'mouette', 'maree', 'duel']) ls('lc_tip3_' + k, '1'); home(); if (window.installer) setTimeout(() => window.installer(1), 500); }
const startPlay = () => !ls('lc_lecon') ? lesson() : matchmaking();
const pop = async c => { const b = document.body.classList; b.add('v-' + c, 'n-' + c); play('ready', .7, 1.15); vib(15); await wt(520); b.remove('n-' + c); }, lecOff = () => { const b = document.body.classList; [...b].filter(c => c === 'lec' || c === 'lec1' || /^[vn]-/.test(c)).forEach(c => b.remove(c)); }; // un nouvel élément arrive à l'écran
async function lesson(back = false) {
  LBACK = back; LTIRS = ls('lc_tirs') || ''; clearFx(); closeModal(); $('#fx').innerHTML = ''; const o = []; while (o.length < 3) o.push(makeOpp(o.flatMap(x => [x.name, x.av])));
  newGame(o, false); const g = G, me = ME(), [, A, , C] = g.players, dead = () => G !== g, T = 'cheval'; g.train = g.first = 1; g.lb = 0; HURRY = 1;
  const turn = () => draw(`${whoHTML(me, 'À toi\u00a0!')}<button class="b bo" data-k="draw" style="min-height:84px;font-size:1.85rem">Ouvrir une caisse</button>`);
  g.niv = 1; g.players.forEach(p => { p.harp = p.puff = 0; }); me.fish = { [T]: 1 };
  document.body.classList.add('lec'); turn(); await sleep(350); if (dead()) return;
  await spot(null, 'Ton but', `Réunis <b>3\u00a0poissons pareils</b> pour marquer des points.<span class="trio">${`<i class="tl">${fishArt(T, true)}</i>`.repeat(3)}<b>= ${fmt(F[T].v)}</b></span><b>Celui qui a le plus de points gagne.</b>`, { btn: 'C’est parti\u00a0!' }); if (dead()) return;
  { const p = ask(); await pop('panel'); if (dead()) return; await spot('[data-k="draw"]', 'À ton tour', '<b>Ouvre une caisse.</b>', { tap: 1 }); await p; } if (dead()) return;
  const P0 = 'chat'; await reveal(me, P0, { num: 7 }); if (dead()) return;
  draw(`<span class="stamp good">${F[P0].n}\u00a0!</span>${cardHTML(P0, true)}`); await pop('main'); if (dead()) return; await pop('bots'); if (dead()) return; await pop('argent'); await pop('billets'); if (dead()) return;
  await spot(`[id="money-${A.id}"]`, 'Leur argent', 'Tu vois <b>combien de billets</b> il a, mais pas leur valeur\u00a0: 10, 50 ou 100\u00a0?', { btn: 'OK' }); if (dead()) return;
  g.pas = 'sell'; await auction(me, P0); if (dead()) return; // première vente : on vend
  turn(); await sleep(300); if (dead()) return;
  { const p = ask(); await spot('[data-k="draw"]', 'Encore une\u00a0!', 'Cherche un poisson <b>plus rare</b>.', { tap: 1 }); await p; } if (dead()) return;
  await reveal(me, T, { num: 12 }); if (dead()) return;
  g.pas = 'keep'; await auction(me, T); if (dead()) return; // deuxième vente : on rachète
  await sleep(300); if (dead()) return; await botPop(A, T, 3); if (dead()) return; HURRY = 1;
  await auction(A, T); if (dead()) return; // le troisième Thon : on mise
  await until(() => !g.hold && !$('#famx')); if (dead()) return;
  g.active = 0; draw(`<span class="stamp good">Bravo\u00a0!</span>${cardHTML(T, true)}`); await sleep(400); if (dead()) return;
  await spot(`#hand .hslot[data-f="${T}"]`, `${fmt(F[T].v)} points\u00a0!`, 'Tu as les 3\u00a0Thons\u00a0: bravo\u00a0!<br><b>L’argent ne compte pas à la fin</b>\u00a0: dépense-le.<small>Tu joues contre l’ordinateur.</small>', { btn: 'Suivant' }); if (dead()) return;
  await spot(null, 'Le secret\u00a0: ×2', `Réunis <b>2\u00a0familles</b>, tes points sont <b>doublés</b>.<span class="trio x2f"><i class="tl">${fishArt(T, true)}</i><b>+</b><i class="tl">${fishArt('cochon', true)}</i><b>= ${fmt(F[T].v + F.cochon.v)}</b><em>×2</em></span><b>3\u00a0familles\u00a0: ×3\u00a0!</b>`, { btn: LBACK ? 'Terminer' : games() ? 'Jouer\u00a0!' : 'Ma première partie' });
  if (LBACK) { ls('lc_acc', ''); ls('lc_hv', ''); }
  lessonOut();
}
// pauses pendant les deux ventes de la leçon : la bougie s'arrête tant qu'une bulle est affichée
async function lessonSale(what) {
  const g = G; if (!g || !g.first) return;
  if (what === 'mine') { await pop('bougie'); if (G !== g) return; await spot('#candle', 'La bougie', 'Les autres misent pour <b>acheter ta carte</b>.<br>À 3, 2, 1, la bougie s’éteint\u00a0: <b>le dernier à avoir misé gagne.</b>'); }
  else if (what === 'souffle') { if (!$('#panel .bblow')) return; await pop('souffle'); if (G === g && $('#panel .bblow')) await spot('#panel .bblow', 'Souffle\u00a0!', 'Éteins la bougie, tu gagnes tout de suite. <b>Une seule fois par partie\u00a0!</b>', { tap: 1, force: 1 }); }
  else if (what === 'bid') await spot('#panel .two2', 'À toi de miser', `${G.seller ? G.seller.name : 'Un joueur'} vend un Thon. <b>Il t’en manque 1\u00a0!</b> Monte le prix.`, { tap: 1 });
  else if (what === 'out') await spot('#panel .two2', 'On t’a dépassé\u00a0!', '<b>Mise encore</b>, avant que la bougie s’éteigne.', { tap: 1 });
  else if (what === 'sell') {
    if (g.pas === 'sell') await spot('#panel .sell2 [data-k="sell"]', 'Vends-le\u00a0!', 'Le Bigorneau rapporte peu. <b>Prends l’argent.</b>', { tap: 1 });
    else await spot('#panel .sell2 [data-k="keep"]', 'Celui-là, garde-le\u00a0!', 'Tu as déjà 1\u00a0Thon. <b>Paie le même prix</b> au gagnant, et la carte reste à toi.', { tap: 1 });
  }
}
function sousSheet(p) {
  if (!p || G.first || G.hold || $('#modal').firstChild || $('#fx').firstChild) return; const me = p === ME(); play('tap', .6);
  modal(me ? `<h2>Tes billets</h2>${grpBills(p.bills)}<p>En tout\u00a0: <b>${fmt(total(p))}</b></p><button class="b bi" data-k="close">Fermer</button>`
    : p.vu ? `<h2>${p.name}</h2>${grpBills(p.bills)}<p>En tout\u00a0: <b>${fmt(total(p))}</b></p><button class="b bi" data-k="close">Fermer</button>`
    : `<h2>${p.name}</h2><p><b>${plural(p.bills.length, 'billet')}</b>, valeur cachée.<br>Au départ, il avait\u00a0:</p>${grpBills([...START_BILLS, ...(p.dep || [])])}<button class="b bi" data-k="close">Fermer</button>`);
}
// toucher une tête : ses cartes et ses billets, sans arrêter la bougie
function teteBul(p) {
  const o = $('#tete'), q = o && o.dataset.p; if (o) o.remove(); if (!p || q === p.id || G.first || G.hold || $('#modal').firstChild || $('#fx').firstChild) return;
  const s = seatEl(p); if (!s) return; const r = s.getBoundingClientRect(), L = FISH.filter(f => cnt(p, f.k)), e = document.createElement('div'); play('tap', .6);
  e.id = 'tete'; e.dataset.p = p.id; document.querySelectorAll('.bot.vu').forEach(q => q.classList.remove('vu')); e.innerHTML = `<b>${p.name}</b>${L.length ? `<div class="tc">${L.map(f => `<span>${hsCard(f.k, 58)}<i class="hsp">${[0, 1, 2].map(i => `<i class="${i < cnt(p, f.k) ? 'on' : ''}"></i>`).join('')}</i></span>`).join('')}</div>` : '<p>Aucune carte</p>'}<div class="tb">${p.vu ? `<i class="im i-lvue"></i>${fmt(total(p))}` : `<span class="bill i-bb sm"></span>${plural(p.bills.length, 'billet')}`}</div>`;
  document.body.appendChild(e); const b = { width: e.offsetWidth }, x0 = Math.max(8, (innerWidth - 480) / 2 + 8), x1 = Math.min(innerWidth, (innerWidth + 480) / 2) - 8, x = Math.max(x0, Math.min(x1 - b.width, r.left + r.width / 2 - b.width / 2));
  e.style.left = x + 'px'; e.style.top = r.top + 81 + 'px'; e.style.setProperty('--fl', Math.max(20, Math.min(b.width - 20, r.left + r.width / 2 - x)) + 'px'); clearTimeout(teteBul.t); teteBul.t = setTimeout(() => e.remove(), 5000);
}
document.addEventListener('pointerdown', e => { const o = $('#tete'); if (o && !(e.target.closest && e.target.closest('.bot'))) o.remove(); }, true);
function rulesSheet() { modal(`<h2>Aide et réglages</h2><button class="b bo" data-k="lecon">Tutoriel</button><button class="b bi" data-k="bref">Règles en bref</button><button class="b bi" data-k="sound">Sons</button><button class="link" data-k="close">Fermer</button>`); }

// ---------- recherche d'adversaires (ambiance)
// ---------- mon marin : 5 calques 3D superposés
// ---------- cadeaux : caisse du jour, harpon offert toutes les 3 parties, tenue hyper rare toutes les 10 parties
function giftEnd() { // appelé une fois par partie terminée
  const n = games() + 1; ls('lc_ng', n); if (G.hb) ls('lc_hb', Math.max(0, bonusHarp() - 1)); const h = n % HARP_N === 0; if (h) ls('lc_hb', bonusHarp() + 1); return { n, h, r: null };
}
// ---------- la garde-robe : visage, chapeau, tenue, compagnon, accessoire, et une couleur pour chacun des trois premiers
const GCN = ['D’origine', 'Rouge', 'Orange', 'Jaune', 'Vert', 'Turquoise', 'Bleu', 'Violet', 'Rose', 'Blanc', 'Noir', 'Marron'];
const RARE = [[131, 'Le Perroquet', 3, 1], [132, 'La Mouette', 3, 3], [133, 'Le Poulpe', 3, 4], [134, 'Le Perroquet d’or', 3, 5], [135, 'La Sardine', 4, 3], [136, 'L’Étoile de mer', 4, 4], [137, 'La Médaille', 4, 5], [138, 'La Fleur', 4, 6], [139, 'Tatouage pieuvre', 8, 5], [140, 'Tatouage pirate', 8, 6], [141, 'Tatouage baleine', 8, 7], [142, 'La Couronne', 1, 6, 10000], [143, 'Le Dragon des mers', 3, 6, 25000], [144, 'La Salle de nacre', 0, 0, 50000],
  [150, 'Les boucles', 0, 8, 300, 1], [151, 'Les cheveux longs', 0, 9, 300, 1], [152, 'Les favoris', 0, 10, 300, 1], [153, 'La barbe longue', 0, 3, 300, 1], [154, 'La barbe tressée', 0, 0, 300, 1],
  [155, 'Le bonnet à ancre', 1, 0, 500, 1], [156, 'Le bonnet au poisson', 1, 1, 500, 1], [157, 'La chapka', 1, 3, 500, 1], [158, 'Le chapeau de paille', 1, 4, 500, 1], [159, 'La casquette de capitaine', 1, 5, 500, 1],
  [160, 'Le caban', 2, 0, 800, 1], [161, 'Le ciré', 2, 3, 800, 1], [162, 'Le gilet', 2, 4, 800, 1], [163, 'Le tatouage cœur', 8, 2, 300, 1], [164, 'Le tatouage sirène', 8, 3, 300, 1], [165, 'Le tatouage boussole', 8, 4, 300, 1]], RARN = RARE.filter(r => !r[4]); // le prestige ne se gagne jamais au hasard
const SLOTS = [{ t: 'Visage', ix: 10, z: 0, l: ['Loïc', 'Moussa', 'Kenji', 'Maëlle', 'Awa', 'Mei'] }, { t: 'Barbier', ix: 0, z: 0, c: 5 }, { t: 'Chapeau', ix: 1, z: 1, c: 6, l: ['À ancre', 'Au poisson', 'À hameçon', 'Chapka', 'De paille', 'Capitaine', 'Couronne'] }, { t: 'Tenue', ix: 2, z: 2, c: 7, l: ['Caban', 'Marinière', 'Salopette', 'Ciré', 'Gilet'] }, { t: 'Ami', ix: 3, o: 'k', l: ['Aucun', 'Perroquet', 'Crabe', 'Mouette', 'Poulpe', 'Doré', 'Dragon'] }, { t: 'Objet', ix: 4, o: 'a', l: ['Aucun', 'Pipe', 'Boucle', 'Sardine', 'Étoile', 'Médaille', 'Fleur'] }, { t: 'Tatouage', o: 'd', ix: 8, l: ['Aucun', 'Ancre', 'Cœur', 'Sirène', 'Boussole', 'Pieuvre', 'Pirate', 'Baleine'] }], SIX = t => SLOTS[t].ix, BARB = [[[6, 'Rasé'], [4, 'Moustache'], [5, 'Bouc'], [10, 'Favoris'], [2, 'Courte'], [3, 'Longue'], [0, 'Tressée']], [[1, 'Nattes'], [7, 'Carré'], [8, 'Boucles'], [9, 'Longs']]], tete = (c, p) => { const o = [...c]; if (p > 2 !== c[10] > 2) o[0] = p > 2 ? [1, 1, 7][p % 3] : 6; o[10] = p; return o; };
const LOOK0 = 'L:2.2.2.0.0.0.0.0.1.0.0', OLDL = { 120: '0.0.0.0.0.0.0.0', 121: '1.1.1.0.0.0.0.0', 122: '2.2.2.0.0.0.0.0', 123: '3.3.3.0.0.0.0.0', 124: '4.4.4.0.0.0.0.0', 125: '1.1.1.0.0.0.5.0', 126: '2.2.2.0.0.0.6.0', 127: '0.0.0.0.0.0.4.4', 128: '1.1.1.0.0.0.3.0', 129: '3.3.3.0.0.0.6.0', 130: '2.2.2.0.0.0.1.0', 138: '4.4.4.0.0.0.0.6' };
const LOOK = () => { const v = ls('lc_look') || ''; if (/^L:\d+(\.\d+){10}$/.test(v)) return v; const o = OLDL[(v.match(/^L:(1\d\d)/) || [])[1]]; let w = /^L:\d+(\.\d+){7,9}$/.test(v) ? v : o ? 'L:' + o : LOOK0; const n = w.split('.').length; if (n < 11) w += ['.1.0', '.0', ''][n - 8] + (w.slice(2, 4) === '1.' ? '.3' : '.0'); ls('lc_look', w); return w; };
const lockOf = (slot, i) => { const r = RARE.find(x => x[2] === slot && x[3] === i && x[0] !== 144); return r && !hasRare(r[0]) ? r : null; };
// ---------- les marins : dessin animé, trait épais, couleurs à plat. Tout est tracé ici, sans image.
const GTEINT = [null, [226, 52, 58], [244, 128, 36], [250, 200, 48], [52, 172, 86], [35, 170, 158], [46, 111, 216], [124, 78, 208], [245, 126, 178], [250, 248, 243], [58, 54, 78], [146, 88, 52]];
const ZO = '#1B1430', zc = i => i ? `rgb(${GTEINT[i]})` : '';
const zp = (d, f, w = 11, x = '') => `<path d="${d}" fill="${f}" stroke="${ZO}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const zl = (d, w = 11, s = ZO, x = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const zn = (d, f, o = 1) => `<path d="${d}" fill="${f}" opacity="${o}"/>`, zs = (d, o = .17) => zn(d, ZO, o); // ombre à plat
const ze = (x, y, a, b, f, w = 11, t = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${w ? `stroke="${ZO}" stroke-width="${w}"` : ''} ${t}/>`;
const zg = (x, y, s, h, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})">${h}</g>`;
const ZSK = ['#F8BC97', '#8D5539', '#F4C893'], ZNZ = ['#F0906E', '#7A432B', '#E8A668'], ZJ = ['#F58E70', '#C9614A', '#F0986C'];
const ZHR = { 0: '#ECE8F2', 1: '#E0672E', 2: '#EA6A2C', 3: '#F2BB45', 4: '#F4F1F7', 5: '#9A5530', 7: '#8A4E2B', 8: '#D07C34', 9: '#F2BB45', 10: '#C27B3E' };
// ---- petits dessins : ancre, poisson, hameçon (chapeaux), objets, amis, tatouages
const zAnc = (c, w = 9) => `<g fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><circle cy="-31" r="8"/><path d="M0-23V24M-15-9H15M-27 3Q-22 25 0 25Q22 25 27 3"/></g>`;
const zFsh = (c, w = 7) => zp('M-34 0Q-8-26 20-4L38-18L34 0L38 18L20 4Q-8 26-34 0Z', c, w) + ze(-15, -3, 3.500, 4, ZO, 0);
const ZK = [ '', // amis, les pattes en 0,0
  (a = '#E8393F', b = '#2E6FD8', c = '#FFD23F') => zp('M20-10Q34 40 14 66L-2 60Q4 30-4-6Z', b, 9) + zp('M-44-60Q-46-150 6-152Q56-150 48-66Q44-4 2-2Q-40-4-44-60Z', a, 9) + zp('M10-84Q52-88 50-46Q44-10 12-14Q-6-40 10-84Z', b, 8) + zl('M16-46Q32-40 46-46', 6) + ze(-14, -112, 17, 19, '#fff', 7) + ze(-17, -110, 7, 8, ZO, 0) + zp('M-36-106Q-70-104-62-70Q-46-74-30-88Z', c, 8) + zl('M-14-2V8M12-2V8', 8, '#F08A24'),
  () => zl('M-44-26L-66-6M-50-14L-60 8M44-26L66-6M50-14L60 8', 9) + zl('M-40-50Q-66-60-60-84M40-50Q66-60 60-84', 14) + zp('M-60-82Q-92-92-84-124L-64-108L-52-126Q-34-98-60-82Z', '#F2553C', 8) + zp('M60-82Q92-92 84-124L64-108L52-126Q34-98 60-82Z', '#F2553C', 8) + zl('M-16-62V-84M16-62V-84', 9) + zp('M-56-34Q-56-70 0-70Q56-70 56-34Q56-2 0-2Q-56-2-56-34Z', '#F2553C', 9) + ze(-17, -90, 14, 15, '#fff', 7) + ze(17, -90, 14, 15, '#fff', 7) + ze(-14, -88, 6, 7, ZO, 0) + ze(14, -88, 6, 7, ZO, 0) + zl('M-16-30Q0-18 16-30', 7),
  () => zp('M-34-64Q-34-134 8-136Q48-134 46-84Q80-60 84-22Q40 4-6-6Q-36-20-34-64Z', '#fff', 9) + zp('M12-70Q60-72 86-20Q44-14 18-32Q4-50 12-70Z', '#B9C3D9', 8) + ze(-6, -102, 13, 15, '#fff', 7) + ze(-9, -100, 6, 7, ZO, 0) + zp('M-32-98Q-66-94-70-76Q-46-72-26-80Z', '#FFB21F', 8) + zl('M2-4V8M22-4V8', 8, '#F08A24'),
  () => zp('M-50 2Q-64-22-46-34Q-60-128 0-130Q60-128 46-34Q64-22 50 2Q38 8 32-8Q22 10 8-4Q0 8-8-4Q-22 10-32-8Q-38 8-50 2Z', '#A264E8', 9) + ze(-18, -72, 15, 18, '#fff', 7) + ze(18, -72, 15, 18, '#fff', 7) + ze(-15, -69, 7, 8, ZO, 0) + ze(15, -69, 7, 8, ZO, 0) + zl('M-9-42Q0-34 9-42', 7) + ze(-14, -112, 9, 6, '#C99AFB', 0),
  () => ZK[1]('#FFC928', '#F08A24', '#FFF3C4') + zp('M-36-150L-40-178L-20-164L0-186L16-164L36-176L32-150Z', '#FFE27A', 7),
  () => zp('M30-20Q78-14 84-52Q88-80 66-84Q74-60 54-54Q40-52 30-62Z', '#17B59B', 9) + zp('M66-84L58-104L80-98L98-108L92-86Z', '#FFC928', 7) + zp('M34-96Q76-140 88-104Q74-104 72-90Q60-92 56-78Q46-80 38-66Z', '#FF7A59', 8) + zp('M-36 0Q-52-40-34-78Q-50-140 6-144Q56-142 50-96Q46-76 36-66Q50-30 34 0Z', '#22D3B0', 9) + zp('M-22 0Q-32-36-16-62Q6-54 16-60Q26-28 18 0Z', '#FFF0B8', 7) + zl('M-22-20H18M-24-38H20', 5, ZO, 'opacity=".3"') + zp('M-30-134L-40-172L-12-148ZM16-146L34-178L42-136Z', '#FFC928', 7) + zp('M-52-92Q-70-88-66-72Q-40-58-8-72Q-14-92-52-92Z', '#7FF0D8', 8) + ze(-50, -82, 4, 4, ZO, 0) + ze(-14, -108, 14, 16, '#fff', 7) + ze(-18, -106, 6, 7, ZO, 0) + ze(24, -110, 12, 14, '#fff', 7) + ze(20, -108, 5, 6, ZO, 0) + zl('M-22 0V8M-6 2V9M12 2V9M26 0V8', 8, '#FFC928')];
const ZOB = ['', // objets
  () => zl('M-6-2Q36 6 52 26', 15) + zl('M-6-2Q36 6 52 26', 6, '#7A4426') + zp('M34 14H84V44Q82 64 60 64Q36 64 34 44Z', '#A35C2E', 8) + ze(59, 14, 25, 8, '#4A2413', 7) + `<g class="zsm" fill="#fff" opacity=".8"><circle cx="68" cy="-12" r="8"/><circle cx="86" cy="-30" r="11"/></g>`,
  () => `<circle r="15" fill="none" stroke="${ZO}" stroke-width="15"/><circle r="15" fill="none" stroke="#FFC928" stroke-width="7"/>`,
  () => zp('M-66 2Q-20-34 34-6L66-28L60 2L68 30L34 12Q-20 34-66 2Z', '#9CC7E8', 9) + zn('M-52 6Q-16 26 30 8Q-14 14-52 6Z', '#fff', .8) + ze(-42, -4, 6, 7, ZO, 0) + zl('M-22-12Q-14 2-22 14', 6),
  () => zp('M0-44L12-15L44-13L19 7L28 38L0 20L-28 38L-19 7L-44-13L-12-15Z', '#FFA62B', 8) + ze(-7, -2, 4, 5, ZO, 0) + ze(8, -2, 4, 5, ZO, 0) + zl('M-5 9Q0 13 6 9', 5),
  () => zp('M-22-52L-6-8H8L24-52Z', '#E5484D', 7) + zl('M0-52V-14', 9, '#fff') + ze(0, 14, 27, 27, '#FFC928', 8) + zg(0, 16, .5, zAnc('#A8660B', 11)),
  () => [0, 72, 144, 216, 288].map(r => `<g transform="rotate(${r})">${ze(0, -25, 16, 20, '#FF7DB0', 8)}</g>`).join('') + ze(0, 0, 14, 14, '#FFD94A', 7)];
const ZTI = '#2A1A4A', ZTT = ['', () => zAnc(ZTI, 9), () => zn('M0 34Q-44 6-36-20Q-20-42 0-18Q20-42 36-20Q44 6 0 34Z', '#E5393F') + zl('M-38 10L38-8', 15, '#FFF1D2') + zl('M-26 7L26-5', 4, ZTI),
  () => zn('M-14-34Q-12-50 3-50Q20-50 20-32Q20-14 30-8Q12-4 6-14L-8-18Q-20-22-14-34Z', ZTI) + ze(2, -34, 9, 10, '#F8BC97', 0) + zl('M2-20Q-4-6 2 6Q10 22-6 32', 15, ZTI) + zl('M-4-14L-20-2M8-14L20 2', 6, ZTI) + zn('M-2 26Q-30 26-34 46Q-16 40-4 44Q8 50 22 44Q14 26-2 26Z', ZTI), () => zl('M0-38L9-9L38 0L9 9L0 38L-9 9L-38 0L-9-9Z', 7, ZTI) + zn('M0-38L9-9L0 0ZM38 0L9 9L0 0ZM0 38L-9 9L0 0ZM-38 0L-9-9L0 0Z', ZTI),
  () => zn('M-24 2Q-28-38 0-38Q28-38 24 2Z', ZTI) + zl('M-20 0Q-22 22-36 24M-7 0Q-6 28-16 36M7 0Q6 28 16 36M20 0Q22 22 36 24', 8, ZTI) + ze(-9, -14, 5, 6, '#F8BC97', 0) + ze(9, -14, 5, 6, '#F8BC97', 0),
  () => zl('M-34 14L34 36M34 14L-34 36', 9, ZTI) + zn('M-26-12Q-28-40 0-40Q28-40 26-12Q26 4 14 6V18H-14V6Q-26 4-26-12Z', ZTI) + ze(-10, -12, 7, 8, '#F8BC97', 0) + ze(10, -12, 7, 8, '#F8BC97', 0), () => zn('M-38 6Q-36-22-4-20Q20-18 26-2Q34-6 28-22L40-14L50-22Q50 2 34 12Q18 26-8 24Q-34 22-38 6Z', ZTI) + zl('M-14-28Q-16-38-24-38M-12-28Q-10-38-2-38', 6, ZTI) + ze(-24, 2, 4, 4, '#F8BC97', 0)];
// ---- chapeaux : 0 ancre, 1 poisson, 2 hameçon, 3 chapka, 4 paille, 5 capitaine
const ZHC = ['#3D4BA8', '#E2483F', '#23A08C', '#B9793F', '#FFD84A', '#2F448C'];
function zHat(c, col) {
  const f = zc(col) || ZHC[c];
  if (c === 3) return zp('M120 250Q92 330 104 420Q112 462 146 452Q176 440 176 390L182 262Z', f) + zp('M528 250Q556 330 544 420Q536 462 502 452Q472 440 472 390L466 262Z', f) + zn('M146 270Q124 340 134 414Q142 434 154 424Q164 400 166 280Z', '#FFF3DC') + zn('M502 270Q524 340 514 414Q506 434 494 424Q484 400 482 280Z', '#FFF3DC')
    + zp('M130 250Q112 58 324 48Q536 58 518 250Z', f) + zs('M424 66Q530 104 518 250H462Q486 140 424 66Z') + zp('M126 204Q118 168 156 166Q180 140 214 156Q242 134 276 150Q306 132 338 148Q370 132 400 152Q432 136 458 156Q500 146 516 172Q540 196 522 226Q534 262 500 274Q470 294 436 278Q404 290 374 274Q344 286 312 274Q280 288 250 274Q216 292 186 276Q148 292 132 264Q108 240 126 204Z', '#FFF3DC') + zl('M190 206Q202 196 214 206M292 236Q304 226 316 236M420 206Q432 196 444 206M376 244Q386 236 396 244', 7, '#D9C6A2');
  if (c === 4) return zp('M102 292Q150 214 186 210Q194 62 324 58Q454 62 462 210Q498 214 546 292Q556 322 516 310Q324 240 132 310Q92 322 102 292Z', f) + zs('M404 76Q458 118 462 210Q498 214 546 292Q548 314 520 309Q456 276 410 266Q440 160 404 76Z') + zl('M214 142L246 116M232 168L280 130M392 118L424 146M378 134L418 172M158 262L184 246M470 254L496 270', 7, ZO, 'opacity=".2"') + zp('M186 206Q324 172 462 206L465 238Q324 198 183 238Z', col === 1 ? '#FFF3DC' : '#E5484D');
  if (c === 5) return zp('M132 228Q116 146 208 112Q324 72 440 112Q532 146 516 228Q324 184 132 228Z', '#fff') + zs('M432 110Q532 146 516 228L464 218Q490 158 432 110Z', .13) + zp('M142 218Q324 172 506 218L502 266Q324 222 146 266Z', f) + zp('M168 260Q324 214 480 260Q494 300 440 298Q324 260 208 298Q154 300 168 260Z', '#241B45') + zg(324, 206, 1.05, zAnc(ZO, 17) + zAnc('#FFC928', 8));
  if (c === 6) return zp('M146 250L112 88L222 158L324 40L426 158L536 88L502 250Q324 206 146 250Z', '#FFC928') + zs('M426 158L536 88L502 250L440 236Z') + zn('M170 236L148 134L214 178Z', '#FFF3B0', .8) + ze(112, 84, 21, 21, '#F2453C', 9) + ze(324, 38, 25, 25, '#EFE6FF', 9) + ze(536, 84, 21, 21, '#F2453C', 9) + zp('M140 226Q324 180 508 226L514 286Q324 240 134 286Z', '#F0A01E') + ze(324, 226, 24, 21, '#2E8BF0', 8) + ze(222, 236, 16, 15, '#46D97F', 7) + ze(426, 236, 16, 15, '#46D97F', 7);
  const pom = c === 1, top = c === 2 ? 'M162 262Q158 96 324 90Q490 96 486 262Z' : c === 0 ? 'M160 262Q148 84 300 56Q392 32 430 80Q492 130 488 262Z' : 'M160 262Q150 62 324 54Q498 62 488 262Z';
  return zp(top, f) + zs(c === 2 ? 'M408 108Q492 140 484 256L432 254Q446 160 408 108Z' : 'M404 74Q494 112 484 256L430 254Q448 142 404 74Z') + (c === 2 ? '' : zl('M236 112Q216 150 214 190M324 96V178', 7, ZO, 'opacity=".16"')) + zp('M140 214Q324 172 508 214Q526 220 526 244L522 284Q520 302 500 298Q324 262 148 298Q128 302 126 284L122 244Q122 220 140 214Z', f) + zn('M140 214Q324 172 508 214Q526 220 526 244L522 284Q520 302 500 298Q324 262 148 298Q128 302 126 284L122 244Q122 220 140 214Z', '#fff', .13) + zl('M184 222L180 272M236 210L234 262M412 210L414 262M464 222L468 272', 7, ZO, 'opacity=".22"')
    + (pom ? ze(324, 48, 38, 35, '#FFF6E5') + zg(324, 236, .92, zFsh('#FFC928', 9)) : c === 0 ? zg(324, 236, 1, zAnc(ZO, 18) + zAnc('#FFD23F', 8)) : zg(324, 236, 1, zl('M8-32V12Q6 32-12 28Q-26 22-22 4L-32 10', 17) + zl('M8-32V12Q6 32-12 28Q-26 22-22 4L-32 10', 7, '#FFD23F')));
}
// ---- tenues : 0 caban, 1 marinière, 2 salopette, 3 ciré, 4 gilet. Le haut du bras reste nu pour les tatouages.
const ZTC = ['#33478F', '#2F63CF', '#2E6FD8', '#F9C932', '#E2483F'];
function zBody(t, ct, sk, fem, tt, a, id) { // un seul contour du cou aux mains : les bras ne sont jamais des morceaux à part
  const f = zc(ct) || ZTC[t], k = fem ? .93 : 1, K = d => fem ? d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => `${(324 + (x - 324) * k).toFixed(1)} ${y}`) : d, mir = h => h + `<g transform="translate(648 0) scale(-1 1)">${h}</g>`;
  const SIL = K('M30 800Q8 662 56 594Q92 552 226 532Q324 518 422 532Q556 552 592 594Q640 662 618 800Z'), nu = t === 2 || t === 4;
  // vêtement à manches : épaules, manches et torse d'un seul tenant
  const G = K('M16 634Q26 604 54 582Q92 544 226 526Q324 514 422 526Q556 544 594 582Q622 604 632 634L620 658Q570 640 508 660L508 800L140 800L140 660Q78 640 28 658Z'), TO = nu ? SIL : G;
  const clip = `<clipPath id="${id}t"><path d="${TO}"/></clipPath><clipPath id="${id}s"><path d="${SIL}"/></clipPath>`;
  // les bras passent DEVANT le torse : peau, puis manche, puis revers ; en haut ils se fondent dans l'épaule, sans trait
  const BR = K('M30 800Q8 662 56 594Q84 560 130 552Q178 610 178 700L178 800Z'), MA = K('M16 634Q26 604 54 582Q82 554 134 544Q186 584 188 668Q96 636 28 658Z');
  const omB = `<clipPath id="${id}b"><path d="${BR}"/></clipPath><g clip-path="url(#${id}b)">${zs(K('M100 520Q58 640 72 800L0 800L0 520Z'), .14)}</g>`;
  const deux = f2 => f2(0) + `<g transform="translate(648 0) scale(-1 1)">${f2(1)}</g>`;
  const peau = m => zn(BR, sk) + (m ? omB : '') + zl(K('M30 800Q8 662 56 594Q84 560 130 552'), 11) + zl(K('M178 800L178 700Q178 654 160 618'), 11);
  const manche = (col, bd, ray) => m => peau(m) + (m ? '' : tat) + zn(MA, col) + (ray || '') + (m ? `<clipPath id="${id}m"><path d="${MA}"/></clipPath><g clip-path="url(#${id}m)">${zs(K('M104 520Q60 600 64 700L0 700L0 520Z'), .14)}</g>` : '') + zl(K('M28 658L16 634Q26 604 54 582Q82 554 134 544'), 11) + zl(K(ray ? 'M188 668Q186 584 134 544' : 'M188 668Q186 620 166 590'), 11) + (bd ? zp(K('M14 636Q96 612 192 646L188 672Q96 640 24 662Z'), bd, 10) : zl(K('M28 658Q96 636 188 668'), 11));
  const brasNus = () => deux(m => peau(m) + (m ? '' : tat));
  const cou = zp('M252 470V560Q324 610 396 560V470Z', sk) + zs('M254 480Q324 540 394 480V520Q324 560 254 520Z', .2), epaule = zn(K('M244 528Q324 516 404 528L404 546L244 546Z'), sk);
  const tat = tt ? zg(K('84 0').split(' ')[0], nu ? 672 : 700, nu ? .94 : .72, ZTT[tt]()) : '';
  const clair = (h, o = .12) => `<g clip-path="url(#${id}t)">${zs(K('M474 520L540 520L540 800L456 800Q500 660 474 520Z'), o)}</g>` + h, pecs = zl('M262 650Q294 666 320 646M328 646Q354 666 386 650', 7, ZO, 'opacity=".22"');
  const deb = zp(K('M206 534Q212 616 140 668L140 800L508 800L508 668Q436 616 442 534Q324 640 206 534Z'), '#FFF8EA');
  let h = zp(SIL, sk) + '', fin = '';
  if (t === 0) h += zp(G, f) + clair('') + cou + zp('M250 540L324 650L398 540L420 552L324 700L228 552Z', '#FFF8EA') + zp('M236 524Q180 590 236 640L324 730V650L252 536Z', f) + zp('M412 524Q468 590 412 640L324 730V650L396 536Z', f) + zn('M236 524Q180 590 236 640L324 730V650L252 536ZM412 524Q468 590 412 640L324 730V650L396 536Z', '#fff', .16) + ze(222, 694, 14, 14, '#FFC928', 8) + ze(426, 694, 14, 14, '#FFC928', 8), fin = deux(manche(f, '#FFC928'));
  else if (t === 1) h += zp(G, '#FFF8EA') + `<g clip-path="url(#${id}t)">` + [584, 636, 688, 740].map(y => `<path d="M0 ${y + 22}Q324 ${y - 10} 648 ${y + 22}" fill="none" stroke="${f}" stroke-width="25"/>`).join('') + '</g>' + clair('') + zp(G, 'none') + cou + zp('M232 528Q324 616 416 528L434 552Q324 656 214 552Z', '#FFF8EA'), fin = deux(manche('#FFF8EA', f, `<clipPath id="${id}r"><path d="${MA}"/></clipPath><g clip-path="url(#${id}r)"><path d="M0 606Q90 566 220 574" fill="none" stroke="${f}" stroke-width="25"/></g>`));
  else if (t === 2) h += clair('', fem ? 0 : .1) + (fem ? deb : pecs) + cou + (fem ? '' : epaule) + zp('M186 536L222 530L250 668H214Z', f) + zp('M462 536L426 530L398 668H434Z', f) + zp('M206 652Q324 676 442 652L470 800H178Z', f) + zs('M404 662L442 652L470 800H414Z') + ze(230, 676, 13, 13, '#FFC928', 8) + ze(418, 676, 13, 13, '#FFC928', 8) + zp('M276 716H372V752Q324 776 276 752Z', f, 8), fin = brasNus();
  else if (t === 3) h += zp(G, f) + clair('') + cou + zl('M324 640V800', 9) + zp('M218 520Q324 622 430 520L468 560Q324 700 180 560Z', f) + zn('M218 520Q324 622 430 520L468 560Q324 700 180 560Z', '#fff', .28) + zl('M294 706H354M294 756H354', 13) + zl('M294 706H354M294 756H354', 5, '#FFF3DC'), fin = deux(manche(f, 0));
  else h += (fem ? deb : pecs) + cou + (fem ? '' : epaule) + mir(zp(K('M218 530L166 540Q180 622 140 668L140 800L262 800Q216 680 218 530Z'), f)) + zs(K('M482 540Q468 622 508 668L508 800L446 800Q480 680 462 540Z')) + ze(222, 712, 12, 12, '#FFC928', 8) + ze(426, 712, 12, 12, '#FFC928', 8) + [[262, 578], [286, 602], [324, 612], [362, 602], [386, 578]].map(([x, y], i) => ze(x, y, 11, 11, i % 2 ? '#fff' : '#F0A03C', 7)).join(''), fin = brasNus();
  return clip + h + fin + (a === 5 ? zg(t === 4 && !fem ? 396 : 410, 640, 1, ZOB[5]()) : '');
}
// ---- barbes et coiffures : [derrière la tête, devant le visage]
function zHair(v, h) {
  const m = zp('M324 411Q277 394 242 428Q208 453 167 421Q172 482 234 482Q295 483 324 443Q353 483 414 482Q476 482 481 421Q440 453 406 428Q371 394 324 411Z', h) + zs('M324 443Q353 483 414 482Q476 482 481 421Q470 455 412 457Q359 458 324 443Z', .15);
  const joue = 'M166 376Q168 440 200 478Q218 512 250 514Q282 540 324 540Q366 540 398 514Q430 512 448 478Q480 440 482 376Q462 422 410 420Q366 404 324 416Q282 404 238 420Q186 422 166 376Z', omb = zs('M398 514Q430 512 448 478Q480 440 482 376Q470 402 450 412Q452 478 372 534Z');
  const natte = (x, s) => { const P = [[0, 392, 1], [5, 424, 1], [9, 456, .97], [12, 488, .93], [13, 519, .88], [13, 549, .82]]; return `<g transform="translate(${x} 0) scale(${s} 1)">` + zp('M2 604Q-14 644 14 664Q40 644 26 604Z', h, 10) + [...P].reverse().map(([a, y, k]) => zg(a, y, k, zp('M0 -4Q-30 -22-32 6Q-30 34 0 42Q30 34 32 6Q30 -22 0 -4Z', h, 10) + zl('M0 0V24', 6, ZO, 'opacity=".45"'))).join('') + zp('M-3 588H31V608H-3Z', '#FF5D6E', 9) + '</g>'; };
  if (v === 2) return ['', zp(joue, h) + omb];
  if (v === 3) return ['', zp('M166 376Q166 452 206 498Q238 570 324 600Q410 570 442 498Q482 452 482 376Q462 422 410 420Q366 404 324 416Q282 404 238 420Q186 422 166 376Z', h) + zs('M442 498Q482 452 482 376Q470 402 450 412Q452 506 346 592Q414 566 442 498Z') + zl('M282 552Q296 580 310 592M366 552Q356 574 344 586', 8, ZO, 'opacity=".25"')];
  if (v === 0) return ['', [[266, 0], [382, 0], [324, 22]].map(([x, d]) => zp(`M${x - 19} ${500 + d}Q${x - 27} ${562 + d} ${x} ${592 + d}Q${x + 27} ${562 + d} ${x + 19} ${500 + d}Z`, h) + zp(`M${x - 20} ${544 + d}H${x + 20}V${563 + d}H${x - 20}Z`, '#FFC928', 9)).join('') + zp(joue, h) + omb];
  if (v === 4) return ['', m];
  if (v === 5) return ['', zp('M324 416Q283 406 252 435Q229 447 212 438Q224 465 271 460Q307 457 324 442Q341 457 377 460Q424 465 436 438Q419 447 396 435Q365 406 324 416Z', h) + zp('M286 500Q324 488 362 500Q366 556 324 576Q282 556 286 500Z', h)];
  if (v === 10) return ['', zp('M158 292Q146 400 176 438Q204 460 224 438Q206 416 202 384Q192 346 198 292Z', h) + zp('M490 292Q502 400 472 438Q444 460 424 438Q442 416 446 384Q456 346 450 292Z', h)];
  if (v === 1) return [zp('M158 250Q136 380 170 440H478Q512 380 490 250Z', h), natte(152, 1) + natte(496, -1) + zp('M166 276Q160 330 196 352Q214 310 214 270Z', h) + zp('M482 276Q488 330 452 352Q434 310 434 270Z', h)];
  if (v === 7) return [zp('M150 250Q92 420 138 500Q196 542 324 520Q452 542 510 500Q556 420 498 250Z', h), zp('M168 262Q154 400 176 456Q212 442 216 296Z', h) + zp('M480 262Q494 400 472 456Q436 442 432 296Z', h)];
  if (v === 8) return [[[140, 300], [116, 370], [126, 446], [176, 500], [508, 300], [532, 370], [522, 446], [472, 500]].map(([x, y]) => ze(x, y, 54, 52, h)).join('') + zn('M150 280H498V500H150Z', h), [[176, 300], [472, 300], [160, 356], [488, 356]].map(([x, y]) => ze(x, y, 32, 32, h)).join('')];
  if (v === 9) return [zp('M150 250Q100 420 84 560Q76 650 130 664Q190 660 200 560H448Q458 660 518 664Q572 650 564 560Q548 420 498 250Z', h) + zs('M518 662Q572 650 564 560Q550 420 500 260Q520 460 518 662Z') + zl('M130 520Q122 580 134 624M518 520Q526 580 514 624', 8, ZO, 'opacity=".2"'), zp('M168 262Q146 380 158 470Q206 420 218 290Z', h) + zp('M480 262Q502 380 490 470Q442 420 430 290Z', h)];
  return ['', ''];
}
const GKEYS = new Map(), GSTY = document.head.appendChild(document.createElement('style')), GOK = Promise.resolve();
const sansAmi = k => k.replace(/^(L:\d+\.\d+\.\d+)\.\d+/, (m, a) => a + '.0'); // portraits ronds : l'ami serait coupé au bord
function zMarin(key, vif, id, lids) { // vif : les morceaux sont séparés pour bouger ; lids : seulement les paupières
  const [v, c, t, k, a, cv, cc, ct, tt = 0, g0 = 0, pp = v === 1 ? 3 : 0] = key.slice(2).split('.').map(Number), fem = pp > 2, tn = pp % 3, sk = ZSK[tn], nz = ZNZ[tn], hr = zc(cv) || (tn ? '#2F2748' : ZHR[v] || '#9A5530'), hd = tn ? '#2F2748' : hr;
  const g = (cl, h, x = '') => vif ? `<g class="${cl}" ${x}>${h}</g>` : h, bar = [0, 2, 3].includes(v), mou = v === 4 || v === 5, md = (v * 5 + pp * 3) % 4, ex = fem ? 262 : 260, ex2 = 648 - ex, R = fem ? 37 : 35, RY = fem ? 46 : 43, EY = 344, lk = [[6, 4], [-6, 4], [4, 5], [5, 0]][md];
  const tete = fem ? 'M170 280Q160 508 324 512Q488 508 478 280Z' : 'M158 280Q156 506 324 508Q492 506 490 280Z', cl = id + 'h';
  const lid = [ex, ex2].map(x => zp(`M${x - R} ${EY}Q${x - R} ${EY - RY} ${x} ${EY - RY}Q${x + R} ${EY - RY} ${x + R} ${EY}Q${x + R} ${EY + RY} ${x} ${EY + RY}Q${x - R} ${EY + RY} ${x - R} ${EY}Z`, sk, 9) + zl(`M${x - R + 4} ${EY + 10}Q${x} ${EY + 30} ${x + R - 4} ${EY + 10}`, 10)).join('');
  const hat = zHat(c, cc);
  if (lids) return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 648 735">${lid}${ze(324, 390, fem ? 20 : 42, fem ? 15 : 33, nz, fem ? 9 : 11)}${hat}</svg>`;
  const [H0, H1] = zHair(v, hr), oeil = [ex, ex2].map(x => ze(x, EY, R, RY, '#fff', 9)).join(''), pup = [ex, ex2].map(x => ze(x + lk[0], EY + lk[1], R * .52, RY * .52, '#2A1A3E', 0) + ze(x + lk[0] + 6, EY + lk[1] - 9, 6.500, 7, '#fff', 0)).join('');
  const half = !fem && (v === 4 || v === 10) ? [ex, ex2].map((x, i) => zp(`M${x - R - 1} ${EY - 8}Q${x - R + 2} ${EY - RY} ${x} ${EY - RY}Q${x + R - 2} ${EY - RY} ${x + R + 1} ${EY - 8}Z`, sk, 9)).join('') : '';
  const cils = fem ? zl(`M${ex - R + 4} ${EY - 28}L${ex - R - 14} ${EY - 40}M${ex2 + R - 4} ${EY - 28}L${ex2 + R + 14} ${EY - 40}M${ex - R - 1} ${EY - 10}L${ex - R - 20} ${EY - 14}M${ex2 + R + 1} ${EY - 10}L${ex2 + R + 20} ${EY - 14}`, 8) : '';
  const nez = fem ? ze(324, 402, 20, 15, nz, 9) : ze(324, 390, 42, 33, nz) + ze(311, 380, 11, 7, '#fff', 0, 'opacity=".5"');
  const my = bar ? 458 : 442, mw = bar ? 46 : 44, ferme = mou ? (v === 4 ? zl('M292 490Q324 504 356 490', 9) : zl('M296 484Q324 498 352 484', 9)) : md === 1 ? zl(`M${324 - mw} ${my}Q${340} ${my + 38} ${324 + mw} ${my - 8}`, 11) : zl(`M${324 - mw} ${my}Q324 ${my + 40} ${324 + mw} ${my}`, 11);
  const ouvert = zp(`M${324 - mw - 8} ${my - 6}Q324 ${my + 18} ${324 + mw + 8} ${my - 6}Q${324 + mw} ${my + 50} 324 ${my + 52}Q${324 - mw} ${my + 50} ${324 - mw - 8} ${my - 6}Z`, '#6B1B2B', 9) + zn(`M${324 - 30} ${my + 34}Q324 ${my + 14} ${324 + 30} ${my + 34}Q344 ${my + 47} 324 ${my + 47}Q304 ${my + 47} ${324 - 30} ${my + 34}Z`, '#FF7B7B');
  const plein = a === 1 || a === 3, bouche = plein ? (a === 1 && !mou ? ferme : '') : vif && !mou ? `<g class="zm1">${ferme}</g><g class="zm2">${ouvert}</g>` : !mou && md % 2 === 0 ? ouvert : ferme;
  const joues = bar || mou ? '' : ze(216, 430, 23, 14, ZJ[tn], 0, 'opacity=".75"') + ze(432, 430, 23, 14, ZJ[tn], 0, 'opacity=".75"');
  const oy = v === 7 || v === 8 || v === 9, oreilles = oy ? '' : ze(150, 366, 33, 41, sk) + ze(498, 366, 33, 41, sk) + zl('M144 352Q160 362 148 382M504 352Q488 362 500 382', 7, ZO, 'opacity=".35"');
  const sour = c === 4 || c === 3 ? '' : '', objT = a === 1 ? zg(bar ? 366 : 362, bar ? 474 : mou ? 494 : 462, 1, ZOB[1]()) : a === 3 ? zg(324, bar ? 474 : mou ? 496 : 462, 1.12, ZOB[3]()) : '', objH = a === 4 ? zg(446, c === 3 ? 150 : c === 5 ? 130 : 168, 1.05, ZOB[4]()) : a === 6 ? zg(448, c === 3 ? 160 : c === 5 ? 150 : 200, 1.05, ZOB[6]()) : a === 2 ? zg(oy ? 134 : 146, oy ? 452 : 420, 1.05, ZOB[2]()) : '';
  const corps = zBody(t, ct, sk, fem, tt, a, id), ami = k ? zg((vif ? 566 : 552) - (fem ? 18 : 0), 572, vif ? .98 : .86, ZK[k]()) : '';
  const avant = `<clipPath id="${cl}"><path d="${tete}"/></clipPath>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 648 735" ${vif ? 'class="im mzv" overflow="visible" aria-hidden="true"' : ''}>${avant}${g('zh', H0)}${g('zb', corps)}${g('zh', oreilles + zp(tete, sk) + `<g clip-path="url(#${cl})">${zs(fem ? 'M440 270Q452 470 330 512H500V270Z' : 'M448 270Q462 470 330 510H504V270Z', .13)}</g>` + joues + H1 + bouche + oeil + g('zy', pup) + half + cils + (vif ? `<g class="zl">${lid}</g>` : '') + nez + objT + hat + objH)}${ami ? g('zf', ami) : ''}</svg>`;
}
let ZID = 0;
const zURI = s => `url("data:image/svg+xml,${encodeURIComponent(s).replace(/[()']/g, c => "%" + c.charCodeAt(0).toString(16))}")`;
function gLook(key, mini, vif) {
  if (vif) return zMarin(key, 1, 'z' + ++ZID);
  let id = GKEYS.get(key); if (!id) { id = 'k' + GKEYS.size; GKEYS.set(key, id); GSTY.sheet.insertRule(`.mz.${id}{background-image:${zURI(zMarin(key, 0, id))}}`); GSTY.sheet.insertRule(`.mb.${id}{background-image:${zURI(zMarin(key, 0, id, 1))}}`); }
  const n = +id.slice(1); return `<i class="im mz ${id}"></i>${mini ? '' : `<i class="im mb ${id}" style="animation-duration:${(3.7 + n % 5 * .55).toFixed(2)}s;animation-delay:${(-performance.now() / 1000 - n * 1.3).toFixed(2)}s"></i>`}`;
}
{ const ic = (n, h, b) => GSTY.sheet.insertRule(`.ob-${n}{background-image:${zURI(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${b}">${h}</svg>`)}}`); for (let i = 1; i < 7; i++) ic('k' + i, ZK[i](), i > 4 ? '-104 -196 208 208' : '-100 -166 200 200'); ic('h6', zHat(6, 0), '94 10 460 330'); for (let i = 1; i < 7; i++) ic('a' + i, ZOB[i](), ['', '-22 -86 160 160', '-30 -30 60 60', '-84 -84 168 168', '-56 -56 112 112', '-58 -62 116 116', '-56 -56 112 112'][i]); for (let i = 1; i < 8; i++) ic('d' + i, ZTT[i](), '-58 -58 116 116'); }
let DECOR = () => {};
// ---------- tout le jeu en dessin animé : poissons, logo, objets et décors sont tracés ici, puis servis comme des images
{
const GL = {"0":[726,"M121 -59Q30 -136 30 -360Q30 -576 125 -653Q172 -691 228 -706Q284 -721 362 -721Q441 -721 498 -706Q554 -691 601 -653Q696 -576 696 -360Q696 -136 605 -59Q559 -20 502 -6Q446 9 363 9Q280 9 224 -6Q167 -20 121 -59ZM342 -161Q350 -148 364 -148Q377 -148 385 -162Q393 -175 398 -221Q403 -267 403 -352Q403 -437 398 -484Q393 -532 385 -548Q377 -563 364 -563Q350 -563 342 -548Q322 -514 322 -352Q322 -191 342 -161Z"],"1":[453,"M134 -24V-456H32Q15 -456 15 -529Q15 -602 32 -661Q37 -680 138 -696Q239 -712 293 -712Q347 -712 365 -708Q383 -704 392 -698Q401 -693 406 -686Q413 -675 413 -665V-24Q413 -13 352 -6Q291 0 230 0Q169 0 152 -6Q134 -11 134 -24Z"],"2":[614,"M99 -451Q71 -451 50 -517Q30 -583 30 -644Q30 -658 61 -676Q92 -693 155 -707Q218 -721 292 -721Q579 -721 579 -520Q579 -464 555 -415Q531 -366 502 -336Q473 -307 434 -282Q389 -254 348 -238H548Q554 -238 561 -232Q568 -227 576 -200Q584 -174 584 -134Q584 -95 579 -68Q574 -42 567 -30Q552 -3 540 -1L535 0H97Q34 0 34 -197Q34 -219 164 -318Q213 -354 254 -397Q295 -440 295 -467Q295 -497 250 -497Q205 -497 156 -474Q106 -451 99 -451Z"],"3":[609,"M570 -534Q570 -433 490 -383Q501 -378 518 -359Q536 -340 548 -321Q579 -272 579 -205Q579 -95 500 -43Q421 9 283 9Q215 9 154 -2Q94 -14 62 -28Q30 -43 30 -55Q30 -110 42 -152Q54 -194 69 -212Q84 -229 98 -229Q102 -229 151 -211Q200 -193 248 -193Q295 -193 295 -223Q295 -264 194 -267Q154 -268 150 -269Q129 -276 129 -357Q129 -438 150 -446Q154 -448 194 -448Q295 -450 295 -489Q295 -519 252 -519Q208 -519 155 -498Q102 -477 97 -477Q74 -477 55 -544Q36 -611 36 -639Q36 -665 94 -692Q158 -721 282 -721Q570 -721 570 -534Z"],"4":[618,"M299 -24V-147H49Q15 -147 15 -313Q15 -332 96 -476Q178 -620 209 -665Q221 -682 299 -697Q377 -712 451 -712Q578 -712 578 -665V-24Q578 -13 517 -6Q456 0 395 0Q334 0 316 -6Q299 -11 299 -24ZM316 -303 317 -521 247 -303Z"],"5":[611,"M30 -67Q30 -132 48 -184Q66 -237 88 -237Q94 -237 152 -212Q210 -188 238 -188Q266 -188 282 -197Q297 -206 297 -221Q297 -276 94 -286Q59 -288 59 -500Q59 -712 92 -712H534Q560 -712 560 -632Q560 -584 550 -526Q541 -469 518 -469H238V-424Q431 -424 514 -362Q581 -311 581 -212Q581 -113 507 -52Q433 9 270 9Q164 9 97 -15Q30 -39 30 -67Z"],"6":[662,"M614 -365Q632 -311 632 -255Q632 -199 628 -170Q623 -142 606 -107Q588 -72 558 -48Q529 -24 474 -8Q420 9 347 9Q190 9 110 -78Q30 -164 30 -358Q30 -551 105 -636Q180 -722 333 -722Q438 -722 516 -706Q593 -691 593 -670Q593 -644 574 -579Q554 -514 538 -514Q533 -514 508 -519Q440 -533 384 -533Q328 -533 312 -506Q296 -478 296 -425Q300 -430 309 -438Q318 -445 357 -458Q396 -471 446 -471Q495 -471 530 -456Q564 -442 584 -420Q603 -398 614 -365ZM331 -347Q302 -347 302 -240Q302 -132 331 -132Q362 -132 362 -240Q362 -347 331 -347Z"],"7":[539,"M106 -24Q106 -45 241 -470H36Q22 -470 14 -518Q10 -541 10 -579Q10 -617 20 -664Q31 -712 54 -712H456Q505 -712 518 -690Q529 -673 529 -646Q529 -618 506 -513Q483 -408 446 -255Q410 -102 394 -24Q391 -13 328 -6Q264 0 202 0Q140 0 123 -6Q106 -11 106 -24Z"],"8":[659,"M629 -224Q629 9 330 9Q30 9 30 -224Q30 -329 78 -382Q65 -397 54 -434Q43 -472 43 -509Q43 -624 116 -672Q189 -721 329 -721Q469 -721 542 -672Q616 -624 616 -509Q616 -472 605 -434Q594 -397 581 -382Q629 -329 629 -224ZM297 -217Q297 -167 305 -152Q313 -136 330 -136Q346 -136 354 -152Q361 -167 361 -217Q361 -267 354 -284Q346 -300 330 -300Q313 -300 305 -284Q297 -267 297 -217ZM330 -456Q361 -456 361 -516Q361 -575 330 -575Q297 -575 297 -516Q297 -456 330 -456Z"],"9":[662,"M205 -252Q119 -252 74 -314Q30 -377 30 -479Q30 -565 86 -636Q116 -675 175 -698Q234 -722 315 -722Q474 -722 553 -640Q632 -558 632 -359Q632 -160 558 -76Q484 9 329 9Q221 9 145 -4Q69 -18 69 -39Q69 -64 88 -129Q108 -194 124 -194Q129 -194 154 -190Q227 -180 280 -180Q334 -180 350 -208Q366 -237 366 -284Q352 -273 304 -262Q257 -252 205 -252ZM331 -376Q360 -376 360 -478Q360 -581 331 -581Q300 -581 300 -478Q300 -376 331 -376Z"],"?":[599,"M89 -441Q61 -441 40 -508Q20 -574 20 -635Q20 -649 51 -666Q82 -684 145 -698Q208 -711 282 -711Q569 -711 569 -511Q569 -454 546 -412Q522 -371 489 -352Q422 -315 366 -314L343 -313Q343 -302 348 -278Q353 -254 353 -236Q353 -220 298 -212Q244 -203 204 -203Q143 -203 128 -233Q114 -263 114 -360Q114 -383 200 -394Q232 -399 258 -415Q285 -431 285 -459Q285 -487 240 -487Q195 -487 146 -464Q96 -441 89 -441ZM246 -169Q314 -169 350 -152Q386 -134 386 -79Q386 11 246 11Q106 11 106 -79Q106 -169 246 -169Z"],"L":[544,"M124 0Q74 0 57 -6Q40 -11 40 -24V-646Q40 -668 98 -690Q156 -711 228 -711Q292 -711 312 -684Q319 -674 319 -664V-221Q441 -229 503 -229Q524 -229 524 -162Q524 -96 515 -48Q506 0 491 0Z"],"A":[738,"M10 -48Q10 -72 99 -354Q188 -637 201 -680Q206 -693 282 -702Q357 -710 444 -710Q530 -710 539 -680Q728 -52 728 -42Q728 -32 716 -22Q688 0 605 0Q428 0 424 -42L417 -107H321L316 -51Q314 -22 286 -11Q257 0 183 0Q109 0 60 -14Q10 -27 10 -48ZM396 -297 381 -477H359L342 -297Z"],"C":[656,"M81 -130Q30 -216 30 -352Q30 -443 58 -513Q87 -583 128 -621Q168 -659 220 -682Q304 -720 389 -720Q511 -720 564 -700Q588 -691 607 -672Q626 -653 626 -617Q626 -581 608 -526Q591 -471 558 -471Q548 -471 484 -487Q420 -503 397 -503Q362 -503 338 -464Q313 -425 313 -353Q313 -281 334 -241Q356 -201 391 -201Q416 -201 482 -222Q547 -242 558 -242Q589 -242 606 -185Q624 -128 624 -93Q624 -58 602 -38Q581 -17 541 -8Q501 2 460 6Q418 9 378 9Q339 9 318 7Q296 5 261 -3Q226 -11 197 -25Q168 -39 136 -66Q103 -93 81 -130Z"],"R":[716,"M320 -29Q320 -16 259 -8Q198 0 136 0Q75 0 58 -7Q40 -14 40 -29V-672Q40 -698 106 -709Q171 -720 271 -720Q371 -720 400 -720Q430 -719 470 -716Q510 -713 534 -706Q557 -699 586 -688Q614 -677 630 -660Q646 -642 661 -618Q688 -575 688 -496Q688 -416 662 -362Q635 -307 591 -279Q706 -98 706 -49Q706 0 509 0Q452 0 430 -5Q408 -10 402 -27L337 -233L320 -234ZM320 -388H346Q404 -388 404 -478Q404 -524 388 -543Q373 -562 353 -562H320Z"],"I":[359,"M40 -24V-646Q40 -668 98 -690Q156 -711 228 -711Q292 -711 312 -684Q319 -674 319 -664V-24Q319 -13 258 -6Q197 0 136 0Q74 0 57 -6Q40 -11 40 -24Z"],"É":[615,"M552 0H128Q79 0 62 -7Q45 -14 45 -29V-662Q45 -688 68 -699Q92 -710 153 -710H555Q576 -710 576 -640Q576 -571 567 -534Q558 -498 543 -498Q478 -498 324 -511V-444Q472 -450 517 -450Q544 -450 544 -387Q544 -324 534 -292Q523 -259 505 -259L324 -263V-199Q498 -212 564 -212Q585 -212 585 -142Q585 -72 576 -36Q567 0 552 0ZM417 -910Q440 -910 464 -872Q487 -834 487 -778Q487 -763 400 -752Q314 -740 257 -740Q238 -740 222 -764Q207 -788 207 -820Q207 -851 282 -880Q356 -910 417 -910Z"],"E":[610,"M547 0H123Q74 0 57 -7Q40 -14 40 -29V-662Q40 -688 64 -699Q87 -710 148 -710H550Q571 -710 571 -640Q571 -571 562 -534Q553 -498 538 -498Q473 -498 319 -511V-444Q467 -450 512 -450Q539 -450 539 -387Q539 -324 528 -292Q518 -259 500 -259L319 -263V-199Q493 -212 559 -212Q580 -212 580 -142Q580 -72 571 -36Q562 0 547 0Z"]};
const wd = (t, z, sp = 0) => [...t].reduce((a, c) => a + GL[c][0] * z / 1000 + sp, -sp);
const zt = (t, x, y, z, f, w = 0, sp = 0, s = ZO) => { let X = x - wd(t, z, sp) / 2; return [...t].map(c => { const h = `<path transform="translate(${X.toFixed(1)} ${(y + z * .35).toFixed(1)}) scale(${z / 1000})" d="${GL[c][1]}" fill="${f}" ${w ? `stroke="${s}" stroke-width="${w * 1000 / z}" stroke-linejoin="round" paint-order="stroke"` : ''}/>`; X += GL[c][0] * z / 1000 + sp; return h; }).join(''); };
const J = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join(''), R = (x, y, w, h, r, f, sw = 11) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${sw ? `stroke="${ZO}" stroke-width="${sw}" stroke-linejoin="round"` : ''}/>`;
// ---- les yeux et leurs états : L et R regardent de côté, B cligne, W s'écarquille
const yeux = (s, xs, y, r, ry, o = {}) => { const { dx = 3, dy = 3, lid, sk = '#ccc', t = 0, h = 4 } = o; return xs.map((x, i) => { const sg = i ? -1 : 1; if (s === 'B') return ze(x, y, r, ry, sk, 8) + zl(`M${x - r + 4} ${y + 6}Q${x} ${y + ry * .62} ${x + r - 4} ${y + 6}`, 9);
  const W = s === 'W', a = W ? r * 1.1 : r, b = W ? ry * 1.12 : ry, px = x + (s === 'L' ? -r * .4 : s === 'R' ? r * .4 : W ? 0 : dx), py = y + (W ? 0 : dy), q = W ? .42 : .54;
  return ze(x, y, a, b, '#fff', 8) + ze(px, py, r * q, ry * q, '#2A1A3E', 0) + ze(px + r * .16, py - ry * .22, r * .18, r * .2, '#fff', 0) + (lid && !W ? zp(`M${x - r - 2} ${y - h - t * sg}Q${x - r + 2} ${y - ry - 2} ${x} ${y - ry - 3}Q${x + r - 2} ${y - ry - 2} ${x + r + 2} ${y - h + t * sg}Z`, lid, 8) : ''); }).join(''); };
const corps = 'M92 420Q70 236 118 158Q152 104 200 104Q248 104 282 158Q330 236 308 420Z', ventre = 'M112 420Q104 262 200 256Q296 262 288 420Z', omb = 'M262 132Q330 230 308 420H262Q288 240 262 132Z';
const ecai = c => zl('M112 210Q120 222 130 210M106 236Q114 248 124 236M288 210Q280 222 270 210M294 236Q286 248 276 236', 6, c), nez = (y, c = '#F39A72', a = 27, b = 21) => ze(200, y, a, b, c, 9) + ze(192, y - 6, 7, 4, '#fff', 0, 'opacity=".5"');
const bras = (d, c, w = 44) => zl(d, w) + zl(d, w - 19, c), main = (x, y, c, r = 25) => ze(x, y, r, r - 1, c, 9), joue = (a, b, y, c = '#FF8FA3') => ze(a, y, 13, 8, c, 0, 'opacity=".75"') + ze(b, y, 13, 8, c, 0, 'opacity=".75"');
const rire = (x, y, a, b) => zp(`M${x - a} ${y}Q${x} ${y + b * .34} ${x + a} ${y}Q${x + a * .9} ${y + b} ${x} ${y + b}Q${x - a * .9} ${y + b} ${x - a} ${y}Z`, '#6B1B2B', 9) + zn(`M${x - a * .56} ${y + b * .82}Q${x} ${y + b * .34} ${x + a * .56} ${y + b * .82}Q${x + a * .3} ${y + b * .95} ${x} ${y + b * .95}Q${x - a * .3} ${y + b * .95} ${x - a * .56} ${y + b * .82}Z`, '#FF7B7B'), sourit = (x, y, a, b, w = 10) => zl(`M${x - a} ${y}Q${x} ${y + b} ${x + a} ${y}`, w);
const couronne = (x, y, s) => zg(x, y, s, zp('M-92 36L-108-56L-58-18L0-78L58-18L108-56L92 36Q0 8-92 36Z', '#FFC928') + zs('M58-18L108-56L92 36L56 26Z') + [[-108, -58, '#5CC4FF'], [0, -78, '#FF5C6C'], [108, -58, '#5CC4FF']].map(([a, b, c]) => ze(a, b, 13, 13, c, 8)).join('') + ze(0, 0, 13, 15, '#E5303E', 8) + ze(-54, 8, 9, 10, '#5CC4FF', 7) + ze(54, 8, 9, 10, '#5CC4FF', 7));
const bouee = (d, w = 66, a = 45, c = '#E5484D') => `<path d="${d}" fill="none" stroke="${ZO}" stroke-width="${w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#FFF8EA" stroke-width="${a}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${a}" stroke-dasharray="36 36"/>`;
const bateau = `${zl('M255 24V196', 13)}${zl('M255 24V196', 5, '#C98243')}${zl('M255 34L360 128', 7)}${zp('M259 14L306 24L259 48Z', '#E5484D', 8)}${R(74, 44, 30, 54, 5, '#E0A05A', 9)}${R(80, 98, 118, 96, 6, '#FFF8EA', 9)}${zs('M170 100H196V192H170Z', .13)}${R(64, 84, 146, 24, 8, '#F0A03C', 9)}${R(94, 124, 32, 32, 5, '#9ADCFF', 7)}${R(144, 124, 32, 32, 5, '#9ADCFF', 7)}${zp('M8 160Q90 200 190 196Q300 194 372 152Q372 230 342 274Q190 292 40 274Q14 230 8 160Z', '#2E6FD8', 10)}${zn('M23 232Q190 252 359 232Q354 254 341 270Q190 286 42 270Q28 254 23 232Z', '#E5484D')}${zs('M300 184Q340 172 372 152Q372 230 342 274Q310 280 280 281Q330 240 300 184Z')}${[92, 160, 228].map((x, i) => ze(x, 226, 17, 17, i === 1 ? '#fff' : '#E5484D', 8) + ze(x, 226, 6, 6, '#2E6FD8', 6)).join('')}`;
const thon = (s, haut, cl = '#1E63D6', low = '') => zp(corps, cl) + ecai('#123F94') + zp(ventre, '#F1F6FF') + zs(omb) + low + yeux(s, [158, 242], 190, 31, 34, { dx: 5, dy: 2, lid: '#174FB0', sk: '#174FB0', t: 8, h: 0 }) + zl('M120 156Q148 136 184 158M280 156Q252 136 216 158', 14) + nez(234) + zp('M138 266Q196 292 262 258Q262 314 204 318Q146 314 138 266Z', '#6B1B2B', 9) + zn('M168 306Q200 284 238 300Q222 314 204 314Q182 314 168 306Z', '#FF7B7B') + haut;
const P = {
chat: s => zp('M44 384Q28 352 70 344L330 340Q384 346 380 384Q210 396 44 384Z', '#9B5BE0') + zs('M200 366L378 360Q384 374 380 384Q300 390 200 390Z') + zp('M150 344Q118 232 190 170Q268 112 342 174Q398 236 356 344Z', '#3FA4EC') + zs('M330 168Q398 236 356 344H300Q356 250 330 168Z') + [34, 15].map((w, i) => zl('M326 262Q322 200 262 204Q206 214 212 270Q222 318 270 312Q306 300 298 262Q286 238 262 250Q250 262 262 274', w, i ? '#FFE9BE' : ZO)).join('')
  + zp('M58 372Q48 300 62 232H150Q160 300 148 372Z', '#B57BF0') + zs('M126 240H150Q160 300 148 370H116Q134 300 126 240Z') + zp('M66 240Q60 190 70 172H88Q94 200 92 240Z', '#B57BF0') + zp('M120 240Q118 200 126 172H144Q152 200 146 240Z', '#B57BF0') + yeux(s, [72, 142], 158, 31, 34, { dx: 2, dy: 9, lid: '#9B5BE0', sk: '#9B5BE0', t: -9, h: 0 }) + zl('M80 318Q104 296 130 316', 10) + joue(66, 142, 292, '#F28CC8')
  + zp('M44 88Q18 84 26 58Q38 38 62 46Q78 12 116 24Q144 10 164 38Q196 38 192 68Q186 92 160 90Z', '#E9EEF8') + zs('M44 88Q30 88 26 72Q110 80 190 60Q194 90 160 90Z', .12) + [[62, 112], [112, 118], [160, 112]].map(([x, y]) => zp(`M${x} ${y - 14}Q${x + 12} ${y + 4} ${x} ${y + 9}Q${x - 12} ${y + 4} ${x} ${y - 14}Z`, '#5CC4FF', 6)).join(''),
mouton: s => bras('M112 290Q46 300 48 232L62 186', '#22AE9F') + bras('M288 290Q354 300 352 232L338 186', '#22AE9F') + zp('M36 206L78 214L72 242L32 234Z', '#E5484D', 8) + zp('M364 206L322 214L328 242L368 234Z', '#E5484D', 8) + zp(corps, '#22AE9F') + zp(ventre, '#F4FBF6') + zs(omb) + main(64, 172, '#22AE9F')
  + zp('M116 142Q118 58 200 52Q282 58 284 142Z', '#E5484D') + zs('M244 62Q284 88 284 142H252Q264 100 244 62Z') + zp('M104 124Q200 96 296 124Q306 130 304 144L300 160Q200 130 100 160L96 144Q94 130 104 124Z', '#FF6B62') + zp('M186 54Q178 22 206 10Q210 30 218 54Z', '#22AE9F', 9) + yeux(s, [164, 236], 204, 29, 32, { dx: 0, sk: '#1A8F86' }) + zl('M126 172L186 186M274 172L214 186', 15) + nez(242, '#F39A72', 24, 19) + rire(200, 284, 50, 50)
  + zl('M300 150H384', 21) + zl('M300 150H384', 8, '#C9D2E2') + R(288, 106, 26, 88, 4, '#8C97B2', 9) + R(368, 106, 26, 88, 4, '#8C97B2', 9) + main(341, 156, '#22AE9F'),
ane: s => bras('M288 300Q360 300 352 226L344 184', '#C98A3E') + zp(corps, '#C98A3E') + ecai('#94591F') + zp(ventre, '#FFF1D8') + zs(omb) + bras('M110 296Q58 312 66 356', '#C98A3E') + ze(344, 128, 41, 41, '#FFC928') + ze(344, 128, 26, 26, '#FFE27A', 7) + main(344, 176, '#C98A3E') + bouee('M92 352Q200 404 308 352')
  + yeux(s, [158, 242], 204, 29, 31, { dx: 0, dy: 6, lid: '#A86C28', sk: '#A86C28', h: 0 }) + zl('M124 164Q152 152 182 170M276 164Q248 152 218 170', 13) + nez(246, '#F39A72', 29, 23) + zl('M152 306Q200 270 248 306', 11) + zp('M58 156Q96 106 118 104Q124 32 200 28Q276 32 282 104Q304 106 342 156Q346 172 322 168Q200 124 78 168Q54 172 58 156Z', '#FFD84A') + zs('M250 40Q282 64 282 104Q304 106 342 156Q342 168 326 168Q290 150 256 146Q272 90 250 40Z') + zp('M118 100Q200 78 282 100L284 122Q200 98 116 122Z', '#2E6FD8'),
cochon: s => bras('M286 306Q356 300 344 226', '#3C78D8') + zp(corps, '#3C78D8') + ecai('#1F4C9C') + zp('M94 420Q84 320 104 290Q200 340 296 290Q316 320 306 420Z', '#26366F') + zp('M150 306L200 384L250 306L200 318Z', '#FFF8EA', 9) + zs(omb) + zp('M62 292Q92 268 124 290L118 318Q90 308 60 320Z', '#FFC928', 9) + zp('M338 292Q308 268 276 290L282 318Q310 308 340 320Z', '#FFC928', 9)
  + yeux(s, [158, 242], 206, 29, 32, { dx: 4, dy: 2, lid: '#2D62B8', sk: '#2D62B8', t: 5, h: 6 }) + nez(246, '#F39A72', 29, 23) + zp('M200 262Q164 248 134 272Q106 292 76 270Q82 318 134 316Q178 314 200 288Q222 314 266 316Q318 318 324 270Q294 292 266 272Q236 248 200 262Z', '#fff') + zs('M200 288Q222 314 266 316Q318 318 324 270Q312 298 270 298Q226 298 200 288Z', .13) + sourit(200, 328, 18, 14, 9)
  + zp('M92 126Q82 70 138 50Q200 28 262 50Q318 70 308 126Q200 98 92 126Z', '#fff') + zs('M258 50Q318 70 308 126L278 120Q292 80 258 50Z', .13) + zp('M98 120Q200 92 302 120L298 152Q200 124 102 152Z', '#26366F') + zp('M116 148Q200 120 284 148Q290 172 260 170Q200 148 140 170Q110 172 116 148Z', '#151D42') + zg(200, 112, .72, zAnc(ZO, 19) + zAnc('#FFC928', 9)) + `<g transform="translate(10 8) rotate(14 330 200) scale(1 .92)">${R(306, 86, 48, 64, 3, '#C98243', 9)}${R(312, 150, 36, 64, 3, '#E0A05A', 9)}${R(300, 74, 60, 22, 4, '#FFC928', 9)}${R(306, 142, 48, 16, 3, '#FFC928', 8)}</g>` + main(344, 214, '#3C78D8'),
cheval: s => zp('M70 420Q40 330 100 274H300Q360 330 330 420Z', '#D5303E') + zs('M290 274H300Q360 330 330 420H280Z') + bras('M292 312Q362 306 346 236', '#1E63D6') + R(330, 128, 32, 82, 3, '#FFF8EA', 9) + zp('M346 60Q374 98 346 118Q318 98 346 60Z', '#FF8A1F', 8) + zn('M346 88Q358 104 346 112Q334 104 346 88Z', '#FFE27A') + zp('M312 204Q346 222 380 204L370 226H322Z', '#FFC928', 9)
  + thon(s, zp('M84 318Q74 296 100 296Q200 346 300 296Q326 296 316 318Q330 340 306 346Q290 374 262 360Q236 384 208 368Q176 384 150 362Q120 374 104 348Q74 344 84 318Z', '#fff') + [[116, 326], [146, 346], [172, 358], [236, 356], [262, 340], [290, 324]].map(([x, y]) => ze(x, y, 6, 9, ZO, 0)).join('') + zp('M200 326L220 348L200 372L180 348Z', '#E5303E', 8) + couronne(200, 94, 1)) + bras('M108 306Q52 316 66 366', '#1E63D6') + main(346, 236, '#1E63D6'),
crevette: s => { const d = 'M184 128Q346 104 346 232Q338 356 214 356Q180 356 156 340'; return '<g transform="translate(4 0) scale(.95)">' + zl(d, 116) + zl(d, 95, '#FF9A5C') + zl('M262 82L250 158M330 118L286 178M386 186L306 204M392 268L308 244M340 356L286 286M262 398L250 314M196 398L204 316', 8, ZO, 'opacity=".28"') + zp('M168 336Q120 300 92 318Q104 340 124 346Q96 356 98 384Q138 392 174 366Z', '#F2553C') + bras('M126 236Q84 262 76 212', '#FF9A5C', 38) + zl('M118 96Q88 36 24 42M172 88Q206 22 290 40', 15) + zl('M118 96Q88 36 24 42M172 88Q206 22 290 40', 6, '#F2553C')
  + ze(146, 176, 84, 88, '#FFAA72') + zs('M196 108Q240 176 186 252Q212 180 196 108Z') + yeux(s, [116, 184], 156, 33, 37, { dx: -3, sk: '#F28A4B' }) + zl('M82 110L124 104M218 110L178 104', 13) + joue(92, 206, 206) + rire(148, 206, 36, 38) + zl('M28 124Q18 108 30 96M54 124Q44 108 56 96', 8, '#fff') + zl('M36 176Q8 172 12 196Q16 216 38 210', 11) + R(34, 146, 66, 70, 9, '#fff', 9) + ze(67, 180, 15, 15, '#E5484D', 0) + main(94, 208, '#FF9A5C', 20) + '</g>'; },
sardine: s => bras('M112 284Q52 262 62 320', '#6FB7E8') + bras('M288 284Q348 262 338 320', '#6FB7E8') + zp('M178 72Q178 28 206 8Q222 40 220 72Z', '#3B8FD6', 9) + zp('M104 380Q90 210 124 132Q154 68 200 64Q246 68 276 132Q310 210 296 380Z', '#D9E8F5') + zp('M124 132Q154 68 200 64Q246 68 276 132Q240 152 200 130Q160 152 124 132Z', '#3B8FD6', 9) + zs('M256 98Q312 210 296 380H262Q280 220 256 98Z') + zl('M126 262Q138 278 150 262Q162 278 174 262M226 262Q238 278 250 262Q262 278 274 262', 7, '#8FB2D1')
  + yeux(s, [162, 238], 182, 29, 32, { dx: 0, sk: '#B9D0E4' }) + zl('M130 142L182 148M270 142L218 148', 12) + ze(200, 216, 13, 10, '#8FB2D1', 7) + rire(200, 234, 28, 26) + zp('M30 300Q30 288 44 288H356Q370 288 370 300V322H30Z', '#E3E9F4', 9) + zp('M40 316H360V372Q360 390 342 390H58Q40 390 40 372Z', '#E5484D') + zs('M310 318H360V372Q360 390 342 390H300Z') + ze(200, 352, 84, 25, '#FFF8EA', 8) + zg(200, 352, 1.15, zFsh('#2E6FD8', 7)) + main(66, 316, '#6FB7E8', 22) + main(334, 316, '#6FB7E8', 22),
huitre: s => zp('M44 262Q-4 236 22 186Q10 128 62 114Q74 56 132 62Q166 18 200 34Q234 18 268 62Q326 56 338 114Q390 128 378 186Q404 236 356 262Z', '#C9BDE4') + zl('M200 250V74M160 250L128 100M240 250L272 100M118 250L70 150M282 250L330 150', 9, '#A593CC') + zs('M338 114Q390 128 378 186Q404 236 356 262H300Q360 190 338 114Z') + bras('M100 280Q44 268 56 212', '#FFD3C4', 38) + bras('M300 280Q352 280 340 226', '#FFD3C4', 38) + main(56, 200, '#FFD3C4', 22) + zp('M76 326Q74 176 200 170Q326 176 324 326Z', '#FFDDD0') + zs('M278 196Q326 240 324 326H290Q306 250 278 196Z')
  + yeux(s, [158, 242], 232, 28, 30, { dx: 4, lid: '#C486D6', sk: '#C486D6', h: 8 }) + zl('M128 216L106 206M132 204L116 188M272 216L294 206M268 204L284 188', 8) + zl('M134 190Q156 176 182 190M266 190Q244 176 218 190', 11, '#A8456E') + ze(200, 264, 14, 11, '#F39A8C', 8) + joue(126, 274, 268) + rire(200, 284, 30, 26) + zp('M36 316Q58 300 84 318Q112 300 142 318Q170 300 200 318Q230 300 258 318Q288 300 316 318Q342 300 364 316Q350 386 200 390Q50 386 36 316Z', '#A99BD0') + zl('M84 330Q104 360 140 376M200 330V380M316 330Q296 360 260 376', 8, '#8574B4') + ze(342, 196, 29, 29, '#fff') + ze(333, 187, 8, 8, '#F4D3FF', 0) + main(334, 226, '#FFD3C4', 20),
oursin: s => { const a = J(22, i => { const t = i * Math.PI / 11 - Math.PI / 2, q = t + Math.PI / 22, r = i % 2 ? 164 : 188; return `${i ? 'L' : 'M'}${(200 + Math.cos(t) * r).toFixed(0)} ${(206 + Math.sin(t) * r).toFixed(0)}L${(200 + Math.cos(q) * 112).toFixed(0)} ${(206 + Math.sin(q) * 112).toFixed(0)}`; }) + 'Z'; return zp(a, '#6A35B8') + ze(200, 210, 118, 116, '#8E54DC') + zs('M270 118Q330 210 270 304Q296 200 270 118Z') + yeux(s, [160, 240], 188, 30, 33, { dx: 0, dy: 5, sk: '#7A40C8' }) + zl('M128 156Q152 134 180 146M272 156Q248 134 220 146', 13) + nez(226, '#F39A72', 22, 17) + joue(122, 278, 232, '#F28CC8') + rire(200, 250, 38, 34)
  + bras('M96 274Q66 340 152 338', '#8E54DC', 40) + bras('M304 274Q334 340 248 338', '#8E54DC', 40) + bouee('M128 322Q200 350 272 322', 44, 26, '#22AE9F') + zp('M150 330L132 388H172L178 338Z', '#FFF8EA', 9) + zn('M141 352L176 356L175 372L136 370Z', '#22AE9F') + main(166, 326, '#8E54DC', 20) + main(234, 326, '#8E54DC', 20); },
homard: s => zl('M170 94Q150 26 84 24M230 94Q250 26 316 24', 19) + zl('M170 94Q150 26 84 24M230 94Q250 26 316 24', 8, '#E5383B') + bras('M110 280Q58 286 62 216', '#E5383B') + bras('M290 280Q342 286 338 216', '#E5383B') + zp(corps, '#E5383B') + zp('M112 336H288Q312 380 304 420H96Q88 380 112 336Z', '#2E6FD8') + zl('M104 262Q200 292 296 262M100 296Q200 326 300 296', 7, ZO, 'opacity=".25"') + zs(omb) + zp('M96 324Q200 350 304 324L306 352Q200 378 94 352Z', '#8A4E2B', 9) + ze(200, 350, 30, 23, '#FFC928', 9)
  + yeux(s, [158, 242], 186, 30, 33, { dx: 3, lid: '#B8262B', sk: '#B8262B', t: 9, h: 4 }) + zl('M122 150L184 170M278 150L216 170', 15) + nez(224, '#FFB08A', 24, 19) + rire(200, 254, 44, 44) + zp('M128 126Q200 104 272 126V146Q200 126 128 146Z', '#fff', 9)
  + [0, 1].map(i => `<g${i ? ' transform="translate(400 0) scale(-1 1)"' : ''}>${zp('M34 200H98V232Q66 242 34 232Z', '#fff', 9)}${zp('M22 196Q2 120 40 100Q84 84 108 112Q130 126 112 158Q108 184 98 200Q60 210 22 196Z', '#FFC928')}${zl('M108 122Q86 124 88 152', 8)}${zs('M22 196Q12 160 16 134Q40 180 104 178L98 200Q60 210 22 196Z')}</g>`).join(''),
fugu: s => { const pic = [[52, 140, -58], [38, 262, -100], [96, 88, -32], [348, 140, 58], [362, 262, 100], [304, 88, 32], [84, 338, -140], [316, 338, 140], [148, 378, -165], [252, 378, 165]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})">${zp('M-17 22L0-24L17 22Z', '#FFF8EA', 9)}</g>`).join(''); return zp('M70 206Q18 160 8 196Q26 206 6 222Q24 232 14 260Q48 262 76 240Z', '#F28A24') + zp('M330 206Q382 160 392 196Q374 206 394 222Q376 232 386 260Q352 262 324 240Z', '#F28A24') + pic + zp('M52 226Q56 92 200 88Q344 92 348 226Q342 376 200 382Q58 376 52 226Z', '#FFD23F') + zp('M58 262Q200 292 342 262Q326 376 200 382Q74 376 58 262Z', '#FFF8EA', 9) + zs('M290 116Q348 160 348 226Q342 350 250 376Q330 260 290 116Z')
  + yeux(s, [142, 258], 206, 34, 37, { dx: 3, lid: '#E0A81E', sk: '#E0A81E', t: 10, h: 6 }) + zl('M98 164L168 186M302 164L232 186', 16) + joue(96, 304, 258, '#FF9A7A') + ze(200, 266, 27, 24, '#F39A8C', 9) + ze(200, 268, 10, 9, '#6B1B2B', 0) + [[130, 318], [200, 340], [270, 318]].map(([x, y]) => zp(`M${x - 11} ${y + 9}L${x} ${y - 14}L${x + 11} ${y + 9}Z`, '#fff', 7)).join('') + zp('M112 128Q118 40 200 36Q282 40 288 128Z', '#2FB8AE') + zs('M250 48Q288 76 288 128H258Q268 88 250 48Z') + zp('M100 112Q200 82 300 112Q308 118 306 132L302 148Q200 116 98 148L94 132Q92 118 100 112Z', '#5CD3C6') + ze(200, 30, 24, 22, '#FFF6E5', 9); },
narval: s => zp('M258 110Q330 92 346 156Q372 214 346 286Q316 320 284 294Z', '#E5484D') + zp('M262 134Q318 124 328 174Q346 224 322 282Q300 306 280 286Z', '#FFC928', 8) + zp('M264 160Q302 158 308 196Q318 236 300 278Q288 292 276 278Z', '#4FC46A', 8) + zp('M170 122L200 8L230 122Z', '#FFF3D0', 9) + zl('M182 98L220 80M188 72L213 58M194 46L207 38', 8, '#E8B44A') + zp(corps, '#7D9BF0') + ecai('#5674D0') + zp(ventre, '#F6F4FF') + zs(omb) + bras('M108 300Q54 312 66 364', '#7D9BF0') + bras('M292 300Q346 312 334 364', '#7D9BF0') + zp('M166 112Q200 94 234 112L230 132Q200 118 170 132Z', '#FFC928', 9)
  + yeux(s, [158, 242], 194, 31, 34, { dx: 4, sk: '#6483DE' }) + zl('M124 152Q152 136 182 154M276 152Q248 136 218 154', 13) + nez(236, '#F39AB2', 24, 19) + joue(122, 278, 240) + rire(200, 268, 46, 44),
bt0: s => { const t = '#9A3FE0', v = [['M130 300Q50 300 52 210Q50 150 30 118', 1], ['M270 300Q350 300 348 210Q350 160 366 128', 1], ['M140 310Q60 330 30 292', 1], ['M260 310Q340 330 370 292', 1], ['M154 320Q100 392 48 366', 1], ['M246 320Q300 392 352 366', 1], ['M182 320Q176 380 150 386', 0], ['M218 320Q224 380 250 386', 0]]; return v.map(([d]) => zl(d, 56)).join('') + v.map(([d]) => zl(d, 36, t)).join('') + [[52, 230], [48, 186], [348, 230], [352, 186], [74, 270], [326, 270], [84, 372], [316, 372]].map(([x, y]) => ze(x, y, 7, 7, '#E3B4FF', 0)).join('') + zg(276, 6, .31, bateau) + zp('M104 280Q74 60 200 52Q326 60 296 280Q250 344 200 340Q150 344 104 280Z', t) + zs('M256 74Q326 130 296 280Q276 312 250 328Q292 200 256 74Z') + ze(160, 92, 18, 11, '#C98BFA', 0)
  + yeux(s, [158, 242], 180, 34, 37, { dx: 4, lid: '#7A28B8', sk: '#7A28B8', t: 10, h: 4 }) + zl('M118 142L186 162M282 142L214 162', 16) + rire(200, 238, 54, 52); },
bt1: s => zp('M58 170Q10 150 16 92Q52 88 72 118Q88 82 128 88Q132 144 92 168L104 262L48 258Z', '#F5A81E') + bras('M300 292Q366 300 356 214', '#FFC93A') + zp('M50 300Q50 124 206 120Q360 124 352 300Q340 382 204 384Q62 382 50 300Z', '#FFC93A') + zp('M66 290Q206 330 340 290Q340 376 204 382Q70 376 66 290Z', '#FFF6DC', 9) + zl('M112 326V368M158 334V378M204 336V380M250 334V378M296 326V368', 7, '#E8CE92') + zs('M296 142Q360 190 352 300Q344 360 262 378Q346 260 296 142Z')
  + yeux(s, [146, 262], 216, 34, 37, { dx: 2, sk: '#EFB01E' }) + zl('M106 168Q138 146 172 166M302 166Q270 146 236 166', 14) + joue(96, 312, 266, '#FF9A5C') + rire(204, 268, 72, 58) + zp('M126 138Q206 108 286 138L284 156Q206 128 128 156Z', '#fff', 9) + couronne(206, 90, .72) + ze(356, 146, 31, 31, '#FFE27A') + ze(356, 146, 18, 18, '#FFC928', 6) + main(354, 204, '#FFC93A', 23),
bt2: s => zp('M84 216Q34 176 16 206Q34 216 14 234Q32 244 22 274Q58 276 86 250Z', '#F0B24E') + zp('M316 216Q366 176 384 206Q366 216 386 234Q368 244 378 274Q342 276 314 250Z', '#F0B24E') + ze(200, 230, 134, 132, '#FFF0C2') + zs('M282 126Q370 230 268 344Q318 230 282 126Z', .12) + ze(290, 178, 17, 15, '#EBD69A', 0) + ze(306, 260, 12, 11, '#EBD69A', 0) + ze(104, 282, 13, 12, '#EBD69A', 0) + yeux(s, [150, 246], 212, 32, 34, { dx: 2, dy: 10, lid: '#B79AE8', sk: '#B79AE8', h: -4 }) + zl('M116 172Q142 160 172 174M280 172Q254 160 226 174', 12, '#7A55C0') + joue(106, 292, 250) + ze(198, 268, 21, 15, '#6B1B2B', 9)
  + zp('M96 142Q116 34 236 20Q314 24 326 92Q262 86 276 142Z', '#fff') + zn('M132 78L166 46L250 142H196ZM206 26L236 21L300 88L272 100L268 118Z', '#2E6FD8') + zp('M96 142Q116 34 236 20Q314 24 326 92Q262 86 276 142Z', 'none') + ze(328, 100, 22, 22, '#fff', 9) + zp('M84 126Q186 98 290 126Q302 134 300 150Q296 166 280 160Q186 136 94 160Q78 166 74 150Q72 134 84 126Z', '#fff') + zp('M96 306Q84 290 108 288Q200 310 292 280Q318 278 306 298Q318 340 316 370Q322 392 296 384Q200 396 112 392Q88 398 92 376Q100 340 96 306Z', '#CFE4FF') + zl('M140 304V384M186 306V386M232 302V386M274 294V382', 8, '#8FB8EC') + main(110, 330, '#FFF0C2', 22) + main(292, 322, '#FFF0C2', 22),
bt3: s => { const f = '#EAF6FF', ch = (x, y, n) => J(n, i => ze(x + (i % 2 ? 2 : 0), y + i * 21, 8, 13, 'none', 8)); return bras('M120 230Q46 230 44 142', f) + bras('M280 230Q354 230 356 142', f) + main(44, 122, f, 27) + main(356, 122, f, 27) + zl('M22 162H66M334 162H378', 23) + zl('M22 162H66M334 162H378', 10, '#8C97B2') + ch(38, 192, 3) + ch(362, 192, 4) + ze(362, 296, 28, 28, '#3A3650') + ze(353, 287, 7, 7, '#fff', 0, 'opacity=".5"') + zp('M94 356Q70 90 196 34Q218 20 234 6Q240 40 262 74Q328 170 306 356Q286 392 262 362Q238 392 214 366Q192 394 166 364Q138 392 94 356Z', f) + zn('M100 350Q96 300 94 262Q200 300 306 262Q310 310 302 350Q284 386 262 358Q238 388 214 362Q192 390 166 360Q138 388 100 350Z', '#BFE4FB') + zs('M262 74Q328 170 306 356Q296 372 284 374Q300 190 262 74Z', .12)
  + yeux(s, [158, 244], 150, 28, 32, { dx: 2, sk: '#CFE6F6' }) + zl('M126 110L172 100M276 110L232 100', 12, '#6FA8D6') + joue(122, 282, 206) + '<g transform="translate(-14 42) rotate(4 190 200)">' + zp('M168 200L24 70L212 178Q214 206 190 212Z', '#fff') + zn('M60 100L84 122L92 108L66 94ZM110 146L134 168L146 138L116 122ZM160 192L190 208L204 176L170 154Z', '#5CB4F0') + zp('M168 200L24 70L212 178Q214 206 190 212Z', 'none') + '</g>' + ze(212, 288, 28, 32, '#6B1B2B', 9) + ze(212, 304, 16, 11, '#FF7B7B', 0); },
bt4: s => zl('M92 306L42 342L36 388M116 326L78 356L76 392M308 306L358 342L364 388M284 326L322 356L324 392', 24) + zl('M92 306L42 342L36 388M116 326L78 356L76 392M308 306L358 342L364 388M284 326L322 356L324 392', 9, '#F2652C') + bras('M96 262Q42 268 46 206', '#F2652C', 38) + bras('M304 262Q358 268 354 206', '#F2652C', 38) + '<g transform="translate(-34 10) rotate(-6 74 140)">' + zp('M64 128L84 6Q108 20 104 60L84 134Z', '#E3E9F4', 9) + zp('M52 124L98 138L94 152L48 138Z', '#FFC928', 8) + '</g>' + zp('M18 206Q-2 142 38 122L48 160L70 128Q100 156 78 206Q48 226 18 206Z', '#F2652C') + zp('M382 206Q402 142 362 122L352 160L330 128Q300 156 322 206Q352 226 382 206Z', '#F2652C')
  + zl('M158 226V180M242 226V180', 26) + zl('M158 226V180M242 226V180', 9, '#F2652C') + zp('M56 280Q58 200 200 196Q342 200 344 280Q330 356 200 360Q70 356 56 280Z', '#F2652C') + zs('M296 216Q344 240 344 280Q332 342 250 356Q318 290 296 216Z') + zn('M84 312Q200 344 316 312Q286 352 200 354Q114 352 84 312Z', '#FFC79A') + ze(106, 246, 15, 8, '#FFB07A', 0) + rire(200, 268, 62, 50) + yeux(s, [152, 248], 164, 32, 35, { dx: 3, lid: '#C94A1A', sk: '#C94A1A', t: 7, h: 6 }) + ze(248, 164, 36, 37, '#2B2440', 9) + zl('M118 126L286 176', 9)
  + zp('M66 126Q58 50 200 36Q342 50 334 126Q266 96 200 98Q134 96 66 126Z', '#2B2A5C') + zl('M74 112Q134 84 200 86Q266 84 326 112', 9, '#FFC928') + ze(200, 60, 15, 14, '#fff', 0) + R(192, 68, 16, 12, 3, '#fff', 0) + ze(195, 60, 4, 5, ZO, 0) + ze(206, 60, 4, 5, ZO, 0) + zl('M174 82L226 70M174 70L226 82', 5, '#fff'),
bt5: s => { const T = [['M116 270Q80 310 104 340Q124 366 92 392', '#FF8FD4'], ['M156 280Q132 330 156 356Q166 378 146 394', '#5CE0F2'], ['M200 284Q214 330 196 356Q188 378 204 396', '#FF8FD4'], ['M244 280Q268 330 244 356Q234 378 254 394', '#5CE0F2'], ['M284 270Q320 310 296 340Q276 366 308 392', '#FF8FD4']]; return T.map(([d, c]) => zl(d, 33) + zl(d, 14, c)).join('') + zp('M46 250Q30 58 200 54Q370 58 354 250Q340 292 310 262Q288 306 256 272Q230 312 200 276Q170 312 144 272Q112 306 90 262Q60 292 46 250Z', '#FF8FD4') + zs('M300 86Q370 140 354 250Q344 280 322 274Q344 170 300 86Z') + [[116, 112], [166, 84], [220, 80], [272, 100], [92, 150], [148, 124], [246, 122], [304, 148]].map(([x, y]) => ze(x, y, 11, 8, '#B6F6FF', 0)).join('')
  + yeux(s, [152, 248], 186, 33, 36, { dx: 3, sk: '#F070BE' }) + zl('M112 142Q140 124 170 140M288 142Q260 124 230 140', 12, '#B03A8E') + joue(108, 292, 224, '#F2509E') + rire(200, 218, 40, 40) + zl('M42 196Q34 28 200 22Q366 28 358 196', 35) + zl('M42 196Q34 28 200 22Q366 28 358 196', 15, '#4A3FA0') + R(14, 160, 50, 90, 22, '#4A3FA0') + R(336, 160, 50, 90, 22, '#4A3FA0') + zl('M30 184V226M370 184V226', 9, '#5CE0F2'); },
bt6: s => bras('M108 288Q44 296 58 352', '#4FB0E6') + bras('M290 290Q356 290 344 214', '#4FB0E6') + zp('M182 78Q178 30 206 4Q224 40 222 78Z', '#4FB0E6', 9) + zp('M94 420Q74 210 118 130Q150 72 200 70Q250 72 282 130Q326 210 306 420Z', '#4FB0E6') + zp('M112 300Q110 238 200 232Q290 238 288 300Q290 380 284 420H116Q110 380 112 300Z', '#F6FBFF') + zs('M264 106Q324 210 306 420H264Q288 230 264 106Z') + zl('M112 210V240M124 208V242M288 210V240M276 208V242', 7, '#2C7FB4') + zp('M98 152Q200 136 302 152L296 176Q282 212 244 208Q212 204 206 176H194Q188 204 156 208Q118 212 104 176Z', '#241B45') + zn('M124 162L148 160L132 194L118 186ZM226 162L250 160L234 194L220 186Z', '#fff', .55) + zl('M124 124L176 134M276 124L224 134', 13) + rire(200, 258, 62, 58) + bouee('M66 362Q200 414 334 362')
  + zp('M314 118L344 214L374 118Z', '#F0B060', 9) + zl('M326 140L358 172M362 140L334 176', 6, '#B8762C') + ze(344, 104, 36, 31, '#FFF6DC', 9) + ze(346, 62, 27, 25, '#FF9AC8', 9) + ze(348, 32, 10, 10, '#E5303E', 7) + main(346, 214, '#4FB0E6'),
bt7: s => bras('M108 306Q48 316 62 362', '#1E63D6') + bras('M290 300Q352 300 342 234', '#1E63D6') + thon(s, zp('M112 136Q124 22 250 24Q316 36 330 108Q276 84 286 136Z', '#E5383B') + zs('M250 24Q316 36 330 108Q300 90 286 100Q290 56 250 24Z') + ze(330, 118, 24, 24, '#fff', 9) + zp('M102 118Q200 90 298 118Q310 126 308 142Q302 158 286 152Q200 128 114 152Q98 158 92 142Q90 126 102 118Z', '#fff'), '#1E63D6', '') + bouee('M104 328Q200 368 296 328', 58, 38, '#2FA85E') + zp('M150 344L138 398H190L194 356Z', '#FFF8EA', 9) + zn('M144 366H192V382H141Z', '#2FA85E') + R(300, 154, 84, 74, 6, '#2FA85E') + R(332, 154, 20, 74, 0, '#FFC928', 7) + zp('M342 152Q306 144 314 126Q332 122 342 150Q352 122 370 126Q378 144 342 152Z', '#FFC928', 8) + main(338, 236, '#1E63D6'),
};
// ---- objets, aux mêmes proportions que les anciennes images : [largeur, hauteur, dessin]
const B1 = '#E2A052', B2 = '#C07F36', B3 = '#F0B96E', cloue = (x, y) => ze(x, y, 7, 7, '#8C97B2', 5);
const cote = zp('M450 212L606 82V400L450 540Z', B2) + zl('M452 294L604 160M452 376L604 238M452 458L604 316', 9, ZO, 'opacity=".55"'), face = zp('M14 160L450 212V540L14 470Z', B1) + zl('M60 246L404 288M60 322L404 368M60 398L404 448', 9, ZO, 'opacity=".55"') + zp('M14 160L62 166V478L14 470Z', B3, 9) + zp('M404 206L450 212V540L404 532Z', B3, 9) + cloue(38, 196) + cloue(38, 438) + cloue(427, 246) + cloue(427, 500);
const couv = zp('M8 120L160 14L612 46L450 172Z', B3) + zl('M120 132L278 24M250 148L398 32M356 160L510 40', 8, ZO, 'opacity=".3"') + zp('M8 120L450 172V208L8 154Z', B1) + zp('M450 172L612 46V80L450 208Z', B2);
const chiffre = (t, z = 210) => `<g transform="translate(232 354) skewY(6.800)">${zt(t, 0, 0, z, '#FFF8EA', 26, -6)}</g>`;
const glace = zp('M40 156L176 66L578 96L440 200Z', '#EAF7FF', 9) + zl('M130 128L170 112L196 136M260 118L300 106L322 134M380 134L420 116L450 142M220 152L252 146', 8, '#A9D4F0');
const billet = (c, c2, t) => zp('M8 10Q86 4 162 8Q164 56 160 100Q84 106 10 102Q4 56 8 10Z', c, 8) + zl('M18 20Q86 15 152 18Q154 56 151 91Q84 95 19 92Q14 56 18 20Z', 4, c2) + ze(85, 55, 48, 35, c2, 0, 'opacity=".45"') + t, nb = (v, c, c2) => [170, 110, billet(c, c2, zt(String(v), 85, 55, v > 99 ? 58 : 66, '#fff', 13))];
const bois = (y1, y2) => zl(`M55 ${y1}V${y2}`, 40) + zl(`M55 ${y1}V${y2}`, 20, '#D08A3E'), pointe = 'M55 8L100 178L55 206L10 178Z';
const flamme = i => { const a = [0, 7, 11, 7, 0, -7, -11, -7, 0, 5, 0, -5][i], h = [0, 5, 0, -6, 0, 5, 0, -6, 4, 0, -4, 0][i]; return `<g transform="translate(${i * 128} 0)">${zp(`M${64 + a} ${12 + h}Q118 98 116 146Q110 196 64 198Q18 196 12 146Q10 98 ${64 + a} ${12 + h}Z`, '#FF7A1F', 9)}${zn(`M${64 + a * .7} ${70 + h}Q98 122 96 154Q92 188 64 189Q36 188 32 154Q30 122 ${64 + a * .7} ${70 + h}Z`, '#FFC22E')}${zn(`M${64 + a * .4} ${122 + h * .5}Q82 150 80 168Q76 186 64 186Q52 186 48 168Q46 150 ${64 + a * .4} ${122 + h * .5}Z`, '#FFF3B8')}</g>`; };
const mouette = i => { const u = [['M128 96Q100 26 40 14Q50 74 96 122Z', 'M150 92Q160 26 200 6Q206 60 176 108Z'], ['M136 106Q80 70 16 92Q60 128 120 128Z', 'M160 100Q190 62 220 66Q206 100 178 114Z'], ['M140 116Q90 130 44 186Q104 186 150 138Z', 'M168 116Q192 140 196 176Q170 156 154 130Z'], ['M136 106Q80 70 16 92Q60 128 120 128Z', 'M160 100Q190 62 220 66Q206 100 178 114Z']][i]; return `<g transform="translate(${i * 260} 0)">${zp(u[1], '#D5DCEB', 9)}${zp('M58 132L28 118L34 150Q92 170 150 160Q214 156 222 124Q220 94 190 96Q166 96 154 112Q104 108 58 132Z', '#fff', 9)}${zp('M220 118L254 130L218 138Z', '#FFB21F', 8)}${ze(200, 116, 6, 7, ZO, 0)}${zp(u[0], '#EDF1F9', 9)}</g>`; };
const gant = zp('M96 300Q88 320 92 420H170Q176 330 168 300Q132 286 96 300Z', '#fff', 10) + zl('M96 326Q132 340 168 326M94 358Q132 372 170 358M93 390Q132 404 170 390', 8), panc = c => [260, 460, R(114, 234, 32, 90, 4, '#D08A3E', 10) + ze(130, 127, 116, 116, c, 12) + ze(130, 127, 92, 92, '#FFF8EA', 9) + gant + zp('M88 414H174V470H88Z', c, 10)];
const avB = (x1, y1, x2, y2, x3, y3, sk, m, ray) => { const id = 'b' + (ray ? 1 : 2), d = `M${x2} ${y2}L${x3} ${y3}`; return zl(`M${x1} ${y1}L${x3} ${y3}`, 86) + zl(`M${x1} ${y1}L${x2} ${y2}`, 64, sk) + zl(d, 116) + zl(d, 94, ray ? '#FFF8EA' : m) + (ray ? `<path d="${d}" stroke="${m}" stroke-width="94" stroke-dasharray="20 22" fill="none"/>` : '') + zl(`M${x2 - (y2 - y1) * .17} ${y2 + (x2 - x1) * .17}L${x2 + (y2 - y1) * .17} ${y2 - (x2 - x1) * .17}`, 12); };
const brG = avB(256, 100, 164, 270, 92, 386, '#F8BC97', '#2F63CF', 1), brD = avB(278, 112, 372, 272, 432, 378, '#8D5539', '#E5383B', 0), brP = zp('M180 128Q166 44 218 20Q286 4 326 30Q352 80 336 138Q256 160 180 128Z', '#F8BC97') + zp('M246 26Q250 2 280 6Q306 14 300 40Q270 46 246 26Z', '#8D5539', 9) + [40, 68, 96].map((y, i) => zp(`M218 ${y}Q280 ${y - 12} 332 ${y + 4}Q344 ${y + 18} 330 ${y + 30}Q276 ${y + 18} 220 ${y + 28}Q206 ${y + 14} 218 ${y}Z`, i === 1 ? '#8D5539' : '#F8BC97', 8)).join('');
const nuage = (a = .9) => `<g opacity="${a}">${zn('M34 140Q8 138 18 112Q34 88 66 94Q80 38 140 40Q172 12 214 38Q262 30 272 78Q330 76 334 112Q336 140 306 140Z', '#fff')}${zn('M34 140Q8 138 16 116Q180 132 332 104Q340 138 306 140Z', '#CFE6FB')}</g>`;
const marteau = zl('M300 262L520 562', 66) + zl('M300 262L520 562', 42, '#D08A3E') + ze(522, 566, 40, 40, '#FFC928') + `<g transform="translate(262 214) rotate(-36)">${R(-160, -92, 320, 184, 24, '#B8692E', 13)}${zs('M-150 26H150V70Q150 82 138 82H-138Q-150 82-150 70Z')}${R(-128, -100, 44, 200, 10, '#FFC928', 13)}${R(84, -100, 44, 200, 10, '#FFC928', 13)}</g>`;
const roi = s => zp('M218 610Q150 590 160 636Q230 656 300 628ZM442 610Q510 590 500 636Q430 656 360 628Z', '#1E63D6', 14) + zp('M176 420Q92 396 100 336Q160 330 190 372ZM484 420Q568 396 560 336Q500 330 470 372Z', '#1E63D6', 14) + zp('M156 430Q146 176 330 166Q514 176 504 430Q488 618 330 624Q172 618 156 430Z', '#1E63D6', 15) + zp('M178 420Q330 366 482 420Q486 604 330 612Q174 604 178 420Z', '#F6F9FF', 12) + zs('M438 212Q514 290 504 430Q490 580 396 614Q480 430 438 212Z')
  + `<g transform="translate(-24 -8) scale(1.770)">${yeux(s, [158, 242], 174, 32, 35, { dx: 5, dy: 3, lid: '#174FB0', sk: '#174FB0', t: 9, h: 0 })}${zl('M120 140Q148 120 184 144M280 140Q252 120 216 144', 14)}${nez(214, '#F39A72', 22, 17)}${zp('M136 238Q198 262 264 230Q262 288 204 292Q144 288 136 238Z', '#6B1B2B', 9)}${zn('M170 280Q200 260 236 274Q222 288 204 288Q182 288 170 280Z', '#FF7B7B')}</g>` + couronne(330, 148, 1.45);
const zone = s => `<svg x="0" y="0" width="315" height="199" viewBox="207 223 315 199">${roi(s)}</svg>`;
const lettres = (w, f, sp = 0) => [['C', 238, 666, -5], ['R', 432, 636, -2], ['É', 806, 632, 3], ['E', 1010, 664, 6]].map(([c, x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})">${zt(c, 0, c === 'É' ? 0 : 0, 310, f, w)}</g>`).join('');
const logo = `<g transform="rotate(-5 214 316)">${zp('M10 316L82 196H396Q414 196 414 214V420Q414 438 396 438H82Z', '#B3202B', 18)}${zp('M22 304L88 196H388Q402 196 402 212V396Q402 410 388 410H88Z', '#E5383B', 12)}${zt('LA', 236, 306, 190, '#fff', 26, 4)}</g>` + `<g>${lettres(96, ZO)}${zl('M614 560V706', 178)}</g><g transform="translate(0 14)">${lettres(46, '#C87A10')}</g>${lettres(0, '#FFC928')}<g opacity=".55">${lettres(0, 'none')}</g>` + zp('M566 528Q614 506 662 528V776Q614 792 566 776Z', '#FFF8EA', 12) + zs('M640 520L662 528V776L636 784Z', .13) + zp('M566 528Q614 506 662 528Q664 560 650 566V604Q640 622 630 604V580Q614 590 600 576V640Q588 656 578 640V570Q564 560 566 528Z', '#fff', 9) + zl('M614 520V484', 13);
const O = {
  logo: [1200, 916, logo], roib: [660, 660, roi(0)], roiL: [315, 199, zone('L')], roiR: [315, 199, zone('R')], roi1: [315, 199, zone('B')], roi2: [315, 199, zone('B')],
  caisse: [620, 565, cote + face + couv + chiffre('?', 270)], caisse0: [620, 565, cote + face + couv], corps: [620, 565, zp('M14 160L176 52L606 82L450 212Z', '#8A5520') + glace + cote + face], couv: [620, 565, couv],
  harpon: [110, 1154, bois(200, 1140) + zl('M36 330L74 350M36 370L74 390M36 410L74 430', 15, '#FFC928') + zp(pointe, '#DCE4F2')], harp2: [84, 399, `<g transform="scale(.76)">${zl('M55 470V488', 60)}${bois(150, 456)}${ze(55, 486, 26, 26, 'none', 26)}${ze(55, 486, 26, 26, 'none', 0)}<circle cx="55" cy="486" r="26" fill="none" stroke="#FFC928" stroke-width="10"/>${zl('M34 244L76 264M34 288L76 308M34 332L76 352', 15, '#FFC928')}${zp('M55 8L102 130L55 156L8 130Z', '#DCE4F2')}</g>`],
  poulpe: [200, 200, ['M58 132Q34 150 16 138', 'M76 146Q62 178 38 180', 'M142 132Q166 150 184 138', 'M124 146Q138 178 162 180', 'M100 148V186'].map(d => zl(d, 34)).join('') + ['M58 132Q34 150 16 138', 'M76 146Q62 178 38 180', 'M142 132Q166 150 184 138', 'M124 146Q138 178 162 180', 'M100 148V186'].map(d => zl(d, 18, '#FF86B0')).join('') + zp('M36 96Q36 16 100 16Q164 16 164 96Q164 152 100 152Q36 152 36 96Z', '#FF86B0', 9) + zs('M136 26Q180 74 156 118Q142 150 104 152Q152 112 136 26Z') + ze(66, 40, 13, 8, '#FFC2D8', 0) + ze(120, 34, 7, 6, '#E85C8E', 0) + ze(140, 52, 5, 5, '#E85C8E', 0) + yeux(0, [72, 128], 84, 17, 20, { sk: '#FF86B0', t: 6 }) + ze(50, 110, 11, 7, '#FF5C92', 0) + ze(150, 110, 11, 7, '#FF5C92', 0) + zp('M76 112Q100 122 124 112Q122 142 100 142Q78 142 76 112Z', '#2A1838', 7) + zn('M86 134Q100 124 114 134Q108 141 100 141Q92 141 86 134Z', '#FF5C7A')],
  encre: [220, 200, zn('M110 18Q132 14 140 40Q164 22 182 44Q196 66 174 82Q212 84 210 108Q204 130 174 122Q190 150 168 166Q146 174 134 150Q128 190 106 186Q86 180 92 148Q70 172 50 156Q36 138 54 120Q16 128 12 102Q14 80 46 82Q24 58 44 40Q66 30 82 50Q88 20 110 18Z', '#1E1440') + zn('M62 74Q84 50 116 52Q94 62 76 88Q64 90 62 74Z', '#5B479C') + ze(24, 44, 9, 9, '#1E1440', 0) + ze(196, 158, 11, 11, '#1E1440', 0) + ze(190, 30, 7, 7, '#1E1440', 0)],
  perle: [100, 100, ze(50, 50, 40, 40, '#EFE6FF', 9) + zn('M50 14Q86 18 86 54Q82 86 50 86Q30 86 20 72Q56 82 70 54Q76 30 50 14Z', '#C9B4F2') + ze(37, 35, 11, 8, '#fff', 0) + ze(56, 27, 4, 4, '#fff', 0)],
  crabe: [200, 200, zl('M52 128L20 146M56 146L30 172M148 128L180 146M144 146L170 172', 22) + zl('M52 128L20 146M56 146L30 172M148 128L180 146M144 146L170 172', 9, '#E5383B') + zl('M56 108Q26 104 34 74M144 108Q174 104 166 74', 28) + zl('M56 108Q26 104 34 74M144 108Q174 104 166 74', 13, '#E5383B') + zp('M34 80Q2 70 12 34Q18 16 34 14L36 42L56 22Q70 46 58 66Q48 82 34 80Z', '#FF5A4E', 9) + zp('M166 80Q198 70 188 34Q182 16 166 14L164 42L144 22Q130 46 142 66Q152 82 166 80Z', '#FF5A4E', 9) + zp('M42 122Q46 78 100 78Q154 78 158 122Q154 170 100 170Q46 170 42 122Z', '#FF5A4E', 9) + zs('M136 86Q170 110 152 146Q138 170 104 170Q146 140 136 86Z') + yeux(0, [78, 122], 84, 19, 22, { lid: '#C92A2A', sk: '#C92A2A', t: 6, h: 5 }) + zl('M82 136Q100 150 118 136', 8)],
  lvue: [200, 200, '<g transform="rotate(-32 100 100)">' + zp('M6 82H62V120H6Z', '#8A5520', 9) + zp('M56 74H122V128H56Z', '#D08A3E', 9) + zp('M116 62H178V140H116Z', '#FFC928', 9) + zs('M56 108H122V128H56ZM116 114H178V140H116Z') + ze(180, 101, 14, 40, '#8FD8FF', 9) + zl('M176 84Q172 98 176 110', 6, '#fff') + '</g>' + zl('M92 128L70 188M106 126L130 186', 18) + zl('M92 128L70 188M106 126L130 186', 7, '#8A5520')],
  filet: [200, 200, zl('M150 62L190 14', 26) + zl('M150 62L190 14', 12, '#D08A3E') + zp('M18 70Q22 188 88 190Q154 188 158 70Z', '#CFEBFF', 9) + zl('M44 84Q50 150 74 186M88 88V188M132 84Q126 150 102 186M24 112Q88 134 152 112M34 146Q88 166 142 146', 7, '#2F7FC0') + '<ellipse cx="88" cy="68" rx="72" ry="25" fill="#8FC9F2" stroke="' + ZO + '" stroke-width="22"/><ellipse cx="88" cy="68" rx="72" ry="25" fill="none" stroke="#FFC928" stroke-width="10"/>'],
  lampe: [200, 200, '<path d="M64 44Q66 8 100 8Q134 8 136 44" fill="none" stroke="' + ZO + '" stroke-width="20"/><path d="M64 44Q66 8 100 8Q134 8 136 44" fill="none" stroke="#FFC928" stroke-width="7"/>' + zp('M50 66L70 38H130L150 66Z', '#E5383B', 9) + zp('M52 66H148L156 158H44Z', '#FFF2A8', 9) + zn('M100 82Q134 118 122 142Q114 156 100 156Q86 156 78 142Q68 118 100 82Z', '#FF8A1F') + zn('M100 112Q116 130 110 144Q100 154 90 144Q84 130 100 112Z', '#FFE27A') + zl('M74 68L68 156M126 68L132 156', 7) + zp('M36 156H164V184H36Z', '#E5383B', 9)],
  iharp: [90, 97, `<g transform="translate(45 48) rotate(43) scale(.275) translate(-55 -170)">${zl('M55 120V356', 62)}${zl('M55 120V356', 32, '#D08A3E')}${zl('M30 210L80 234M30 256L80 280', 20, '#FFC928')}${zp('M55-16L116 128L55 160L-6 128Z', '#DCE4F2', 18)}</g>`],
  ivent: [100, 95, [15, 7].map((w, i) => zl('M10 38H66Q88 36 86 20Q80 6 66 12M8 56H80Q96 60 90 76Q80 86 70 78M22 74H50Q62 78 56 88', w, i ? '#fff' : ZO)).join('')],
  bateau: [380, 286, bateau], flamme: [1536, 208, J(12, flamme)], gull: [1040, 208, J(4, mouette)], b0: nb(0, '#8C97B2', '#C3CBDC'), b10: nb(10, '#35B25C', '#A6EDB6'), b50: nb(50, '#2E8FEA', '#A9DAFF'), b100: nb(100, '#FF9126', '#FFD9A0'), b200: nb(200, '#9A55E8', '#DDBEFF'), b500: nb(500, '#E5383B', '#FFB7B0'),
  bb: [170, 110, billet('#178A5B', '#8FF0BE', ze(85, 55, 36, 36, '#0E6642', 6) + zt('?', 85, 55, 66, '#fff', 12))], coupe: [120, 114, zl('M32 24Q4 20 12 44Q18 62 40 62M88 24Q116 20 108 44Q102 62 80 62', 18) + zl('M32 24Q4 20 12 44Q18 62 40 62M88 24Q116 20 108 44Q102 62 80 62', 6, '#FFC928') + zp('M28 10H92Q94 70 60 76Q26 70 28 10Z', '#FFC928', 8) + zs('M78 12H92Q94 66 64 74Q82 50 78 12Z') + zp('M60 24L65 36L78 37L68 45L71 58L60 51L49 58L52 45L42 37L55 36Z', '#fff', 0) + R(51, 74, 18, 14, 2, '#F0A81E', 7) + R(32, 86, 56, 22, 5, '#2E63D0', 8)],
  bras: [520, 460, brG + brD + brP], cl1: [360, 180, nuage(.95)], cl2: [360, 180, nuage(.95)],
  canon: [240, 250, '<g transform="translate(-10 0)">' + zl('M176 128H222V96', 22) + zl('M176 128H222V96', 9, '#8C97B2') + ze(222, 88, 16, 16, '#E5484D', 9) + ze(120, 124, 92, 92, '#2E63D0', 12) + ze(120, 124, 62, 62, '#FFF3DC', 10) + J(5, i => `<circle cx="120" cy="124" r="${24 + i * 8}" fill="none" stroke="#D08A3E" stroke-width="4"/>`) + ze(120, 124, 17, 17, '#FFC928', 9) + zp('M40 210H200L216 244H24Z', '#D08A3E', 11) + '</g>'],
  get fronde() { return [260, 320, `<g transform="translate(12 66)">${O.canon[2]}</g>`]; },
  ob0: [760, 300, zp('M-10 130Q60 104 140 118Q240 96 340 116Q440 94 560 118Q680 102 752 132Q740 240 600 262Q420 290 260 256Q100 270-10 232Z', '#5B69B0', 10) + zs('M-10 200Q200 250 420 236Q640 230 750 150Q736 240 600 262Q420 290 260 256Q100 270-10 232Z', .2) + zl('M60 112Q50 70 70 40M84 112Q100 70 90 30M430 108Q420 64 440 34M452 108Q470 70 462 30', 17) + zl('M60 112Q50 70 70 40M84 112Q100 70 90 30M430 108Q420 64 440 34M452 108Q470 70 462 30', 7, '#3FC46A') + [190, 590].map(x => zp(`M${x - 14} 112Q${x - 50} 70 ${x - 44} 30Q${x - 24} 30 ${x - 16} 66Q${x - 10} 20 ${x + 8} 18Q${x + 18} 40 ${x + 12} 66Q${x + 34} 30 ${x + 48} 40Q${x + 44} 80 ${x + 14} 112Z`, '#FF8FA3', 9)).join('') + ze(320, 106, 40, 24, '#FFC928', 9)],
  ob1: [260, 300, zl('M84 156Q62 200 86 230Q100 256 80 284M130 160Q146 206 128 236Q116 262 134 290M176 156Q198 200 174 230Q160 256 180 284', 28) + zl('M84 156Q62 200 86 230Q100 256 80 284M130 160Q146 206 128 236Q116 262 134 290M176 156Q198 200 174 230Q160 256 180 284', 11, '#FFB0D8') + zp('M34 144Q30 16 130 14Q230 16 226 144Q210 170 194 148Q178 176 162 152Q146 178 130 152Q114 178 98 152Q82 176 66 148Q50 170 34 144Z', '#FF7DB8') + zs('M184 34Q230 70 226 144Q216 158 206 156Q218 90 184 34Z') + ze(100, 90, 9, 12, ZO, 0) + ze(156, 90, 9, 12, ZO, 0) + sourit(128, 112, 14, 12, 8) + ze(86, 46, 14, 9, '#FFC9E4', 0)],
  ob3: [520, 260, zp('M250 82Q256 26 316 10Q318 60 340 88Z', '#4FA3DC') + zp('M96 142L14 46Q86 52 130 110L132 164L60 214Q64 168 96 142Z', '#4FA3DC') + zp('M104 128Q230 56 380 80Q474 96 500 140Q470 186 380 196Q210 204 104 152Z', '#4FA3DC') + zp('M128 162Q300 164 494 150Q462 188 380 196Q210 204 128 162Z', '#F2F8FD', 9) + zp('M280 188Q262 236 214 250Q222 204 236 186Z', '#4FA3DC') + zl('M340 120V156M356 118V156M372 118V154', 7, ZO, 'opacity=".5"') + ze(436, 118, 17, 18, '#fff', 8) + ze(440, 120, 8, 9, ZO, 0) + zl('M408 90L456 104', 12) + zp('M420 156Q458 160 488 148Q474 176 436 176Z', '#6B1B2B', 8)],
};
for (let i = 1; i < 16; i++) O['n' + i] = [620, 565, chiffre(String(i), i > 9 ? 232 : 270)];
// ---- décors
const pan = (y, h, f, w = 0) => `<rect x="-10" y="${y}" width="1200" height="${h}" fill="${f}" ${w ? `stroke="${ZO}" stroke-width="${w}"` : ''}/>`, bgN = (x, y, s) => zg(x, y, s, nuage(1));
const mini = (x, y, s, c, r = 0) => '<!--m-->' + zg(x, y, s, zp('M-46 0Q-12-34 28-6L52-24L46 0L52 24L28 6Q-12 34-46 0Z', c, 9) + zn('M-40 4Q-10 28 26 5Q-10 12-40 4Z', '#fff', .75) + ze(-24, -5, 6, 7, '#fff', 0) + ze(-25, -5, 3, 4, ZO, 0), r) + '<!--/m-->';
const etalP = (x, dir, cs) => `<g transform="translate(${x} 0)">${R(10, 996, 262, 112, 4, '#2E63D0', 9)}${zl('M54 1000V1104M98 1000V1104M142 1000V1104M186 1000V1104M230 1000V1104', 6, ZO, 'opacity=".3"')}${zp('M18 884H264L278 996H4Z', '#FFF3DC', 9)}${zp('M30 892H136L134 984H18Z', '#DFF3FF', 8)}${zp('M146 892H252L264 984H148Z', '#DFF3FF', 8)}${cs.map((c, i) => [0, 1, 2].map(j => mini((i ? 202 : 80) + (j % 2 ? 8 : -4), 908 + j * 28, .84, c, j % 2 ? 4 : -5)).join('')).join('')}${R(-4, 978, 290, 24, 6, '#F0B96E', 9)}${J(7, i => zp(`M${24 + i * 34} 786L${58 + i * 34} 786L${50 + (i + 1) * 42 - 50} 868Q${29 + i * 42} 902 ${8 + i * 42 - 8} 868Z`, i % 2 ? '#fff' : '#E5383B', 9))}</g>`;
const maison = (x, w, y, c, t, v) => R(x, y, w, 210, 0, c, 9) + zp(`M${x - 14} ${y + 6}L${x + w / 2} ${y - 74}L${x + w + 14} ${y + 6}Z`, t, 9) + [0, 1].map(i => R(x + 16 + i * (w / 2 - 6), y + 42, w / 2 - 28, 44, 3, '#DFF3FF', 7) + zl(`M${x + 16 + i * (w / 2 - 6) + (w / 2 - 28) / 2} ${y + 42}v44`, 5)).join('');
const PM = [`<defs><linearGradient id="c" x2="0" y2="1"><stop offset="0" stop-color="#3F9BF5"/><stop offset=".7" stop-color="#A8E2FF"/><stop offset="1" stop-color="#E9F9E4"/></linearGradient></defs><rect width="780" height="820" fill="url(#c)"/>` + bgN(-10, 130, .52) + bgN(420, 120, .4) + bgN(560, 220, .62) + bgN(160, 380, .68),
  zn('M0 760Q120 690 260 730Q400 670 560 720Q680 690 780 720V840H0Z', '#8FD68A') + pan(790, 240, '#2A9BE6') + J(9, i => zl(`M${290 + (i * 97) % 220} ${830 + i * 19}q14-10 28 0t28 0`, 6, '#8FD8FF')) + maison(512, 108, 716, '#F5C04A', '#E5703C') + maison(620, 104, 686, '#6FB7F0', '#D9552E') + maison(724, 100, 716, '#FFF0DC', '#E5703C'),
  [[284, 800, 1], [320, 826, .8]].map(([x, y, s]) => zg(x, y, s, R(-7, 60, 14, 44, 0, '#8A5520', 7) + zp('M0-60L30-4H16L40 34H22L44 70H-44L-22 34H-40L-16-4H-30Z', '#2FA85E', 8))).join(''),
  zp('M28 806L44 470H106L122 806Z', '#fff') + [[470, 86], [612, 74], [742, 64]].map(([y, h], i) => { const f = v => (v - 470) / 336 * 16; return zp(`M${44 - f(y)} ${y}H${106 + f(y)}L${106 + f(y + h)} ${y + h}H${44 - f(y + h)}Z`, '#E5383B', 8); }).join('') + zs('M88 470H106L122 806H92Z') + R(62, 576, 22, 30, 4, '#26366F', 7) + R(62, 700, 22, 30, 4, '#26366F', 7) + R(46, 366, 58, 90, 4, '#FFE27A', 10) + zl('M75 370V452', 7) + zp('M24 374L75 298L126 374Z', '#E5383B') + ze(75, 292, 10, 10, '#FFC928', 8) + zl('M10 430H140M10 456V416M42 456V430M75 456V430M108 456V430M140 456V416', 8, '#26366F') + R(4, 452, 142, 28, 8, '#26366F', 9),
  zn('M-10 1010H790V1700H-10Z', '#E9AE66') + J(10, i => { const y = [1010, 1048, 1092, 1142, 1200, 1266, 1340, 1424, 1518, 1620][i]; return zl(`M-10 ${y}H790`, 8, '#7A4A1E') + J(4, j => zl(`M${(j * 233 + i * 131) % 780} ${y}v${[38, 44, 50, 58, 66, 74, 84, 94, 102, 90][i]}`, 7, '#7A4A1E')) + zl(`M${(i * 211 + 90) % 640 + 40} ${y + 22}h${50 + i * 6}`, 5, '#C98A42') + zl(`M${(i * 317 + 350) % 640 + 40} ${y + 34}h${34 + i * 5}`, 5, '#C98A42'); }) + zn('M-10 1010H790V1034H-10Z', ZO, .14),
  zl('M284 996Q390 1034 500 996', 24) + zl('M284 996Q390 1034 500 996', 10, '#FFC928') + R(262, 936, 36, 96, 8, '#B8692E', 10) + R(486, 936, 36, 96, 8, '#B8692E', 10) + etalP(-6, 1, ['#3F8FE8', '#F2553C']) + etalP(506, -1, ['#FF9A3C', '#22AE9F']) + zg(566, 1052, 1.05, zFsh('#FFF8EA', 8)),
  mini(62, 1026, 1, '#F28A24', -74) + mini(30, 1032, 1, '#3F8FE8', -96) + mini(104, 1030, 1.05, '#E5484D', -62) + zp('M4 1076Q-14 1170 14 1262Q80 1288 150 1262Q178 1170 160 1076Q80 1054 4 1076Z', '#D08A3E') + zl('M50 1072Q40 1170 56 1272M114 1072Q124 1170 108 1272', 7, ZO, 'opacity=".4"') + zp('M2 1092Q80 1114 162 1092L166 1118Q80 1140-2 1118Z', '#8C97B2', 9) + zp('M0 1216Q80 1240 164 1216L160 1244Q80 1266 6 1244Z', '#8C97B2', 9) + zp('M8 1074Q24 1050 46 1064Q70 1046 92 1062Q120 1046 154 1074Q80 1094 8 1074Z', '#F2FAFF', 9),
  zp('M622 1112H800V1276H622Z', '#E2A052') + zl('M622 1164H800M622 1220H800', 8) + R(616, 1104, 34, 180, 4, '#F0B96E', 10) + zp('M654 1112Q642 1056 700 1044Q770 1040 776 1112Z', '#2FA58E') + zl('M668 1080L700 1112M680 1056L736 1112M716 1046L770 1100M772 1072L736 1112M750 1052L692 1112M716 1046L662 1092', 6, '#D8FFF2') + ze(602, 1252, 52, 32, '#FF9A3C') + ze(602, 1244, 52, 30, '#fff') + ze(602, 1236, 52, 28, '#FF9A3C') + ze(602, 1232, 24, 11, '#7A4A1E', 9)], port = PM.join('');
const fen = x => `<g transform="translate(${x} 0)">${zp('M-128 690V350Q-128 212 0 208Q128 212 128 350V690Z', '#FFF8EA', 12)}<clipPath id="f${x}"><path d="M-104 672V356Q-104 234 0 232Q104 234 104 356V672Z"/></clipPath><g clip-path="url(#f${x})"><rect x="-110" y="220" width="220" height="460" fill="#8ED4FF"/>${zn('M-110 560Q-40 520 20 556Q70 530 110 548V600H-110Z', '#7FD08C')}<rect x="-110" y="590" width="220" height="90" fill="#2A9BE6"/>${zg(-70, 320, .4, nuage(1))}${zl('M-70 630q12-9 24 0t24 0M20 648q12-9 24 0t24 0', 7, '#8FD8FF')}</g>${zp('M-104 672V356Q-104 234 0 232Q104 234 104 356V672Z', 'none', 9)}${zl('M0 236V672M-104 440H104', 22)}${zl('M0 236V672M-104 440H104', 10, '#FFF8EA')}${R(-148, 684, 296, 30, 6, '#FFF8EA', 10)}${R(-112, 652, 224, 38, 6, '#E5484D', 9)}${J(6, i => ze(-90 + i * 36, 644, 17, 15, i % 2 ? '#FFC928' : '#fff', 7))}</g>`;
const lampe = x => zl(`M${x} 0V318`, 12) + R(x - 26, 306, 52, 32, 8, '#FFC928', 10) + zp(`M${x - 102} 450Q${x - 98} 336 ${x} 332Q${x + 98} 336 ${x + 102} 450Z`, '#E5484D', 12) + zs(`M${x + 50} 346Q${x + 100} 380 ${x + 102} 450H${x + 62}Q${x + 72} 390 ${x + 50} 346Z`) + zp(`M${x - 40} 450Q${x} 486 ${x + 40} 450Z`, '#FFF3B8', 9);
const salle = pan(0, 900, '#2F7F9E') + J(9, i => zl(`M-10 ${60 + i * 100}H1090`, 8, '#23647F')) + J(12, i => zl(`M${(i * 257 + 60) % 1000} ${100 + (i * 173) % 760}h${70 + (i % 3) * 30}`, 7, '#4A9BB8')) + [345, 725].map(x => R(x - 34, -20, 68, 900, 0, '#D08A3E', 11) + zs(`M${x + 12} 0h22v880h-22Z`)).join('') + fen(180) + fen(540) + fen(900) + zl('M-10 250Q180 350 345 330Q540 350 725 330Q900 350 1090 250', 9) + J(13, i => { const x = 30 + i * 85, y = 268 + 74 * Math.sin(Math.min(1, Math.min(x, 1080 - x) / 330) * 1.57); return zp(`M${x - 34} ${y}L${x + 34} ${y}L${x} ${y + 76}Z`, i % 2 ? '#FFF8EA' : '#E5484D', 9); }) + lampe(185) + lampe(895)
  + [0, 1080].map(x => ze(x, 470, 62, 62, '#FFF8EA', 11) + `<circle cx="${x}" cy="470" r="44" fill="none" stroke="#E5484D" stroke-width="34" stroke-dasharray="36 33"/>` + ze(x, 470, 26, 26, '#2F7F9E', 10)).join('') + [0, 1].map(i => `<g ${i ? 'transform="translate(1080 0) scale(-1 1)"' : ''}>${R(-20, 780, 200, 100, 4, '#D08A3E', 11)}${zp('M-20 740H200L180 784H-20Z', '#EAF7FF', 10)}${mini(60, 736, 1.1, '#3F8FE8', -10)}${mini(140, 742, 1, '#FF9A3C', 8)}</g>`).join('')
  + `<rect x="-10" y="-10" width="1100" height="880" fill="#1E5A86" opacity=".34"/>` + pan(858, 1500, '#B8742E') + zl('M-10 862H1090', 12) + zp('M112 884Q540 862 968 884Q1010 890 1030 940L1130 1240V1900H-50V1240L50 940Q70 890 112 884Z', '#2468CE', 13) + zl('M150 908Q540 888 930 908Q966 912 980 944L1080 1216M150 908Q114 912 100 944L0 1216M-10 1822H1090', 9, '#FFD98A') + `<g fill="none" stroke="#FFD98A"><ellipse cx="540" cy="1280" rx="292" ry="172" stroke-width="10"/><ellipse cx="540" cy="1280" rx="262" ry="150" stroke-width="5"/></g>` + zn('M540 1146L570 1250L700 1280L570 1310L540 1414L510 1310L380 1280L510 1250Z', '#5B9BF0', .8)
  + pan(1906, 300, '#E2A052', 12) + zl('M-10 1960H1090', 8, '#F6C887') + zl('M60 2010H380M520 2040H900M200 2076H460M700 2084H1040', 7, '#C07F36') + pan(2110, 100, '#C07F36', 12) + J(7, i => ze(66 + i * 158, 2160, 17, 17, '#FFE27A', 9)) + pan(2206, 200, '#8A5520', 12) + J(8, i => zl(`M${i * 160 - 20} 2210V2350`, 8, '#5E3510'));
const fond = `<defs><linearGradient id="m" x2="0" y2="1"><stop offset="0" stop-color="#3CC0F5"/><stop offset="1" stop-color="#1450A8"/></linearGradient></defs><rect width="720" height="1560" fill="url(#m)"/>` + J(5, i => zn(`M${60 + i * 140} -10H${130 + i * 140}L${250 + i * 170} 1100H${40 + i * 170}Z`, '#fff', .09)) + zn('M0 760Q110 700 170 860Q220 1000 200 1080H0ZM720 800Q580 800 540 1000L530 1130H720Z', '#2F62B8') + zn('M-10 1070Q200 1030 380 1060Q560 1034 730 1070V1570H-10Z', '#F6E2A8') + J(8, i => zl(`M${(i * 163) % 560 + 30} ${1140 + i * 48}q34-22 68 0t68 0`, 8, '#E2C67E'))
  + zl('M50 1080Q40 950 30 900M46 1000Q90 960 96 900M48 960Q10 930 4 890', 40) + zl('M50 1080Q40 950 30 900M46 1000Q90 960 96 900M48 960Q10 930 4 890', 20, '#FF7DA0') + zl('M160 1200Q160 1130 150 1080M160 1150Q200 1120 204 1070M158 1160Q120 1130 112 1090', 34) + zl('M160 1200Q160 1130 150 1080M160 1150Q200 1120 204 1070M158 1160Q120 1130 112 1090', 15, '#A264E8') + zp('M310 1060L470 1020L540 1050L528 1140L380 1160L320 1120Z', '#8A5520') + zl('M316 1090L530 1080', 8) + zl('M650 1200Q650 1080 620 1010M650 1120Q690 1080 700 1010', 40) + zl('M650 1200Q650 1080 620 1010M650 1120Q690 1080 700 1010', 20, '#FFB21F');
const pose = (sel, [w, h, d]) => GSTY.sheet.insertRule(`${sel}{background-image:${zURI(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${d}</svg>`)}}`, GSTY.sheet.cssRules.length);
for (const k in P) { pose(`.i-${k},.i-${k}-s`, [400, 400, P[k](0)]); if (k !== 'bt6') for (const s of 'LRBW') pose(`.y-${k}-${s}`, [400, 400, P[k](s)]); }
for (const k in O) pose('.i-' + k, O[k]);
pose('.i-logo-s', O.logo);
pose('.candle .wax.i-cire', [110, 390, zl('M55 44V10', 13) + zp('M8 60Q55 34 102 60V400H8Z', '#FFF8EA', 11) + zs('M78 48L102 60V400H78Z', .13) + zp('M8 60Q55 34 102 60V104Q92 122 82 104V92Q70 100 62 90V168Q50 186 40 168V96Q24 104 8 90Z', '#fff', 9)]);
pose('.candle .dish.i-pied', [190, 87, `<circle cx="164" cy="34" r="17" fill="none" stroke="${ZO}" stroke-width="22"/><circle cx="164" cy="34" r="17" fill="none" stroke="#FFC928" stroke-width="9"/>` + zp('M48 60H112L104 80H56Z', '#E8A81E', 9) + ze(80, 36, 74, 30, '#FFC928', 10) + ze(80, 28, 46, 14, '#FFE27A', 7)]);
[['#E5484D', 0], ['#35B25C', 1], ['#2E8FEA', 2]].forEach(([c, i]) => pose(`.pan.p${i}>i`, panc(c)));
pose('.brL', [520, 460, brG]); pose('.brR', [520, 460, brD]); pose('.brM', [520, 460, brP]);
pose('#gvl .gh', [640, 640, marteau]); pose('#gvl .gs', [520, 280, zp('M22 150V196Q80 270 260 272Q440 270 498 196V150Z', '#B8692E', 13) + zp('M22 190Q90 256 260 258Q430 256 498 190V206Q430 272 260 272Q90 272 22 206Z', '#FFC928', 9) + ze(260, 140, 238, 92, '#D08A3E', 13) + ze(260, 118, 160, 58, '#E9AE66', 10)]);
const doux = (d, c) => d.replaceAll(ZO, c); // le décor a un trait plus clair : les personnages passent devant
const sansP = d => d.replace(/<!--m-->.*?<!--\/m-->/gs, ''); pose('#scene.i-bg', [780, 1690, doux(sansP(port), '#46568A')]);
// ---- les six ports : mêmes morceaux de décor, d'autres couleurs et d'autres repères
{ const sw = (d, m) => Object.entries(m).reduce((a, [x, y]) => a.replaceAll(x, y), d), ciel = (a, b, c) => `<defs><linearGradient id="c" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".7" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><rect width="780" height="820" fill="url(#c)"/>`;
  const mer = (c, l, col = '') => (col ? zn('M0 760Q120 690 260 730Q400 670 560 720Q680 690 780 720V840H0Z', col) : '') + pan(790, 240, c) + J(9, i => zl(`M${290 + (i * 97) % 220} ${830 + i * 19}q14-10 28 0t28 0`, 6, l)), [, , bato, phare, planches, etals, tonneau, caisse] = PM;
  const etoiles = J(34, i => ze((i * 211 + 40) % 780, (i * 137 + 30) % 640, 3 + i % 3, 3 + i % 3, '#FFF6D0', 0)), nuages = o => `<g opacity="${o}">${bgN(-10, 130, .52)}${bgN(420, 120, .4)}${bgN(560, 220, .62)}${bgN(160, 380, .68)}</g>`;
  const palmier = (x, y, s, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">${zp('M-22 330Q-30 150 14 0L42 6Q10 160 26 330Z', '#C58A4A') + zl('M-22 270Q0 282 22 270M-24 210Q-2 222 18 210M-18 150Q4 162 24 150M-8 90Q12 102 32 90', 8, '#8A5520')}${[['M28 4Q-60-90-150-20Q-80-40 28 4Z', '#27A35C'], ['M28 4Q120-90 206-14Q130-40 28 4Z', '#27A35C'], ['M28 4Q-90-30-140 90Q-70 10 28 4Z', '#38C172'], ['M28 4Q140-24 186 96Q120 14 28 4Z', '#38C172'], ['M28 4Q-20-120 40-160Q60-80 28 4Z', '#38C172']].map(([d, c]) => zp(d, c)).join('')}${ze(8, 20, 17, 17, '#8A5520', 9)}${ze(44, 24, 17, 17, '#8A5520', 9)}</g>`;
  const parasol = (x, y, s, c) => zg(x, y, s, zl('M0 0V210', 20) + zl('M0 0V210', 7, '#FFF8EA') + zp('M-120 20Q-104-92 0-96Q104-92 120 20Q90 0 60 20Q30 0 0 20Q-30 0-60 20Q-90 0-120 20Z', c) + zn('M-60 14Q-58-70 0-90Q-20-40-4 12Q-30-2-60 14ZM60 14Q58-70 0-90Q60-40 112 10Q88 2 60 14Z', '#fff', .85), 7);
  const paille = (x, y, s) => zg(x, y, s, R(-70, 0, 140, 130, 0, '#E9B46A', 10) + R(-22, 46, 44, 84, 4, '#7A4A1E', 9) + zp('M-104 14L0-104L104 14Q78 30 52 14Q26 30 0 14Q-26 30-52 14Q-78 30-104 14Z', '#F5CF6B') + zl('M-40-20L-54 6M0-66V-20M40-20L54 6', 7, '#B98A2E'));
  const tour = R(10, 480, 130, 340, 0, '#D9A06A') + zp('M-6 480V400H26V424H58V400H92V424H124V400H156V480Z', '#E9B87E') + J(7, i => zl(`M${26 + (i * 47) % 80} ${520 + i * 42}h34`, 7, '#A86B42')) + zp('M52 640V600Q75 566 98 600V640Z', '#6B3F4E', 9) + zl('M75 400V310', 11) + zp('M78 312L150 334L78 358Z', '#E5383B', 9);
  const lampion = (x, y, c) => zl(`M${x} ${y - 40}V${y}`, 6) + ze(x, y + 4, 60, 58, c, 0, 'opacity=".28"') + R(x - 14, y - 34, 28, 12, 3, '#FFC928', 7) + ze(x, y + 4, 32, 30, c, 9) + ze(x, y + 4, 13, 30, 'none', 5) + R(x - 14, y + 30, 28, 11, 3, '#FFC928', 7);
  const corde = (y, h, cs) => zl(`M-10 ${y}Q390 ${y + h} 790 ${y}`, 8) + cs.map((c, i) => { const t = (i + .5) / cs.length, x = t * 800 - 10; return lampion(x, y + h * 2 * t * (1 - t) + 44, c); }).join('');
  const berg = (x, y, s, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">${zp('M-150 60L-110-50L-60-20L-10-150L50-60L90-90L150 60Z', '#F4FCFF')}${zn('M-10-150L50-60L90-90L150 60H40L10-20Z', '#B5E0F6')}${zl('M-60-20L-40 20M50-60L36-20', 8, '#8CC6E4')}</g>`;
  const igloo = zp('M520 860Q520 700 650 696Q784 700 784 860Z', '#EAF8FF') + zl('M534 800H770M548 748H752M610 700V748M690 700V748M572 748V800M650 748V800M728 748V800', 7, '#8CC6E4') + zp('M600 866V816Q650 756 702 816V866Z', '#D3EEFB') + zp('M620 866V826Q650 786 682 826V866Z', '#26366F', 8);
  const pingouin = (x, y, s) => zg(x, y, s, zp('M-34 84Q-52 90-46 100H-4L-8 84ZM34 84Q52 90 46 100H4L8 84Z', '#FF9A3C', 8) + zp('M-50 60Q-58-60 0-62Q58-60 50 60Q44 94 0 94Q-44 94-50 60Z', '#2B3566') + zn('M-32 56Q-40-34 0-26Q40-34 32 56Q26 84 0 84Q-26 84-32 56Z', '#fff') + ze(-15, -18, 9, 11, '#fff', 5) + ze(15, -18, 9, 11, '#fff', 5) + ze(-13, -16, 4, 5, ZO, 0) + ze(13, -16, 4, 5, ZO, 0) + zp('M-11-4H11L0 12Z', '#FFB21F', 6));
  const palais = zp('M492 860V640H790V860Z', '#FFE9A8') + J(4, i => R(508 + i * 72, 660, 30, 200, 4, '#fff', 8)) + zp('M480 650H800V616H480Z', '#F5B728') + zp('M560 616Q556 500 650 470Q744 500 740 616Z', '#FFC928') + zl('M610 612Q606 530 650 474Q694 530 690 612', 8, '#D08A10') + zl('M650 470V410', 11) + zp('M654 412L716 432L654 452Z', '#E5383B', 9), colonne = R(20, 470, 110, 350, 0, '#FFF3CF') + zl('M48 480V810M75 480V810M102 480V810', 8, '#E3C06A') + R(2, 440, 146, 40, 6, '#FFC928') + R(2, 790, 146, 34, 6, '#FFC928') + zg(75, 372, 1.05, couronne(0, 40, .8));
  const neige = d => zn(`M-10 1010H790V1700H-10Z`, '#EAF7FF') + J(9, i => zl(`M${(i * 233) % 620 + 20} ${1080 + i * 66}q40-20 90 0t90 0`, 9, '#BFE3F5')) + d;
  const sable = zn('M-10 1010H790V1700H-10Z', '#F8DF9E') + J(12, i => zl(`M${(i * 233) % 620 + 20} ${1070 + i * 52}q26-14 52 0t52 0`, 8, '#E2BE72')) + [[210, 1300], [640, 1390], [420, 1520]].map(([x, y]) => zp(`M${x} ${y - 30}L${x + 9} ${y - 9}L${x + 31} ${y - 6}L${x + 15} ${y + 9}L${x + 19} ${y + 31}L${x} ${y + 20}L${x - 19} ${y + 31}L${x - 15} ${y + 9}L${x - 31} ${y - 6}L${x - 9} ${y - 9}Z`, '#FF8A6B', 8)).join('');
  const tapisR = zn('M-10 1010H790V1700H-10Z', '#F3CF73') + J(6, i => zl(`M-10 ${1070 + i * 110}H790`, 7, '#CF9F35')) + zp('M250 1010H530L640 1700H140Z', '#D42B3C') + zl('M276 1010L176 1700M504 1010L604 1700', 12, '#FFD84A');
  const st = (a, b) => sw(etals, { '#E5383B': a, "'#fff'": b, '#2E63D0': a });
  const V = [null,
    [ciel('#1FB2EA', '#B4F2FF', '#EAFFF4') + nuages(.9) + mer('#17C0CF', '#A5F5F0', '#5CCB7A') + paille(588, 720, .82) + paille(724, 706, .92) + bato + palmier(64, 460, 1.15) + parasol(410, 860, .8, '#FF6B6B') + sable + st('#11A39B') + sw(tonneau, {}) + caisse, '#3F5E8A'],
    [ciel('#F2555A', '#FFB55E', '#FFE7A0') + ze(390, 700, 118, 118, '#FFF0B0', 0) + ze(390, 700, 168, 168, '#FFF0B0', 0, 'opacity=".3"') + nuages(.4) + mer('#D9596B', '#FFC08A', '#8E4F8C') + PM[1].slice(PM[1].indexOf('<rect x="512"')) + bato + tour + sw(planches, { '#E9AE66': '#D8936B', '#7A4A1E': '#8A4A3E', '#C98A42': '#B86E50' }) + st('#F08A24') + tonneau + caisse, '#6B3A66'],
    [ciel('#0E1547', '#3B3C98', '#7A5CB8') + etoiles + ze(610, 200, 74, 74, '#FFF3B8', 0) + ze(636, 184, 64, 64, '#1B2160', 0) + mer('#1C3A8A', '#6C8BE8', '#222B6B') + sw(PM[1].slice(PM[1].indexOf('<rect x="512"')), { '#DFF3FF': '#FFD95A', '#F5C04A': '#7B5BB0', '#6FB7F0': '#4C62B5', '#FFF0DC': '#8A5AA0', '#E5703C': '#3A2A6E', '#D9552E': '#4A3488' }) + sw(bato, { '#2FA85E': '#1F6A6A', "#fff": '#C9D0F5' }) + sw(phare, { '#FFE27A': '#FFF3A0' }) + zn('M104 400L560 300V470L104 424Z', '#FFF3A0', .22) + corde(560, 120, ['#FF5D6E', '#FFC928', '#FF8A3C', '#C46BFF', '#FF5D6E', '#FFC928']) + sw(planches, { '#E9AE66': '#7A5A94', '#7A4A1E': '#3E2C66', '#C98A42': '#5E4480' }) + st('#B23BC4') + tonneau + caisse, '#17184A'],
    [ciel('#59B7EE', '#C9F0FF', '#F4FDFF') + zn('M-10 190Q200 90 390 200Q590 300 790 160V270Q590 400 390 300Q200 200-10 300Z', '#6FF0C0', .45) + zn('M-10 330Q200 240 390 340Q590 430 790 310V370Q590 500 390 400Q200 310-10 400Z', '#9BB8FF', .4) + mer('#3C9ED8', '#D6F4FF') + berg(120, 760, 1.25) + berg(410, 772, .8, -1) + berg(300, 790, .45) + igloo + neige('') + st('#3E9BE0') + berg(330, 800, .62) + pingouin(296, 742, .66) + pingouin(372, 752, .54) + sw(tonneau, {}) + sw(caisse, {}), '#43689A'],
    [ciel('#FFB92E', '#FFE58A', '#FFF8DC') + J(9, i => zn(`M390 640L${-200 + i * 150} -20H${-130 + i * 150}Z`, '#fff', .2)) + nuages(.85) + mer('#2AA7D8', '#BDF0FF', '#F0C24A') + palais + bato + colonne + tapisR + st('#D42B3C') + sw(tonneau, { '#D08A3E': '#F5B728' }) + caisse, '#7A5320']];
  const H = [null,
    [{ '#2F7F9E': '#35B0A4', '#23647F': '#23877E', '#4A9BB8': '#6BD0C2', '#1E5A86': '#1C7F86', '#8ED4FF': '#9DEBFF', '#2A9BE6': '#17C0CF', '#7FD08C': '#5CCB7A', '#2468CE': '#1590B4', '#5B9BF0': '#4FC3DC' }, '#24586E'],
    [{ '#2F7F9E': '#C26A4C', '#23647F': '#94452F', '#4A9BB8': '#DB8C68', '#1E5A86': '#7A2F48', '#8ED4FF': '#FFB062', '#2A9BE6': '#D9596B', '#8FD8FF': '#FFC08A', '#7FD08C': '#8E4F8C', '#2468CE': '#A53A56', '#5B9BF0': '#D66E80' }, '#5B2A4A'],
    [{ '#2F7F9E': '#4A3F96', '#23647F': '#332A70', '#4A9BB8': '#6A5CC0', '#1E5A86': '#1A1650', '#8ED4FF': '#1B2160', '#2A9BE6': '#1C3A8A', '#8FD8FF': '#6C8BE8', '#7FD08C': '#222B6B', '#2468CE': '#5A35A8', '#5B9BF0': '#8B66DA' }, '#1C1A52'],
    [{ '#2F7F9E': '#8CCBEA', '#23647F': '#64A9CE', '#4A9BB8': '#C2E8F8', '#1E5A86': '#2F78A8', '#8ED4FF': '#D8F6FF', '#2A9BE6': '#3C9ED8', '#7FD08C': '#F4FCFF', '#2468CE': '#2B86C2', '#5B9BF0': '#7CC4EC', '#D08A3E': '#EAF7FF' }, '#335F8C'],
    [{ '#2F7F9E': '#E0A62E', '#23647F': '#B57C14', '#4A9BB8': '#F6CB5C', '#1E5A86': '#8A4A12', '#2468CE': '#B3202F', '#5B9BF0': '#E0525E' }, '#6B3E14'],
    [{ '#2F7F9E': '#CDB8F6', '#23647F': '#A88BE8', '#4A9BB8': '#F1E8FF', '#1E5A86': '#5A3BB0', '#8ED4FF': '#FFE3F4', '#2A9BE6': '#FF9FCB', '#8FD8FF': '#FFF0FA', '#7FD08C': '#FFD0E6', '#2468CE': '#6B49C4', '#5B9BF0': '#A98BF0', '#D08A3E': '#F3E9FF' }, '#6A4FB0']];
  const mis = {}; DECOR = n => { if (!n || mis[n]) return; mis[n] = 1; if (n === 6) { const [m, k] = H[6]; const im = [1080, 2340, doux(sw(salle, m), k)]; pose('body.salon.salon #hall .hb', im); pose('.salb', im); return; } const [d, c] = V[n]; pose(`body.po${n} #scene.i-bg`, [780, 1690, doux(sansP(d), c)]); pose(`.pth.p${n}`, [780, 1690, doux(d, c)]); const [m, k] = H[n]; pose(`body.po${n} #hall .hb`, [1080, 2340, doux(sw(salle, m), k)]); };
  pose('.pth.p0', [780, 1690, doux(port, '#46568A')]);
  { // les mêmes poissons, mais vivants : ils frétillent, battent de la queue et clignent des yeux
    let n = 0; const pv = (x, y, s, c, r, b) => { n++; const st = 'stroke="currentColor" stroke-width="9" stroke-linejoin="round"', u = (n * 37) % 100 / 100; return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><g class="f${b ? ' ton' : ''}" style="--d:${(3.4 + u * 4).toFixed(2)}s;--q:${(.5 + u * .5).toFixed(2)}s;--o:${(3 + u * 3).toFixed(2)}s;--r:-${(n * 1.37 % 7).toFixed(2)}s"><g class="q"><path d="M20 0L52-24L46 0L52 24Z" fill="${c}" ${st}/></g><path d="M-46 0Q-12-34 28-6Q34 0 28 6Q-12 34-46 0Z" fill="${c}" ${st}/><path d="M-40 4Q-10 28 26 5Q-10 12-40 4Z" fill="#fff" opacity=".75"/><g class="o"><ellipse cx="-24" cy="-5" rx="6.500" ry="7.500" fill="#fff"/><ellipse cx="-25" cy="-5" rx="3.200" ry="4.200" fill="#1B1430"/></g></g></g>`; };
    const et = (x0, cs) => cs.map((c, i) => [0, 1, 2].map(j => pv(x0 + (i ? 202 : 80) + (j % 2 ? 8 : -4), 908 + j * 28, .84, c, j % 2 ? 4 : -5)).join('')).join('');
    const d = document.createElement('div'); d.id = 'poi'; d.innerHTML = `<div><svg viewBox="0 0 780 1690"><clipPath id="pbc"><rect x="-60" y="900" width="300" height="157"/></clipPath>${et(-6, ['#3F8FE8', '#F2553C'])}${et(506, ['#FF9A3C', '#22AE9F'])}<g clip-path="url(#pbc)">${pv(62, 1026, 1, '#F28A24', -74, 1)}${pv(30, 1032, 1, '#3F8FE8', -96, 1)}${pv(104, 1030, 1.05, '#E5484D', -62, 1)}</g></svg></div>`; const sc = document.getElementById('scene'); sc.insertBefore(d, sc.firstChild); }
}
 pose('#hall .hb', [1080, 2340, doux(salle, '#2C4A78')]); pose('.fx.sea.i-ubg', [720, 1560, doux(fond, '#24407C')]);
}
const layers = key => gLook(/^L:\d+(\.\d+){7,10}$/.test(key) ? key : LOOK0), layersEy = key => gLook(/^L:\d+(\.\d+){7,10}$/.test(key) ? key : LOOK0, 0, 1);
const objHTML = r => r[5] && r[2] < 3 ? av(wear(r[0]), 108) : r[0] === 144 ? '<i class="sal"></i>' : `<i class="im ob-${{ 1: 'h', 3: 'k', 4: 'a', 8: 'd' }[r[2]]}${r[3]}"></i>`;
const wear = id => { const c = LOOK().slice(2).split('.'), r = RARE.find(x => x[0] === id); c[r[2]] = r[3]; return 'L:' + c.join('.'); };
const HARP_N = 3, RARE_N = 5, rares = () => (ls('lc_rare') || '').split(',').map(Number).filter(i => RARE.some(r => r[0] === i)), hasRare = id => rares().includes(id), games = () => +ls('lc_ng') || 0, bonusHarp = () => +ls('lc_hb') || 0;
function winRare() { const m = RARN.filter(r => !hasRare(r[0])); if (!m.length) return null; const r = rnd(m); ls('lc_rare', [...rares(), r[0]].join(',')); return r; }
function rareModal(r) { play('rev5', .9); vib([40, 40, 80, 40, 120]); modal(`<div class="rwin"><div class="rays r5 on"></div><span class="rbig">${objHTML(r)}</span></div><h2>${r[1]}\u00a0!</h2><p>Accessoire <b>${RARN.filter(x => hasRare(x[0])).length} sur ${RARN.length}</b></p><button class="b bo" data-k="wear${r[0]}">Porter</button><button class="b bi" data-k="close">Plus tard</button>`); }
function giftSheet() { // ce qui se gagne
  const day = dayReady();
  modal(`<h2>Cadeaux</h2><div class="gl2"><button class="grow ${day ? 'on' : ''}" ${day ? 'data-k="day"' : 'disabled'}><i class="im i-caisse"></i><span><b>Caisse du jour</b><small>${day ? 'Ouvre-la\u00a0!' : `Reviens dans ${minuit()}`}</small></span></button>
    <button class="grow" data-k="album"><span class="fsh">${fishArt('cheval', true)}</span><span><b>Album</b><small>${albN()} sur ${ALL.length}</small></span></button></div><button class="b bi" data-k="close">Fermer</button>`);
}
const onglets = i => `<div class="ong"><button class="${i ? '' : 'on'}" data-k="atts">Attaques</button><button class="${i ? 'on' : ''}" data-k="style">Style</button></div>`;
function shopSheet(msg = '') { // ce qui s'achète, pour le style
  const own = rares(), all = RARN.every(r => own.includes(r[0]));
  modal(`<h2>Boutique</h2>${onglets(1)}<div class="solde ${msg ? 'err' : ''}">${msg || perle(PER())}</div>${all ? '' : `<div class="gl2"><button class="grow" data-k="racc"><span class="gth gto" style="display:grid;place-items:center;font:400 2.1rem 'Titan One',sans-serif;color:#7A4A1E">?</span><span><b>Accessoire surprise</b><small>${perle(300)}</small></span></button></div>`}
    <div class="gl2"><button class="grow" data-k="look"><span class="fsh">${av(LOOK(), 46)}</span><span><b>Mon marin</b><small>Coiffures, chapeaux, tenues, tatouages</small></span></button></div><div class="sh3">Prestige<small>Pour frimer</small></div><div class="pres">${RARE.filter(r => r[4] && !r[5]).map(r => { const o = own.includes(r[0]), on = r[0] === 144 && ls('lc_salle') === '1'; return `<div class="shr ${o ? 'on' : ''}"><span class="pim">${objHTML(r)}</span><span><b>${r[1]}</b></span>${o ? `<button class="shb bleu" data-k="${r[0] === 144 ? 'salle' : 'wear' + r[0]}">${on ? 'Retirer' : r[0] === 144 ? 'Installer' : 'Porter'}</button>` : `<button class="shb" data-k="voir-${r[0]}">${perle(r[4])}</button>`}</div>`; }).join('')}</div><button class="b bi" data-k="close">Fermer</button>`);
}
// caisse du jour : trois coups, elle éclate, un accessoire ou un harpon en sort
async function dayCrate() {
  clearFx(); closeModal(); const s = ls('lc_day') === TODAY(-1) ? (+ls('lc_dstk') || 0) + 1 : 1; ls('lc_day', TODAY()); ls('lc_dstk', s); const token = ++MM;
  const reste = RARN.some(r => !hasRare(r[0])), mo = reste ? (+ls('lc_mor') || 0) + 1 : 0, r = mo >= 3 ? winRare() : null; ls('lc_mor', mo % 3); // un bout de skin par jour, le skin entier au 3e
  const es = rnd(ATK.filter(k => ATT[k].at <= PORT() + 1)), pj = PJO() + (reste ? 0 : 100); malAdd(es, LOT); ls('lc_xp', XP() + 60); perAdd(pj); // une attaque de son île, ou de la suivante pour y goûter
  $('#fx').innerHTML = `<div class="fx gfx"><div class="rays r5"></div><h1>${s > 1 ? `Caisse du jour · jour ${s}` : 'Caisse du jour'}</h1><button class="gcr" data-k="hit" aria-label="Ouvrir la caisse"><i class="im i-caisse"></i></button><b class="ghint">Frappe la caisse\u00a0!</b></div>`; play('crate'); vib(20);
  for (let i = 0; i < 3; i++) { await ask(); if (token !== MM || !$('.gcr')) return; const e = $('.gcr'), q = e.getBoundingClientRect(); play('gavel', .6, 1 + i * .18); vib(18 + i * 14); burst(q.left + q.width / 2, q.top + q.height * .4, 8 + i * 6, .8 + i * .2); if (!REDUCE()) e.animate([{ transform: 'none' }, { transform: `scale(${1.1 + i * .05},${.86 - i * .04}) rotate(${i % 2 ? 5 : -5}deg)`, offset: .3 }, { transform: 'scale(.95,1.08)', offset: .6 }, { transform: 'none' }], { duration: 260 }); await new Promise(o => setTimeout(o, 130)); }
  play(r ? 'rev5' : 'rev3', .9); vib([40, 40, 110]); burst(innerWidth / 2, innerHeight * .45, 44, 1.7);
  $('#fx').innerHTML = `<div class="fx gfx open"><div class="rays r5 on"></div><h1>${r ? r[1] + '\u00a0!' : 'Dans ta caisse'}</h1>${r ? `<span class="gwin">${objHTML(r)}</span>` : ''}<div class="pgot g3"><span><small>Perles</small><i class="im i-perle"></i><b>+${fmt(pj)}</b></span><span><small>Attaque</small>${aIco(es)}<b>${ATT[es].n} ×${LOT}</b></span>${reste ? `<span><small>Skin</small><i class="im i-caisse"></i><b>${r ? 'Gagné\u00a0!' : mo + '\u00a0/\u00a03'}</b></span>` : ''}</div><div class="gbt">${r ? '<button class="b bo" data-k="gwear">Porter</button>' : ''}<button class="b ${r ? 'bi' : 'bo'}" data-k="gok">${r ? 'Plus tard' : 'Super'}</button></div></div>`;
  let k; do { k = await ask(); if (token !== MM) return; } while (k !== 'gwear' && k !== 'gok'); if (k === 'gwear') { ls('lc_look', wear(r[0])); play('got'); } home();
}
const randLook = () => { const p = n => Math.floor(Math.random() * n), free = (sl, n) => { const l = Array.from({ length: n }, (_, i) => i).filter(i => !lockOf(sl, i)); return rnd(l); }; const q = p(6); return 'L:' + [rnd(BARB[q > 2 ? 1 : 0].filter(x => !lockOf(0, x[0])))[0], free(1, 7), free(2, 5), free(3, 6), free(4, 7), Math.random() < .5 ? 0 : 1 + p(11), Math.random() < .3 ? 0 : 1 + p(11), Math.random() < .3 ? 0 : 1 + p(11), free(8, 8), 0, q].join('.'); };
let lkTab = 0;
async function lookEdit() {
  stage(true); room(); clearFx(); closeModal(); PICK = null; let cur = LOOK().slice(2).split('.').map(Number);
  const key = () => 'L:' + cur.join('.'), save = () => ls('lc_look', key());
  const big = () => { const b = $('#lkbig'); b.innerHTML = layersEy(key()); if (!REDUCE()) b.animate([{ transform: 'none' }, { transform: 'scale(1.06,.94)', offset: .25 }, { transform: 'scale(.97,1.04)', offset: .55 }, { transform: 'none' }], { duration: 320, easing: 'ease-out' }); };
  const grid = () => { const s = SLOTS[lkTab], bb = lkTab === 1 && BARB[cur[10] > 2 ? 1 : 0], val = i => bb ? bb[i][0] : i; $('#lkgrid').className = 'lkg' + (lkTab ? lkTab === 1 ? ' lk4' : '' : ' lk3'); $('#lkgrid').style.marginTop = lkTab ? '' : '14px'; $('#lkcol').style.display = lkTab ? '' : 'none';
    $('#lkgrid').innerHTML = (bb ? bb.map(x => x[1]) : s.l).map((n, i) => { const no = lockOf(SIX(lkTab), val(i)); let c = [...cur]; if (lkTab) c[SIX(lkTab)] = val(i); else c = tete(cur, i); return `<button class="lki ${cur[SIX(lkTab)] === val(i) ? 'on' : ''} ${no ? 'lock' : ''}" data-k="i${i}" aria-pressed="${cur[SIX(lkTab)] === val(i)}"><span class="th ${s.o ? 'tho' : 't' + s.z}">${s.o ? (i ? `<i class="im ob-${s.o}${i}"></i>` : '<b class="nob"></b>') : gLook('L:' + c.join('.'), 1)}</span>${no ? '<span class="lk1">' + perle(no[4] || ACP) + '</span>' : ''}${n}</button>`; }).join('');
    $('#lkcol').innerHTML = lkTab === 1 && cur[0] === 6 ? '<span class="lkh">Rasé de près\u00a0!</span>' : s.c ? GTEINT.map((c, i) => `<button class="lkd ${cur[s.c] === i ? 'on' : ''}" data-k="q${i}" aria-label="${GCN[i]}" style="${c ? `--c:rgb(${c})` : ''}">${c ? '' : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#101A33" stroke-width="3.4" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.6h4.6"/></svg>'}</button>`).join('') : `<span class="lkh">${s.l && s.l.some((_, i) => lockOf(SIX(lkTab), i)) ? 'Un prix\u00a0? Achète-le avec tes perles' : ''}</span>`;
    document.querySelectorAll('.lkt button').forEach((b, i) => { b.classList.toggle('on', i === lkTab); b.setAttribute('aria-pressed', i === lkTab); }); };
  $('#app').innerHTML = `<div class="lk"><div class="lktop"><button class="ic" data-k="ok" aria-label="Retour"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><button class="me-chip lkn" data-k="nm">${NAME()} <u>changer</u></button>
      <button class="ic" data-k="rnd" aria-label="Au hasard"><svg width="24" height="24" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4.5" fill="#fff"/><g fill="#1247A6"><circle cx="8" cy="8" r="1.8"/><circle cx="16" cy="8" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="8" cy="16" r="1.8"/><circle cx="16" cy="16" r="1.8"/></g></svg></button></div>
    <button class="lkbig" id="lkbig" data-k="rnd" aria-label="Au hasard"></button><i class="lkc"></i>
    <div class="lkt">${SLOTS.map((s, i) => `<button data-k="s${i}">${s.t}</button>`).join('')}</div><div class="lkcol" id="lkcol"></div>
    <div class="lkg" id="lkgrid"></div>
    <button class="b bo" data-k="ok" style="min-height:56px;font-size:1.5rem">C’est moi\u00a0!</button></div>`;
  $('#lkbig').innerHTML = layersEy(key()); grid(); if (!ls('lc_lkv')) { ls('lc_lkv', '1'); setTimeout(() => { if ($('.lk') && !$('#modal').firstChild) spot('.lkt', 'Son style', 'Choisis une catégorie. <b>Un prix affiché</b>\u00a0: ça s’achète avec tes perles.', { quit: () => {} }); }, 600); }
  for (;;) {
    const k = await ask();
    if (k === 'ok') { save(); return home(); }
    if (k === 'nm') { save(); return askName(true); }
    if (k === 'rnd') { cur = randLook().slice(2).split('.').map(Number); play('flip', .8); play('got', .5, 1.2, { delay: .1 }); vib(20); save(); big(); grid(); }
    else if (/^s\d$/.test(k)) { lkTab = +k[1]; play('tap', .6, 1.2); grid(); }
    else if (/^q\d+$/.test(k)) { cur[SLOTS[lkTab].c] = +k.slice(1); play('ready', .7, .9 + Math.random() * .4); vib(10); save(); big(); const x = $('#lkcol').scrollLeft; grid(); $('#lkcol').scrollLeft = x; }
    else if (/^i\d$/.test(k)) { const i = +k[1], v = lkTab === 1 ? BARB[cur[10] > 2 ? 1 : 0][i][0] : i, no = lockOf(SIX(lkTab), v); if (no) { play('miss', .4); accVoir(no); } else { if (!lkTab) cur = tete(cur, i); else cur[SIX(lkTab)] = lkTab === 1 ? BARB[cur[10] > 2 ? 1 : 0][i][0] : i; play('ready', .8, .9 + Math.random() * .4); vib(12); save(); big(); grid(); } }
  }
}
// ---------- s'entraîner depuis l'accueil : les vraies mécaniques, sans enjeu
function record() {
  const xp = XP(), best = +ls('lc_best2') || 0, nac = albN();
  modal(`<i class="im i-coupe" style="width:92px;height:96px;margin:0 auto"></i><h2>${best ? fmt(best) + ' points' : 'Pas encore de record'}</h2><p>${best ? 'Ta meilleure partie.' : 'Termine une partie pour l’inscrire ici.'}<br>Niveau <b>${lvlOf(xp)}</b> · Album <b>${nac} sur ${ALL.length}</b></p><button class="b bi" data-k="close">Fermer</button>`);
}
// ---------- la vie du port : un poisson saute hors de l'eau de temps en temps

let MM = 0;
const ELLES = /^(Camille|leaa|Sarah|Ines|Emma|claire|Manon|Charlotte|pauline|chloe|louise|marinette|Ana|Lola|zoe|Nadia)/; // pas de barbe pour ces prénoms
function loupLook(taken, fille) { // jamais deux fois le même visage ni le même chapeau autour de la table
  const K = [LOOK(), ...taken].map(String).filter(x => /^L:/.test(x)).map(x => x.slice(2).split('.').map(Number)), not = (i, l) => { const f = l.filter(x => !K.some(k => k[i] === x)); return rnd(f.length ? f : l); }, c = (p, l) => Math.random() < p ? 0 : rnd(l);
  return 'L:' + [not(0, fille ? [1, 7, 8, 9] : [0, 2, 3, 4, 5, 6, 10]), not(1, [0, 1, 2, 3, 4, 5]), not(2, [0, 1, 2, 3, 4]), Math.random() < .2 ? 1 + Math.floor(Math.random() * 4) : 0, Math.random() < .28 ? 1 + Math.floor(Math.random() * 6) : 0, c(.62, [11, 10, 9, 3]), c(.4, [1, 2, 3, 4, 5, 6, 7, 10]), c(.45, [1, 3, 4, 5, 6, 7, 10]), 0, 0, not(10, [0, 1, 2]) + (fille ? 3 : 0)].join('.');
}
function makeOpp(taken) {
  const girl = taken.some(x => ELLES.test(x)), name = rnd(PSEUDOS.filter(n => !taken.includes(n) && !(girl && ELLES.test(n)))); // au plus une fille par table, elles partagent le même visage
  const lv = Math.max(1, lvlOf(XP()) + Math.floor(Math.random() * 9) - 3);
  return { id: name, name, av: loupLook(taken, ELLES.test(name)), style: rnd(STYLES), lv };
}
// ---------- le défi du jour : mêmes caisses, mêmes adversaires, mêmes attaques pour tout le monde, un essai par jour
const LIEN = 'https://lacriee.app/?de=defi';
const defN = () => { const d = new Date(); return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 11, 28)) / 864e5) + 1; }; // le n° 1 est celui du 28 décembre 2026
const graine = (n, f) => { let a = Math.imul(n + 7, 2654435761) >>> 0; const r0 = Math.random; Math.random = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; try { return f(); } finally { Math.random = r0; } }; // le hasard du jour, le même sur tous les téléphones
const defR = () => { try { const r = JSON.parse(ls('lc_defi')); return r && r.n === defN() ? r : null; } catch (e) { return null; } }, defFait = () => { const r = defR(); return !!r && (r.s !== undefined || r.q); }, defGarde = r => ls('lc_defi', JSON.stringify(r));
const PLC = ['1er 🥇', '2e 🥈', '3e 🥉', '4e'], CAR = ['', '⬜', '🟩', '🟧', '🟪', '🟨'];
const defTxt = r => `🐟 La Criée, défi n° ${r.n}\n${fmt(r.s).replace(/\u202f/g, ' ')} points · ${PLC[r.p]}\n${r.f.map(x => x[2] ? CAR[x[1]] : '⬛').join('')}\nTu fais mieux ?\n${LIEN}`;
async function defPart() {
  const r = defR(); if (!r || r.s === undefined) return; const text = defTxt(r);
  if (navigator.share) try { await navigator.share({ text }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(text); toast('Score copié\u00a0!', 'gold'); } catch (e) { modal(`<h2>Ton score</h2><textarea class="ptx" rows="6" readonly>${text}</textarea><p>Copie-le et envoie-le à tes amis.</p><button class="b bi" data-k="close">Fermer</button>`); const t = $('.ptx'); if (t) t.select(); }
}
function defSheet() {
  const r = defR(); if (!r) return; play('tap', .6);
  modal(r.q ? `<h2>Défi n°\u00a0${r.n}</h2><p>Tu l’as abandonné.<br>Prochain défi dans <b class="nw">${minuit()}</b>.</p><button class="b bi" data-k="close">Fermer</button>` : `<h2>Défi n°\u00a0${r.n}</h2><div class="dfs">${fmt(r.s)} pts</div><p><b>${PLC[r.p]}</b></p><div class="sq5">${r.f.map(x => `<span class="${x[2] ? 'g r' + x[1] : ''}">${fishArt(x[0], true)}</span>`).join('')}</div><button class="b bo" data-k="dpart">Partager mon score</button><p>Prochain défi dans <b class="nw">${minuit()}</b></p><button class="link" data-k="close">Fermer</button>`);
}
async function defi() {
  if (defFait()) { home(); return defSheet(); } const n = defN(), r = defR(), e = r ? r.e || 0 : 0; if (e > 2) { defGarde({ n, q: 1 }); home(); return defSheet(); } defGarde({ n, e: e + 1 }); // une page fermée par erreur se relance, trois fois au plus
  stage(false); room(); const token = ++MM; closeModal(); $('#fx').innerHTML = '';
  const seats = graine(n, () => { const o = []; while (o.length < 3) o.push(makeOpp(o.flatMap(x => [x.name, x.av]))); const l = r => ALL.filter(f => f.r === r && !f.ok); o.defi = { n, fams: [1, 2, 3, 4].map(r => rnd(l(r)).k).concat('cheval'), eq: shuffle(['gull', 'ink', 'crab', 'spy', 'net']).slice(0, 2), regle: n < 2 ? rnd(['norm', 'lots', 'mer', 'fete']) : 'norm' }; return o; }), D = seats.defi;
  if (!await lobby(seats, token, 0)) return; const m = D.regle === 'norm' ? '' : RULES[D.regle].n;
  $('#app').innerHTML = `<div class="goal" data-k="gogo"><h1>Défi du jour</h1><p class="but">Les mêmes caisses pour tout le monde.</p>${m ? `<p class="mdj">${m}\u00a0: ${D.regle === 'fete' ? 'une famille vaut double.' : RULES[D.regle].t.charAt(0).toLowerCase() + RULES[D.regle].t.slice(1)}</p>` : ''}<div class="gr">${D.fams.map((k, i) => `<span style="animation-delay:${i * .16}s">${hsCard(k, 92)}</span>`).join('')}</div></div>`;
  play('riffle'); await Promise.race([sleep(3800), sleep(700).then(ask)]); PICK = null; if (token !== MM) return;
  return wipe(() => graine(n + 5000, () => newGame(seats)));
}
const armes = () => `<div class="arms2 ${NIV() > 3 ? 'chg' : ''}" ${NIV() > 3 ? 'data-k="atts" role="button" tabindex="0"' : ''}><b>Tes attaques</b><span class="rg"><i class="im i-iharp"></i></span>${(NIV() > 3 ? attEq() : games() ? ['gull', 'ink'] : []).map(k => `<span><i class="im i-${ATT[k].i}"></i></span>`).join('')}${NIV() > 3 ? '<u>Changer</u>' : ''}</div>`; // ce qu'on emporte, juste avant la partie
async function matchmaking(keep = []) {
  if (sansAtt()) return; ileRet(); if (NIV() > 3 && PER() < MISE[ILE()]) return ileBas() < 0 ? demain() : tropCher();
  putPort(); stage(false); room(); const token = ++MM; closeModal(); $('#fx').innerHTML = ''; const seats = [...keep], a = alb();
  { const b = bossNow(), i = seats.findIndex(s => s.boss); if (i >= 0) seats.splice(i, 1); if (b) seats.splice(0, seats.length > 2 ? 1 : 0, b); keep = seats.slice(0, i >= 0 || !b ? seats.length : 0); if (b && i < 0) seats.splice(1); }
  while (seats.length < 3) seats.push(makeOpp([...seats.map(s => s.name), ...seats.map(s => s.av)]));
  if (!await lobby(seats, token, Math.min(3, keep.length))) return;
  $('#app').innerHTML = `<div class="goal" data-k="gogo"><h1>Réunis 3 pareils</h1>${nextFams().some(k => F[k].r === 5) ? '<p class="but or">Une carte à 1\u00a0000 se cache ici\u00a0!</p>' : '<p class="but">Celui qui a le plus de points gagne.</p>'}<div class="gr">${nextFams().map((k, i) => `<span style="animation-delay:${i * .16}s">${hsCard(k, 108, '', albLv(a[k]) === 3)}</span>`).join('')}</div>${armes()}<div class="go">${seats.map(s => `<span>${av(s.av, 58)}${s.name}</span>`).join('')}</div></div>`;
  play('riffle'); for (let i = 0; i < 5; i++) setTimeout(() => { if (token === MM) play('card', .6, .9 + i * .07, { gap: 0 }); }, (120 + i * 160) / SPD);
  { let ok = 0, t = 0, vuM = 0; sleep(600).then(ask).then(() => { ok = 1; }); const fin = NIV() > 3 ? 3200 : 2600; // l'attente s'arrête tant que la fiche des attaques est ouverte
    while (!ok && t < fin && token === MM) { await sleep(100); if ($('#modal').firstChild) { vuM = 1; t = 0; } else { if (vuM) { vuM = 0; t = fin - 1500; const e = $('.goal .arms2'); if (e) e.outerHTML = armes(); } t += 100; } } }
  PICK = null; if (token !== MM) return;
  return wipe(() => newGame(seats));
}

// ---------- partie
let G = null;
// ordre des caisses : au moins 3 belles prises (Bars, Thon) dans les 5 dernières, et pas de Thon dans les 2 premières
function makeDeck() {
  let d;
  for (let i = 0; i < 400; i++) { d = shuffle(FISH.flatMap(f => Array(SET).fill(f.k))); if (d.slice(0, 5).filter(k => F[k].r >= 4).length >= (FISH.length > 3 ? 3 : 2) && !d.slice(-2).some(k => F[k].r === 5)) break; }
  return d;
}
const depot = (r, on) => r.boss ? [100, ...Array(PORT()).fill(50)] : on && games() && ILE() > 3 ? [50] : []; // ce que l'île ajoute aux 200 de départ
function newGame(opps, run = true) {
  const DF = opps.defi; HURRY = 1; if (DF) setFish(DF.fams); else if (run) { const l = nextFams(); setFish(l); ls('lc_last', l.join(',')); ls('lc_next', ''); } else setFish(BASE);
  const deck = makeDeck();
  const mk = (r, bot) => ({ ...r, bot, bills: [...START_BILLS, ...(DF && defN() === 1 ? [100] : []), ...depot(r, bot && run && !DF)], dep: depot(r, bot && run && !DF), fish: {}, harp: r.boss ? 3 + Math.floor(PORT() / 2) : bot && run && !DF && games() && ILE() > 2 ? 3 : 2, puff: 1, kept: 0, gull: 1, ink: 0 });
  const num = shuffle(deck.map((_, i) => i + 1)); const niv = run && !DF ? NIV() : 4; G = { niv, defi: DF, num, open: {}, players: [mk({ id: 'me', name: 'Toi', av: 'fermier' }, false), ...opps.map(o => mk(o, true))], deck, gulls: N0() > 9 ? [9 + Math.floor(Math.random() * 4), ...(Math.random() < .4 ? [4 + Math.floor(Math.random() * 3)] : [])] : [5 + Math.floor(Math.random() * 2), ...(Math.random() < .2 ? [2] : [])], morue: 0, endTurns: 0, active: 0, think: null, opps };
  G.vrai = run && !DF && niv > 3; G.deb = run && !DF && niv === 3 ? games() + 1 : 0; G.eq = DF ? DF.eq : G.vrai ? attEq() : G.deb === 1 ? [] : ['gull', 'ink']; if (DF) G.lv = .6; for (const k of ATK) G.players[0][k] = G.eq.includes(k) ? G.vrai ? Math.min(MAXA, attN(k)) : 1 : 0; // la première partie n'entame pas la malle
  if (run && !DF && niv > 3) { const k = skNow(), l = skLv(k), me = G.players[0]; G.sk = k; G.skl = l; if (k === 'harp') me.harp += l; if (k === 'puff') me.puff += l; if (k === 'purse') for (let i = 0; i < l; i++) me.bills.push(50); }
  G.inkB = niv > 3 ? 1 : 0; G.tn = 0; if (G.deb === 1) G.players.forEach(p => { p.harp = p.bot ? 0 : 3; }); if (niv < 2) G.players.forEach(p => { p.harp = p.puff = 0; }); if (niv < 3) { G.gulls = []; for (const k of ATK) G.players[0][k] = 0; } if (DF) { G.rule = null; G.roue = null; putRule(G, DF.regle); } else if (run && niv > 3) setRule(G);
  if (run && !DF && niv > 3) { G.mise = MISE[ILE()]; G.ile = ILE(); perAdd(-G.mise); ls('lc_enc', G.mise); } if (run && !(history.state && history.state.jeu)) retour(); lecOff(); if (G.deb === 2) { G.gulls = []; G.gd = 1; G.active = 1; document.body.classList.add('lec1', 'n-vol', 'v-vol'); } if (G.deb === 1) { G.gulls = []; G.gd = 0; G.active = 1; document.body.classList.add('lec1'); const j = Math.max(0, deck.findIndex(k => F[k].r === 2)), k = deck.splice(j, 1)[0]; G.open[num.splice(j, 1)[0]] = k; G.players[1].fish[k] = 1; } // un adversaire a déjà une carte : on la harponne tout de suite
  if (run && !DF && niv > 1 && bonusHarp()) { G.hb = 1; G.players[0].harp++; const g0 = G, iv = setInterval(() => { if (G !== g0) return clearInterval(iv); if (!$('.bar') || $('#fx').firstChild) return; setTimeout(() => { if (G !== g0 || g0.hbt || $('#fx').firstChild || $('#modal').firstChild) return; g0.hbt = 1; clearInterval(iv); toast(`Harpon offert\u00a0: tu en as ${ME().harp}\u00a0!`, 'gold'); }, 700 / SPD); }, 200); }
  
  if (run) loop();
}
const ME = () => G.players[0];
const cnt = (p, k) => p.fish[k] || 0;
const total = p => p ? sum(p.bills) : 0;
const complete = k => G.players.some(p => cnt(p, k) === SET);
function give(p, k, n = 1) { p.fish[k] = cnt(p, k) + n; if (G && (!G.train || G.first) && p === ME() && p.fish[k] === SET) famFx(k); else if (G && !G.train && p !== ME() && p.fish[k] === SET && G.deck.length) toast(`${p.name} réunit une famille\u00a0!`); }
function take(p, k, n = 1) { p.fish[k] = cnt(p, k) - n; if (!p.fish[k]) delete p.fish[k]; }
function moveBills(from, to, arr) { { const o = [...from.bills]; if (!arr.every(v => { const i = o.indexOf(v); return i >= 0 && o.splice(i, 1); })) { from.bills = spend(from.bills, sum(arr)); to.bills.push(...arr); return; } } for (const v of arr) { const i = from.bills.indexOf(v); if (i >= 0) { from.bills.splice(i, 1); to.bills.push(v); } } }
const nm = p => p.id === 'me' ? NAME() : p.name;
function trades(a) {
  const out = [];
  for (const b of G.players) if (b !== a) for (const f of FISH) {
    const x = cnt(a, f.k), y = cnt(b, f.k);
    if (x > 0 && y > 0 && x < SET && y < SET) out.push({ to: b, k: f.k, n: 1 });
  }
  return a.bills.length && nv() > 3 ? out : [];
}
function sets(p) { return FISH.filter(f => cnt(p, f.k) === SET); }
const pairs = p => FISH.filter(f => cnt(p, f.k) === SET - 1);
function score(p) { const s = sets(p); return sum(s.map(f => f.v)) * s.length + sum(pairs(p).map(f => f.v / 2)); } // une paire rapporte la moitié

// billets : combinaisons
function combos(bills, fn) {
  const ds = [10, 50, 100, 200, 500], avail = ds.map(d => bills.filter(x => x === d).length), cur = [0, 0, 0, 0, 0];
  const rec = i => { if (i === 5) return fn(cur); for (let c = 0; c <= avail[i]; c++) { cur[i] = c; rec(i + 1); } };
  rec(0);
}
const toBills = c => { const out = []; [10, 50, 100, 200, 500].forEach((d, i) => { for (let j = 0; j < c[i]; j++) out.push(d); }); return out; };
function overPay(bills, amount) {
  let best = null, bs = Infinity, bc = Infinity;
  combos(bills, c => { const s = c[0] * 10 + c[1] * 50 + c[2] * 100 + c[3] * 200 + c[4] * 500, n = c.reduce((a, b) => a + b, 0);
    if (s >= amount && (s < bs || (s === bs && n < bc))) { bs = s; bc = n; best = [...c]; } });
  return best ? toBills(best) : null;
}
const mkB = a => { const o = []; for (const d of [200, 100, 50, 10]) while (a >= d) { o.push(d); a -= d; } return o; };
const spend = (bills, a) => { const p = overPay(bills, a), o = [...bills]; if (!p) return []; for (const v of p) o.splice(o.indexOf(v), 1); return [...o, ...mkB(sum(p) - a)]; }; // ce qui reste après avoir payé juste
const bestPay = (bills, a) => { const p = overPay(bills, a); return !p ? null : sum(p) === a ? p : mkB(a); };
function sums(bills) { const s = new Set(); combos(bills, c => s.add(c[0] * 10 + c[1] * 50 + c[2] * 100 + c[3] * 200 + c[4] * 500)); return [...s].sort((a, b) => a - b); }
function nearest(bills, target) {
  let best = [0, 0, 0, 0, 0], bd = Infinity;
  combos(bills, c => { const s = c[0] * 10 + c[1] * 50 + c[2] * 100 + c[3] * 200 + c[4] * 500, d = Math.abs(s - target) + (s > target ? 15 : 0); if (d < bd) { bd = d; best = [...c]; } });
  return toBills(best);
}

// mes cartes : une case fixe par poisson, toujours au même endroit, toujours visible
let SALEK = null;
const handHTML = feu => { const me = ME(); return FISH.map(f => { const n = cnt(me, f.k);
  return `<button class="hslot hs${f.r} ${n ? '' : 'none'} ${n >= SET ? 'full' : ''} ${feu && SALEK === f.k ? 'cur' : ''}" data-k="card" data-f="${f.k}" data-n="${n}" aria-label="${f.n} : ${n} carte${n > 1 ? 's' : ''} sur ${SET}"><span class="hsa">${hsCard(f.k, 58)}</span><b class="hv ${n === SET - 1 && !complete(f.k) ? 'p' : G.fete === f.k ? 'f' : ''}">${n === SET - 1 ? 'encore\u00a01' : (G.fete === f.k ? '×2\u00a0' : '') + fmt(f.v)}</b><em>${f.n.replace(/^L[ea] |^L’/, '')}</em><span class="hsp">${Array.from({ length: SET }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span></button>`; }).join(''); };
const slotOf = k => document.querySelector(`#hand .hslot[data-f="${k}"]`);
function freshHand() { const h = $('#hand'); if (!h || !G) return; { const e = $('#pts'); if (e) e.outerHTML = ptsBtn(); } const was = {}; h.querySelectorAll('.hslot').forEach(e => { was[e.dataset.f] = +e.dataset.n; }); h.innerHTML = handHTML(!!document.querySelector('.panel.feu')); h.querySelectorAll('.hslot').forEach(e => { const d = +e.dataset.n - was[e.dataset.f]; if (d) { e.classList.add(d > 0 ? 'gain' : 'loss'); if (d > 0) glints(e, 8); } }); }
// ---------- écran de jeu
function draw(center, cls = '') {
  if (!G) return;
  const me = ME();
  stage(true); const vt = true, en = !!G.vente, bc = document.body.classList; bc.add('vente'); bc.toggle('enc', en); bc.toggle('hvac', vt && /dying/.test(cls)); bc.toggle('hnoir', vt && /dark/.test(cls)); if (vt) layHall(); const sc = /feu/.test(cls) ? 'salle' : 'port'; if (sc !== sceneSnd) setAmb(sc);
  $('#app').innerHTML = `<div class="bar"><button class="ic" data-k="quit" aria-label="Quitter"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      ${G.train ? `<span class="info" style="padding-left:14px">${G.first ? 'Découverte' : 'Essai'}</span>` : `<span class="info" aria-label="${plural(G.deck.length, 'caisse')}">${G.deck.length ? `<i class="im i-caisse"></i>${G.deck.length}` : nv() < 4 ? 'Fin' : 'Duels'}</span>${rulePill()}`}</div>
    <div class="bots">${G.players.slice(1).map(p => `<div class="bot ${p.boss ? 'boss' : ''} ${G.active === G.players.indexOf(p) ? 'on' : ''} ${vt && G.pan && G.pan[p.id] ? 'bid' : ''} ${(G.vente ? G.lead === p.id : G.active === G.players.indexOf(p)) ? 'lead' : ''} ${vt && G.won === p.id ? 'won' : ''} ${G.panNew === p.id ? 'mise' : ''} ${en && G.seller === p ? 'rvend' : en && G.pan && G.pan[p.id] && G.lead !== p.id ? 'rdep' : ''}" id="seat-${p.id}" data-k="tete" data-p="${G.players.indexOf(p)}" aria-label="${p.name} : voir ses cartes">${av(p.av, 60)}${en ? (G.seller === p ? '<b class="role">Vend</b>' : G.pan && G.pan[p.id] ? `<b class="role">${fmt(G.pan[p.id])}</b>` : '') : ''}${panHTML(p, G.players.indexOf(p) - 1)}${/feu/.test(cls) && SALEK && G.seller !== p && cnt(p, SALEK) ? `<span class="riv">${hsCard(SALEK, 28)}</span>` : ''}<span class="nm">${p.name}</span>
      <span class="botbills" data-k="sous" data-p="${G.players.indexOf(p)}" id="money-${p.id}" aria-label="${plural(p.bills.length, 'billet')}">${bourse(p, p.bills.length)}</span>
      <div class="minis">${FISH.filter(f => cnt(p, f.k)).map(f => `<button class="mini" data-k="card" data-f="${f.k}" aria-label="${f.n} : ${cnt(p, f.k)}">${fishArt(f.k, true)}<b>${cnt(p, f.k)}</b></button>`).join('') }</div>
      ${p.ink && G.seller !== p ? INKV + INKT : ''}<span class="st">${G.think === p.id ? '<span class="think"><i></i><i></i><i></i></span>' : ''}</span></div>`).join('')}</div>
    <div class="panel ${cls}" id="panel">${center}</div>
    <div class="sp"></div>
    <div class="me" id="seat-me"><div class="top">${stealBtn()}${attBtns()}<span class="mico"><span class="bill i-bb sm"></span></span><span class="money ${total(me) >= 1000 ? 'k' : ''}" data-k="sous" data-p="0" id="money-me">${fmt(total(me))}</span>${G.train ? '' : ptsBtn()}</div>
      <div class="hand ${FISH.length === 3 ? 'h3' : ''}" id="hand">${handHTML(/feu/.test(cls))}</div></div>`;
}

// ---------- petite animation quand on gagne ou perd des billets
function moneyFx() {
  if (!G) return;
  if (G.live) { if (G.snap) G.snap.me = G.live; G.live = null; }
  const old = G.snap; G.snap = Object.fromEntries(G.players.map(p => [p.id, [...p.bills]]));
  if (!old || REDUCE()) return;
  for (const p of G.players) {
    const rest = [...(old[p.id] || [])], plus = [];
    for (const v of p.bills) { const i = rest.indexOf(v); if (i >= 0) rest.splice(i, 1); else plus.push(v); }
    if (!plus.length && !rest.length) continue;
    if (p !== ME()) {
      if (p.vis !== undefined) { delete p.vis; continue; } // déjà animé pendant le transfert
      const d = p.bills.length - old[p.id].length, el = document.getElementById('money-' + p.id);
      if (el && d) el.querySelectorAll('.fan,.cntb').forEach(e => e.classList.add(d > 0 ? 'in' : 'out'));
      if (el && plus.length) glints(el, 4); continue;
    }
    const m = $('#money-me'), a = sum(old.me), b = total(p); if (!m) continue;
    if (a !== b) { // le compteur défile
      m.classList.add(b > a ? 'up' : 'dn'); m.textContent = fmt(a); const t0 = performance.now(), D = 550 / SPD;
      const step = t => { const u = Math.min(1, Math.max(0, (t - t0) / D)); m.textContent = u < 1 ? fmt(Math.round((a + (b - a) * u) / 10) * 10) : fmt(b); if (u < 1 && m.isConnected) requestAnimationFrame(step); };
      requestAnimationFrame(step); vib(12); b > a ? sWin() : sLose();
    }
    const at = v => document.querySelector(`.wg[data-d="${v}"]`);
    [...new Set(plus)].forEach((v, i) => { const e = at(v); if (e) { e.style.animationDelay = i * 80 / SPD + 'ms'; e.classList.add('in'); glints(e, 6, i * 80); } });
    [...new Set(rest)].forEach(v => { const e = at(v); if (e && !e.classList.contains('in')) e.classList.add('out'); });
    rest.slice(0, 6).forEach((v, i) => { // les billets partis s'envolent hors de la caisse
      const r = (at(v) || m).getBoundingClientRect(); if (!r.width) return;
      const f = document.createElement('div'); f.className = 'fallb'; f.innerHTML = bill(v, true); f.style.left = r.left + 'px'; f.style.top = r.top + 'px'; document.body.appendChild(f);
      const s = Math.random() < .5 ? -1 : 1, x = s * (16 + Math.random() * 34), kill = () => f.remove();
      f.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${x * .5}px,-30px) rotate(${s * 14}deg)`, opacity: 1, offset: .35 }, { transform: `translate(${x}px,34px) rotate(${s * 70}deg) scale(.8)`, opacity: 0 }], { duration: 720 / SPD, delay: i * 70 / SPD, easing: 'ease-out', fill: 'both' }).onfinish = kill; setTimeout(kill, 1600);
    });
  }
}
function glints(el, n, delay = 0) {
  const r = el.getBoundingClientRect(); if (!r.width) return;
  for (let i = 0; i < n; i++) { const g = document.createElement('i'); g.className = 'glint'; g.style.left = r.left + Math.random() * r.width - 7 + 'px'; g.style.top = r.top + Math.random() * r.height - 7 + 'px'; document.body.appendChild(g); const kill = () => g.remove();
    g.animate([{ transform: 'scale(0)' }, { transform: 'translateY(-10px) scale(1) rotate(45deg)', offset: .4 }, { transform: 'translateY(-26px) scale(0) rotate(120deg)' }], { duration: 650 / SPD, delay: (delay + 120 + i * 45) / SPD, fill: 'both' }).onfinish = kill; setTimeout(kill, 1600); }
}
// écran trop court : la main se replie pour que tout reste visible
const fit = () => { const a = $('#app'); a.style.zoom = ''; const h = document.documentElement.scrollHeight; if (h > innerHeight + 2) a.style.zoom = Math.max(.7, Math.floor(innerHeight / h * 100 - 1) / 100); };
new MutationObserver(l => { if (l.some(m => m.target.id === 'app')) { fit(); setHall(); } }).observe($('#app'), { childList: true });
addEventListener('resize', () => { if (document.body.classList.contains('vente')) layHall(); fit(); setHall(); }); document.fonts && document.fonts.ready.then(fit);
let GL = 3; const _draw = draw; draw = function (c, cls) { const a = $('#app'); a.style.zoom = ''; _draw(c, cls); a.classList.remove('tight', 'tight2'); const o = () => document.documentElement.scrollHeight > innerHeight + 2; if (o()) { a.classList.add('tight'); if (o()) a.classList.add('tight2'); }
  a.classList.remove('g1', 'g2', 'g3'); const fe = !!a.querySelector('.panel.feu .candle'); if (!fe) GL = 3; else while (GL > 0) { a.classList.add('g' + GL); if (!o()) break; a.classList.remove('g' + GL--); }
  fit(); moneyFx(); };
const mood = (m, sel = '#pcard') => { const e = document.querySelector(sel + ' .art .im'); if (!e) return; e.classList.remove('mo1', 'mo2', 'mo3'); if (m && !/i-(chat|bt\d|crevette|sardine)\b/.test(e.className)) e.classList.add('mo' + m); };
const cardHTML = (k, sm, id = 'pcard') => `<button class="cardbtn" data-k="card" data-f="${k}" aria-label="Voir ${F[k].n}">${hsCard(k, sm ? 104 : 140, id)}</button>`;
const whoHTML = (p, text) => `<div class="who${p === ME() ? ' mewho' : ''}">${av(p.av, 44)}<h2 style="flex:1">${text}</h2></div>`;
const center = t => `<p style="text-align:center">${t}</p>`;
async function say(html, ms = 2600) {
  draw(html);
  const pn = $('#panel'); if (pn) pn.dataset.k = 'ok';
  await Promise.race([ask(), sleep(ms)]); PICK = null;
}

async function sayWait(html) { return say(html, 3400); }
// flux visibles : une carte ou des billets volent d'un endroit à un autre
const REDUCE = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
const seatEl = p => document.getElementById('seat-' + p.id);
function flyEl(html, from, to, { dur = 650, delay = 0, end = .55 } = {}) {
  dur *= HURRY; delay *= HURRY;
  return new Promise(res => {
    if (!from || !to || REDUCE()) return res();
    const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
    const el = document.createElement('div'); el.className = 'flyer'; el.innerHTML = html; document.body.appendChild(el);
    const w = el.offsetWidth, h = el.offsetHeight;
    const x0 = a.left + a.width / 2 - w / 2, y0 = a.top + a.height / 2 - h / 2, x1 = b.left + b.width / 2 - w / 2, y1 = b.top + b.height / 2 - h / 2;
    const mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 50;
    let finished = false; const done = () => { if (finished) return; finished = true; el.remove(); res(); };
    const an = el.animate([{ transform: `translate(${x0}px,${y0}px) scale(1)`, opacity: 0 }, { transform: `translate(${x0}px,${y0}px) scale(1.08)`, opacity: 1, offset: .08 },
      { transform: `translate(${mx}px,${my}px) scale(1)`, opacity: 1, offset: .5 }, { transform: `translate(${x1}px,${y1}px) scale(${end})`, opacity: .15 }],
      { duration: dur / SPD, delay: delay / SPD, easing: 'cubic-bezier(.45,.05,.35,1)', fill: 'both' });
    an.onfinish = done; setTimeout(done, (dur + delay) / SPD + 400);
  });
}
function floatTxt(target, text, cls = '') {
  if (!target) return;
  const r = target.getBoundingClientRect(), el = document.createElement('div');
  el.className = 'float ' + cls; el.textContent = text; el.style.left = (r.left + r.width / 2) + 'px'; el.style.top = (r.top + 6) + 'px';
  document.body.appendChild(el); setTimeout(() => el.remove(), 1500);
}
function bump(p) { if (p === ME()) freshHand(); const s = seatEl(p); if (s) { s.classList.remove('bump'); void s.offsetWidth; s.classList.add('bump'); } }
// billets du payeur au receveur : ils quittent la liasse un par un, un fil relie les deux joueurs, chaque liasse se met à jour
const purse = (p, v) => p === ME() ? (v !== undefined && document.querySelector(`.wg[data-d="${v}"]`)) || $('#seat-me') : document.querySelector(`[id="money-${p.id}"]`) || seatEl(p);
const bourse = (p, n) => p.vu ? `<span class="vub"><i class="im i-lvue"></i>${fmt(total(p))}</span>` : fanHTML(n);
function setPurse(p, d) { // liasse d'un adversaire : un billet de plus ou de moins
  if (p === ME()) return; p.vis = (p.vis ?? p.bills.length) + d; const e = document.querySelector(`[id="money-${p.id}"]`); if (!e) return;
  e.innerHTML = bourse(p, Math.max(0, p.vis)); if (p.vu) setTimeout(() => { const v = e.isConnected && e.querySelector('.vub'); if (v) v.lastChild.textContent = fmt(total(p)); }, 700); e.querySelectorAll('.fan,.cntb').forEach(x => x.classList.add(d > 0 ? 'in' : 'out')); if (d > 0) glints(e, 3);
}
function payTag(p, cls, amt, rt) { // étiquette « paie −240 » ou « reçoit +240 » accrochée au joueur
  const s = seatEl(p); if (!s) return null; const r = s.getBoundingClientRect(), t = document.createElement('div'); s.classList.add(cls === 'neg' ? 'paying' : 'getting');
  t.className = 'ptag ' + cls; t.innerHTML = `<small>${cls === 'neg' ? 'paie' : 'reçoit'}</small><b></b>`; t.style.left = Math.max(52, Math.min(innerWidth - 52, r.left + r.width / 2)) + 'px'; t.style.top = (p === ME() ? r.top - 14 : r.bottom - (G && G.vente ? 42 : 16)) + 'px';
  document.body.appendChild(t); if (p === ME() && rt && rt.lane) t.style.left = rt.lane + 'px'; if (p === ME() && rt) t.style.top = r.top - 28 + 'px'; const b = t.lastChild, set = n => { b.textContent = (cls === 'neg' ? '−' : '+') + fmt(n); }; set(amt);
  return { set, end: () => { t.classList.add('bye'); setTimeout(() => t.remove(), 300); s.classList.remove('paying', 'getting'); } };
}
// chemin de l'argent : jamais sur la carte ni sur les pseudos. Entre adversaires, d'avatar à avatar ; avec moi, le long du bord
function route(a, b) {
  const me = ME(), R = p => { const s = seatEl(p), v = s && (p === me ? s : s.querySelector('.av')); return v && v.getBoundingClientRect(); }, ra = R(a), rb = R(b); if (!ra || !rb) return null;
  const mid = r => [r.left + r.width / 2, r.top + r.height / 2], P = []; let lane = null;
  if (a !== me && b !== me) {
    const [ax, ay] = mid(ra), [bx, by] = mid(rb), d = Math.sign(bx - ax), h = ra.width / 2, near = Math.abs(G.players.indexOf(a) - G.players.indexOf(b)) === 1;
    const vt = G.vente, s = vt ? [ax + d * 40, ra.bottom - 30] : [ax + d * h * .55, ay - h - 3], e = vt ? [bx - d * 40, rb.bottom - 30] : [bx - d * h * .55, by - h - 3], c = [(s[0] + e[0]) / 2, s[1] - (vt ? 34 : near ? 44 : 40)];
    for (let i = 0; i <= 30; i++) { const t = i / 30, u = 1 - t; P.push([u * u * s[0] + 2 * u * t * c[0] + t * t * e[0], u * u * s[1] + 2 * u * t * c[1] + t * t * e[1]]); }
  } else {
    const o = a === me ? b : a, so = seatEl(o).getBoundingClientRect(), sm = seatEl(me).getBoundingClientRect(), i = G.players.indexOf(o), x = so.left + so.width / 2, y = so.bottom, end = sm.top - 40;
    if (i === 2) { // place du milieu : on sort par le côté puis on descend
      lane = mid(seatEl(G.players[3]).getBoundingClientRect())[0]; const x1 = x + 54, r = Math.min(30, lane - x1 - 4), yy = y - 2;
      P.push([x1, yy], [lane - r, yy]); for (let k = 1; k <= 8; k++) { const t = k / 8 * Math.PI / 2; P.push([lane - r + r * Math.sin(t), yy + r - r * Math.cos(t)]); } P.push([lane, end]);
    } else { lane = x; P.push([x, y + 17], [x, end]); }
    if (a === me) { P.reverse(); P[0][1] = end + 2; if (i !== 2) P[P.length - 1][1] = y + 19; }
  }
  return { P, lane, z: lane === null ? .62 : .85 };
}
function along(P) { // point à une fraction du chemin, à vitesse régulière
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const T = L[L.length - 1];
  return { T, at: d => { d = Math.max(0, Math.min(T, d)); let i = 1; while (i < L.length - 1 && L[i] < d) i++; const u = (d - L[i - 1]) / (L[i] - L[i - 1] || 1); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * u, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * u]; } };
}
function wire(r) { // une seule flèche, d'un trait, qui se dessine du payeur vers le receveur
  if (!r) return () => {};
  const { T, at } = along(r.P), H = Math.min(24, T * .42), k = H / 24, n = 36, pts = Array.from({ length: n + 1 }, (_, i) => at((T - H * .8) * i / n)), [ex, ey] = at(T), [bx, by] = at(T - H), g = Math.atan2(ey - by, ex - bx) * 57.3;
  const d = 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L'), hd = `transform="translate(${ex.toFixed(1)} ${ey.toFixed(1)}) rotate(${g.toFixed(1)}) scale(${k.toFixed(2)})" d="M0 0L-24 -18L-24 18Z"`, s = document.createElement('div');
  s.className = 'wire'; s.innerHTML = `<svg width="100%" height="100%"><path class="w0 dr" pathLength="1" d="${d}"/><path class="h0" ${hd}/><path class="w1 dr" pathLength="1" d="${d}"/><path class="h1" ${hd}/><path class="w2" d="${d}"/></svg>`; document.body.appendChild(s);
  return () => { s.classList.add('bye'); setTimeout(() => s.remove(), 300); };
}
function ride(html, r, dur) { // un billet suit exactement la flèche
  dur *= HURRY;
  return new Promise(res => {
    if (!r || REDUCE()) return res(); const { T, at } = along(r.P), el = document.createElement('div'); el.className = 'flyer rider'; el.innerHTML = html; document.body.appendChild(el); const w = el.offsetWidth / 2, h = el.offsetHeight / 2;
    const K = Array.from({ length: 17 }, (_, i) => { const u = i / 16, [x, y] = at(T * u), e = Math.min(1, u / .1, (1 - u) / .08); return { transform: `translate(${(x - w).toFixed(1)}px,${(y - h).toFixed(1)}px) scale(${(r.z * (.55 + .45 * e)).toFixed(2)})`, opacity: e }; });
    let f = false; const done = () => { if (f) return; f = true; el.remove(); res(); }; el.animate(K, { duration: dur / SPD, easing: 'cubic-bezier(.4,.1,.5,.95)', fill: 'both' }).onfinish = done; setTimeout(done, dur / SPD + 400);
  });
}
function liveMoney(arr, sign) {
  const me = ME(), m = $('#money-me'); G.live = G.live || [...me.bills]; for (const v of arr) { if (sign > 0) G.live.push(v); else G.live = spend(G.live, v); }
  if (m) { m.textContent = fmt(sum(G.live)); m.classList.remove('tick', 'up2', 'dn2', 'up', 'dn'); void m.offsetWidth; m.classList.add('tick', sign > 0 ? 'up2' : 'dn2'); }
  const w = document.querySelector('#seat-me .wallet'); if (w) { w.innerHTML = groupHTML(G.live); if (sign > 0) for (const v of arr) { const e = w.querySelector(`.wg[data-d="${v}"]`); e && e.classList.add('in'); } }
}
async function flowBills(payer, payee, bills, price) {
  if (!bills.length) return;
  const mine = payer === ME() || payee === ME(), tot = sum(bills), N = Math.min(5, bills.length), r = route(payer, payee), pn = $('#panel'); pn && pn.classList.add('paying2');
  const out = payTag(payer, 'neg', tot, r), inn = payTag(payee, 'pos', tot, r), cut = wire(r); let i0 = 0;
  play('bills'); await sleep(mine ? 480 : 520);
  await Promise.all(bills.slice(0, N).map(async (v, i) => {
    const pack = i === N - 1 ? bills.slice(i) : [v]; await sleep(i * 230); if (!G) return;
    setPurse(payer, -pack.length); if (payer === ME()) liveMoney(pack, -1);
    await ride(bill(v), r, 1080); if (!G) return;
    setPurse(payee, pack.length); if (payee === ME()) liveMoney(pack, 1); play('bid2', .35, .9 + i0++ * .06, { gap: 30 }); if (payee === ME()) glints($('#money-me') || purse(payee), 4);
  }));
  await sleep(mine ? 700 : 850); cut(); out && out.end(); inn && inn.end(); pn && pn.classList.remove('paying2');
}
// qui paie qui, en une ligne
const xfer = (a, b, n) => { const w = p => `<span class="xp1">${av(p.av, 40)}<em>${p === ME() ? 'Toi' : p.name}</em></span>`; return `<div class="xfer" role="img" aria-label="${nm(a)} paie ${fmt(n)} à ${nm(b)}">${w(a)}<div class="xar"><b>${fmt(n)}</b><i></i></div>${w(b)}</div>`; };
async function flowCard(k, from, to, n = 1) {
  const mes = $('#seat-me'), sl = slotOf(k); if (mes && sl) { if (to === mes) to = sl; if (from === mes) from = sl; }
  play('card'); play('card', .8, .85, { delay: .55, gap: 0 });
  await Promise.all(Array.from({ length: n }, (_, i) => flyEl(hsCard(k, 70), from, to, { delay: i * 120, dur: 700, end: .5 })));
}
async function tide() {
  G.tide = 1; G.players.forEach(p => { p.harp = Math.max(p.harp, Math.min(4, p.harp + 1)); });
  play('rev4', .8); vib([30, 30, 60]);
  if (!ls('lc_tip3_maree')) return tip('maree', 'Marée finale\u00a0!', 'Dernières caisses. <b>Un harpon de plus pour tous.</b>');
  await say(`<div class="tidebig">Marée finale\u00a0!</div>${center(`<b>${G.deck.length} caisses</b> à toute vitesse\u00a0!`)}`, 1700);
}
// ---------- duels de fin : toutes les familles doivent être réunies, le gagnant prend toutes les cartes de l'autre
// ---------- famille réunie : les trois cartes se rejoignent, claquent et n'en font plus qu'une
function famFx(k) {
  document.getElementById('famx')?.remove(); const f = F[k], g = G, D = 2500 / SPD; let rel; const p = new Promise(r => { rel = r; }); if (!g.hold) g.hold = p;
  const d = document.createElement('div'); d.id = 'famx'; d.style.setProperty('--d', D + 'ms');
  d.innerHTML = `<div class="fr"></div><h1>Famille réunie\u00a0!</h1><div class="fc3">${[0, 1, 2].map(i => `<span class="f${i}">${hsCard(k, 150)}</span>`).join('')}<i class="fl1"></i></div><b class="fpts">+${fmt(f.v)}${sets(ME()).length > 1 ? `<em>${sets(ME()).length} familles\u00a0: points ×${sets(ME()).length}\u00a0!</em>` : ''}</b>`;
  document.body.appendChild(d); play('card', .8); setTimeout(() => play('card', .8, 1.15, { gap: 0 }), 170 / SPD); setTimeout(() => play('card', .8, 1.3, { gap: 0 }), 340 / SPD);
  setTimeout(() => { if (!d.isConnected) return; play('rev' + Math.max(4, f.r), .9); play('got', .7, 1, { gap: 0 }); vib([40, 30, 90]); const q = d.querySelector('.fc3').getBoundingClientRect(); burst(q.left + q.width / 2, q.top + q.height / 2, 46, 1.6); shakeAll(6); }, D * .42);
  const end = () => { if (!d.isConnected) return; d.classList.add('bye'); setTimeout(() => d.remove(), 260 / SPD); if (g.hold === p) g.hold = null; rel(); };
  setTimeout(end, D); setTimeout(() => d.addEventListener('pointerdown', end), D * .5); return p;
}
// ---------- la table se remplit
async function lobby(seats, token, kept) {
  const me = { av: LOOK(), name: NAME(), lv: PORT() }, row = (p, i) => p ? `<div class="ls in ${i ? '' : 'me'} ${p.boss ? 'boss' : ''}">${av(p.av, 54)}<span><b>${p.name}</b><small>${p.boss ? (/Rosa|Luna/.test(p.name) ? 'Patronne' : 'Patron') + ' · niveau ' + (PORT() + 1) : ''}</small></span><em>Prêt</em></div>` : `<div class="ls"><span class="lq"><i></i><i></i><i></i></span><span><b>Place libre</b></span></div>`;
  const got = [0, 1, 2].map(i => i < kept ? seats[i] : null), a = PORT(); seats.forEach(s => { s.port = Math.max(0, Math.min(PORTS.length - 1, a + Math.floor(Math.random() * 3) - 1)); });
  $('#app').innerHTML = `<div class="lob"><h1 id="lbt">La table se remplit…</h1><div class="lbl">${row(me, 0)}${got.map((p, i) => `<div id="ls${i}">${row(p, i + 1)}</div>`).join('')}</div><div class="lbn"><b id="lbn">${1 + kept}</b>/4 à table</div></div>`;
  for (let i = kept; i < 3; i++) { await sleep(420 + Math.random() * 900); if (token !== MM) return false; got[i] = seats[i]; const e = $('#ls' + i); if (!e) return false; e.innerHTML = row(seats[i], i + 1); $('#lbn').textContent = 2 + i; play('bid2', .7, .9 + i * .12); vib(12); }
  $('#lbt').textContent = 'Table complète\u00a0!'; $('.lob').classList.add('ok'); play('ready', .8); vib([20, 40, 20]); await sleep(1000); return token === MM;
}
// ---------- le coup de marteau : un seul coup, puis il s'efface
function gavel() {
  document.getElementById('gvl')?.remove(); if (REDUCE()) return;
  const w1 = document.querySelector('.wait1') || $('#panel'); if (!w1) return;
  const r = w1.getBoundingClientRect(), W = Math.min(innerWidth, 560), S = Math.min(W * .38, 165), bw = S * .74, bh = bw * 280 / 520;
  const cx = (innerWidth - W) / 2 + W * .42, by = Math.max(r.bottom, r.top + 60) + 6 - bh, px = cx + S * .704, py = by + bh * .36 - S * .2, D = 1040 / SPD;
  const d = document.createElement('div'); d.id = 'gvl'; d.innerHTML = `<i class="gs" style="left:${cx - bw / 2}px;top:${by}px;width:${bw}px;height:${bh}px"></i><i class="gh" style="left:${px - S * .825}px;top:${py - S * .903}px;width:${S}px;height:${S}px"></i>`; document.body.appendChild(d);
  d.animate([{ opacity: 0 }, { opacity: 1, offset: .14 }, { opacity: 1, offset: .82 }, { opacity: 0 }], { duration: D, fill: 'both' });
  d.querySelector('.gh').animate([{ transform: 'rotate(2deg)' }, { transform: 'rotate(2deg)', offset: .3, easing: 'cubic-bezier(.6,0,1,.8)' }, { transform: 'rotate(-54.5deg)', offset: .5 }, { transform: 'rotate(-54.5deg)' }], { duration: D, fill: 'both' });
  setTimeout(() => d.remove(), D);
}
// ---------- duels de fin : la 3e fois qu'on se dispute une famille, le gagnant prend tout
const duelN = k => { G.dn = G.dn || {}; return (G.dn[k] = (G.dn[k] || 0) + 1) > 2; };
const tapis = (p, b) => G.duel && sum(b) > 0 && sum(b) === total(p);
const openFam = () => FISH.filter(f => !complete(f.k) && G.players.some(p => cnt(p, f.k)));
const settle = (p, q, k) => { const a = botOffer(p, k, 1, true), d = botOffer(q, k, 1, false), sa = sum(a), sd = sum(d), w = sa === sd ? (Math.random() < .5 ? p : q) : sa > sd ? p : q, l = w === p ? q : p; { const n = duelN(k) ? cnt(l, k) : 1; take(l, k, n); give(w, k, n); } moveBills(w, l, w === p ? a : d); return [w, l]; };
async function duels() {
  const g = G, me = ME(); if (!openFam().length) return; g.duel = 1; HURRY = .85; play('horn', .8, 1.1); vib([50, 40, 90]);
  await tip('duel', 'Duels de fin\u00a0!', 'Plus de caisses. <b>La plus grosse mise</b> prend la carte de l’autre.'); if (G !== g) return;
  await say(`<div class="tidebig">Duels de fin\u00a0!</div>${center(`<b>1 carte contre 1.</b> Le gagnant donne sa mise au perdant.`)}<div class="billrow">${openFam().map(f => `<span class="duf">${hsCard(f.k, 58)}</span>`).join('')}</div>`, 3000); if (G !== g) return;
  const oth = openFam().filter(f => !cnt(me, f.k)), done = [];
  for (const f of oth) for (let s = 0; s < 60; s++) { const h = shuffle(g.players.filter(q => cnt(q, f.k))); if (h.length < 2) { done.push([f, h[0]]); break; } settle(h[0], h[1], f.k); }
  if (done.length) { draw(`<h2 style="text-align:center">Entre adversaires</h2><div class="setl">${done.map(([f, p], i) => `<div style="animation-delay:${i * .25}s">${fishArt(f.k, true)}<i class="arr1">➜</i>${av(p.av, 38)}<span>${p.name}</span></div>`).join('')}</div>`); done.forEach((_, i) => setTimeout(() => play('gavel', .6, 1 + i * .08, { gap: 0 }), i * 250 / SPD)); await sleep(1300 + 550 * done.length); if (G !== g) return; }
  for (let s = 0; s < 240 && G === g && openFam().length; s++) {
    const p = g.players[g.active]; g.active = (g.active + 1) % g.players.length; if (p.bot && total(p) < 10 && g.players.some(q => q !== p && total(q) >= 10 && openFam().some(f => cnt(q, f.k)))) continue; // sans argent, il n'attaque pas
    const op = openFam().filter(f => cnt(p, f.k)).flatMap(f => g.players.filter(q => q !== p && cnt(q, f.k)).map(q => ({ k: f.k, to: q }))); if (!op.length) continue;
    let t = op[0];
    if (p.bot) { const w = x => F[x.k].v * (1 + cnt(p, x.k)) * (.6 + Math.random() * .8); t = op.map(x => [w(x), x]).sort((a, b) => b[0] - a[0])[0][1]; }
    else if (op.length > 1) { draw(`${whoHTML(p, 'À toi : quel duel\u00a0?')}<div class="list" style="max-height:44vh;overflow-y:auto">${op.map((x, i) => `<button class="opt" data-k="t${i}"><span class="f">${fishArt(x.k, true)}</span><span>${F[x.k].n} contre ${x.to.name}<em>${fmt(F[x.k].v)} points</em></span></button>`).join('')}</div>`, 'nohand'); let d; do { d = await ask(); if (G !== g) return; } while (!/^t\d+$/.test(d)); t = op[+d.slice(1)]; }
    if (p.bot && t.to.bot) { const [w, l] = settle(p, t.to, t.k); draw(whoHTML(w, `${w.name} bat ${l.name}`) + cardHTML(t.k, true)); play('gavel', .6); await sleep(1000); if (G !== g) return; }
    else { await trade(p, t.to, t.k, 1); if (G !== g) return; }
    if (complete(t.k)) { const o = g.players.find(q => cnt(q, t.k) === SET); await say(`<span class="stamp good">Famille réunie\u00a0!</span>${cardHTML(t.k, true).replace(`i-${t.k}"`, `i-${t.k} mo1"`)}${center(`${o === me ? 'Tu gagnes la carte\u00a0!' : o.name + ' a les 3.'}`)}`, 1400); if (G !== g) return; }
  }
}
async function loop() {
  const g = G; if (g.players.some(p => p.boss)) { await sayBoss(); if (G !== g) return; } if (g.deb === 2) await sayAtt(); await sayNeuf(); if (G !== g) return; while (g.roue !== null && g.roue !== undefined) { await tourne(); if (G !== g) return; await sayRule(); if (G !== g) return; }
  if (g.sk === 'flair') { await voirCaisses(g.skl, skIco('flair').replace('class="skg"', 'class="skg" style="width:92px;height:92px"')); if (G !== g) return; } else if (g.sk && !g.dites) { g.dites = 1; toast(`Skill\u00a0: ${SKI[g.sk].n}`, 'gold'); }
  while (G === g) {
    if (!G.deck.length) { await duels(); if (G !== g) return; return wipe(end); }
    if (!G.tide && nv() > 3 && G.deck.length && G.deck.length <= (N0() > 9 ? 4 : 3)) { await tide(); if (G !== g) return; }
    if (g.gd < 3) { await guide(); if (G !== g) return; } g.tn++;
    const p = G.players[G.active]; HURRY = p.bot ? (G.deb ? .78 : calme() ? 1.05 : .62) : .85;
    if (p.bot) { if (G.gulls.length && G.deck.length <= G.gulls[0] && G.deck.length) { G.gulls.shift(); G.lock = 1; draw(whoHTML(p, `${p.name} envoie sa mouette\u00a0!`) + '<i class="im i-gull pji" style="margin:0 auto"></i>'); await gullGame(p); if (G !== g) return; G.lock = 0; } await botTurn(p); } else await myTurn();
    if (G !== g) return;
    G.active = (G.active + 1) % G.players.length;
  }
}

// 1re et 2e parties (3) : ventes et attaques, sans mise. Dès la 3e (4) : perles, marchandage, coupes. 1 : le tutoriel. Qui jouait déjà a tout.
const NIV = () => ls('lc_niv') === '4' || games() > 1 ? 4 : 3, nv = () => G && G.niv || 4;
// l'écran qui lance la 2e partie : les attaques en vedette
async function sayAtt() {
  const g = G; draw(''); play('horn', .7, 1.15); vib([40, 40, 90]);
  $('#fx').innerHTML = `<div class="fx gfx mdx nvat"><span class="mdk">Nouveau\u00a0!</span><h1>2 attaques</h1><div class="nva"><div><i class="im i-gull"></i><b>Mouette</b><small>Elle vole 50</small></div><div><i class="im i-poulpe"></i><b>Poulpe</b><small>Il aveugle un rival</small></div></div><p class="mdt">Attention\u00a0: <b>eux aussi</b> attaquent.</p><button class="b bo" data-k="mok" style="width:min(80vw,320px)">À l’attaque\u00a0!</button></div>`;
  let c; do { c = await ask(); if (G !== g) return; } while (c !== 'mok'); $('#fx').innerHTML = '';
}
const NEUF = {
  4: ['Tout le jeu', 'tout le jeu', () => '<i class="im i-perle" style="width:88px;height:88px"></i>' + aIco('crab'), 'Chacun mise des <b>perles</b>. Le 1er prend le plus gros du pot.', 'Tu emportes 2\u00a0attaques, 3\u00a0fois chacune au plus.'] };
async function sayNeuf() { // une nouveauté, un écran, une phrase
  const g = G, x = NEUF[g.niv]; if (!x || ls('lc_niv') === '4' || +ls('lc_nivu') >= g.niv) return; ls('lc_nivu', g.niv); draw(''); play('rev4', .8); vib([30, 30, 60]);
  $('#fx').innerHTML = `<div class="fx gfx mdx"><span class="mdk">Débloqué\u00a0!</span><h1>${x[0]}</h1><div class="nvi">${x[2]()}</div><p class="mdt">${x[3]}</p><p class="tuy">${x[4]}</p><button class="b bo" data-k="mok" style="width:min(80vw,320px)">C’est parti\u00a0!</button></div>`;
  let c; do { c = await ask(); if (G !== g) return; } while (c !== 'mok'); $('#fx').innerHTML = '';
}
// points du moment : seulement les familles réunies
const ptsOf = p => { const l = sets(p); return sum(l.map(f => f.v)) * l.length; }, rgs = () => G.players.map(p => [p, ptsOf(p)]).sort((a, b) => b[1] - a[1]);
const ptsBtn = () => { const l = rgs(), m = ptsOf(ME()), r = l.filter(x => x[1] > m).length; return `<button class="info pts" id="pts" data-k="pts" aria-label="Tes points, voir qui gagne"><span><b>${fmt(m)}</b> <small>pts</small></span>${l[0][1] ? `<u>${r ? r + 1 + 'e' : '1er'}</u>` : ''}</button>`; };
const ptsSheet = () => { if (!G || G.first) return; modal(`<h2>Qui gagne\u00a0?</h2><div class="clt">${rgs().map(([p, v], i) => `<div class="${p === ME() ? 'moi' : ''}"><span>${i + 1}</span>${av(p.av, 38)}<span>${nm(p)}</span><b>${fmt(v)}</b></div>`).join('')}</div><p><b>2 familles</b> : ×2<br><b>3 familles</b> : ×3</p><button class="b bi" data-k="close">Fermer</button>`); };
// la première vraie partie : une attaque nouvelle par tour, on la voit arriver et on l'essaie pour de vrai
async function guide() {
  const g = G, me = ME(), out = () => G !== g || g.gd > 8, un = g.deb === 1, B = document.body.classList, libre = () => !g.hold && !$('#fx').firstChild && !$('#famx') && !$('#modal').firstChild && !coaching(), N = () => sum(FISH.map(f => cnt(me, f.k)));
  const fini = () => { g.gd = 9; g.guid = 0; me.harp = Math.max(me.harp, un ? 3 : 2); if (!un) me.gull = me.ink = 1; lecOff(); ls('lc_tip3_attaques', '1'); ls('lc_tip3_mouette', '1'); freshSteal(); }, O = { quit: fini }, tap = { tap: 1, quit: fini };
  const essai = async (k, title, text, sub) => { // on revient au bouton tant que l'attaque n'est pas partie
    for (let i = 0; me[k] && i < 4; i++) {
      freshSteal(); if (!$('.pickj .prs button')) { await until(() => $('.pickj .prs button') || libre()); if (out()) return; if (!me[k]) return; if (!$('.pickj .prs button')) await spot(`[data-k="att-${k}"]`, title, text, tap); } if (out()) return; await until(() => $('.pickj .prs button') || libre()); if (out()) return; if (!$('.pickj .prs button')) continue;
      await spot('.pickj .prs', 'À qui\u00a0?', sub, tap); if (out()) return; await until(libre); if (out()) return;
    } };
  if (g.gd === 0) { // le harpon, dès qu'un adversaire a une carte
    const t = targets(me)[0]; if (!t) return; g.guid = 1; HURRY = 1; g.active; draw(whoHTML(t.to, `${t.to.name} a une carte`) + cardHTML(t.k, true)); await sleep(500); if (out()) return;
    await spot(`#seat-${t.to.id}`, 'Regarde', `<b>${t.to.name}</b> a ${F[t.k].n.replace(/^Le /, 'un\u00a0').replace(/^La /, 'une\u00a0').replace(/^L’/, 'l’')}. Et si on lui prenait\u00a0?`, { btn: 'Oh oui\u00a0!', quit: fini }); if (out()) return;
    await pop('vol'); if (out()) return; const n0 = N(); let vise = 0;
    for (let i = 0; i < 4 && N() === n0; i++) {
      me.harp = 2; freshSteal(); if (!$('.pickh .prs button')) await spot('#hnow', i ? 'Encore\u00a0!' : 'Vole-le\u00a0!', i ? 'Raté. <b>Réessaie.</b>' : 'Prends ton <b>harpon</b>.', tap); if (out()) return;
      await until(() => $('.pickh .prs button') || libre()); if (out()) return; if (!$('.pickh .prs button')) continue;
      await spot('.pickh .prs', 'Quelle carte\u00a0?', '<b>Touche-la.</b>', tap); if (out()) return;
      await until(() => { const e = $('#sea'), q = e && e._o && e._o(); return libre() || (q && (vise || q.st !== 'vise' || (q.wait <= 0 && Math.abs(q.x - q.X0) < q.cw * 1.7))); }); if (out()) return;
      { const e = $('#sea'), q = e && e._o && e._o(); if (q && !vise && q.st === 'vise') await spot(null, 'Vise la cible', 'Touche l’écran <b>juste avant</b> que la carte arrive.', { rect: () => { const h = q.cw * 1.1; return { left: q.X0 - q.cw * 1.9, right: q.X0 + q.cw * 1.9, top: q.YC - h, bottom: q.YC + h }; }, btn: 'Prêt\u00a0!', quit: fini }); vise = 1; } if (out()) return;
      await until(libre); if (out()) return;
    }
    me.harp = 3; freshSteal(); await spot('#hnow', '3 harpons\u00a0!', 'Vole <b>quand tu veux</b>, même pendant une vente.', { btn: 'À l’attaque\u00a0!', quit: fini }); if (out()) return; g.guid = 0; return fini();
  }
  if (g.gd === 1) { // la mouette : on la subit, puis on se venge
    const p = g.players[g.active]; if (!p.bot || total(me) < 10) return; g.guid = 1; g.lock = 1; HURRY = 1; draw(whoHTML(p, `${p.name} envoie sa mouette\u00a0!`) + '<i class="im i-gull pji" style="margin:0 auto"></i>'); await gullGame(p); if (G !== g) return; g.lock = 0; await until(libre); if (out()) return; await sleep(400); if (out()) return;
    await pop('gull'); if (out()) return; await essai('gull', 'Toi aussi\u00a0!', 'Envoie <b>ta mouette</b>. Elle vole 50, mais il peut la chasser.', '<b>Venge-toi.</b>'); if (out()) return;
    me.gull = 0; freshSteal(); g.guid = 0; g.gd = 2; return;
  }
  { const p = g.players[g.active]; if (!p.bot || g.tn < 4) return; g.guid = 1; HURRY = 1; draw(whoHTML(p, `Au tour de ${p.name}`)); await sleep(300); if (out()) return; // le poulpe
    await pop('ink'); if (out()) return; await essai('ink', 'Ton poulpe', 'Son encre fait <b>rater une vente</b> à un adversaire.', '<b>Choisis ta victime.</b>'); if (out()) return;
    await spot('#hnow, #atks', 'Tu as tout\u00a0!', 'Utilise-les <b>quand tu veux</b>, même pendant une vente.', { btn: 'À l’attaque\u00a0!', quit: fini }); if (out()) return; fini();
  }
}
const calme = () => !!G && !G.train && games() < 3; // les trois premières parties laissent le temps de lire
// ---------- une règle spéciale par partie, tirée au sort, annoncée en une phrase
const RULES = {
  brume: { n: 'Brouillard', t: 'Seul le vendeur voit la carte.' },
  lots: { n: 'Gros arrivage', t: 'Certaines cartes se vendent par\u00a0deux.' },
  mer: { n: 'Mer agitée', t: 'Un harpon de plus pour tous.' },
  fete: { n: 'Jour de fête', t: '' },
  pot: { n: 'Pot doublé', t: 'Deux fois plus de perles à gagner.' },
};
const unfete = () => ALL.forEach(f => { if (f.v0) { f.v = f.v0; delete f.v0; } }); // la famille en fête reprend sa valeur
// la barre du bateau : 10 parts égales, tirage au hasard. Pot doublé 1, brouillard 1, les autres 2 chacun.
const ROUE = ['pot', 'lots', 'mer', 'norm', 'fete', 'brume', 'lots', 'mer', 'norm', 'fete'], RCOL = { pot: '#FFC928', lots: '#46C96B', mer: '#2E8BF0', brume: '#8FA6C9', fete: '#F0508A', norm: '#FFF3DC' };
function setRule(g) { const f = new URLSearchParams(location.search).get('regle'), l = ROUE.map((k, i) => i).filter(i => ROUE[i] === f); g.rule = null; g.roue = l.length ? rnd(l) : null; }
function putRule(g, k) {
  g.rule = k === 'norm' ? null : k; if (g.rule === 'mer') g.players.forEach(p => { p.harp++; });
  if (g.rule === 'fete') { const f = rnd(FISH.filter(f => f.r > 1 && f.r < 5)); g.fete = f.k; f.v0 = f.v; f.v *= 2; }
}
const roueSVG = () => { const n = ROUE.length, A = 360 / n, P = (r, d) => `${(200 + r * Math.sin(d * Math.PI / 180)).toFixed(1)} ${(200 - r * Math.cos(d * Math.PI / 180)).toFixed(1)}`; return `<svg viewBox="0 0 400 400"><g class="tr" id="rtr">${Array.from({ length: n }, (_, i) => `<g transform="rotate(${i * A + A / 2} 200 200)"><path d="M200 44V22" stroke="${ZO}" stroke-width="34" stroke-linecap="round"/><path d="M200 44V22" stroke="#C98243" stroke-width="20" stroke-linecap="round"/><path d="M196 40V22" stroke="#EBB26E" stroke-width="5" stroke-linecap="round"/></g>`).join('')}<circle cx="200" cy="200" r="164" fill="${ZO}"/><circle cx="200" cy="200" r="157" fill="#B8733A"/><circle cx="200" cy="200" r="150" fill="none" stroke="#E5A860" stroke-width="5"/>${ROUE.map((k, i) => `<path d="M200 200L${P(140, i * A - A / 2)}A140 140 0 0 1 ${P(140, i * A + A / 2)}Z" fill="${RCOL[k]}" stroke="${ZO}" stroke-width="5" stroke-linejoin="round"/><g transform="rotate(${i * A} 200 200) translate(171 68) scale(.58)">${MSV[k].replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`).join('')}<circle cx="200" cy="200" r="30" fill="#FFC928" stroke="${ZO}" stroke-width="7"/><circle cx="200" cy="200" r="11" fill="#B8733A" stroke="${ZO}" stroke-width="5"/></g></svg><svg class="rouf" viewBox="0 0 60 70"><path d="M30 66L6 14Q30 -4 54 14Z" fill="#F2453C" stroke="${ZO}" stroke-width="7" stroke-linejoin="round"/></svg>`; };
async function tourne() {
  const g = G, i = g.roue, A = 360 / ROUE.length, neuf = !ls('lc_roue'); g.roue = null; ls('lc_roue', '1'); draw('');
  $('#fx').innerHTML = `<div class="fx gfx rou" data-k="tour">${neuf ? '<span class="mdk">Débloqué\u00a0!</span>' : ''}<h1 id="rouh">Quel mode\u00a0?</h1><div class="rouw" id="rouw">${roueSVG()}</div><button class="b bo" data-k="tour" id="roub" style="width:min(80vw,320px)">Tourner</button></div>`;
  play('rev3', .5); let c; do { c = await ask(); if (G !== g) return; } while (c !== 'tour');
  const b = $('#roub'), t = $('#rtr'), w = document.querySelector('.rouf'), end = 360 * 5 - i * A + (Math.random() - .5) * A * .7, D = REDUCE() ? 300 : 2900 / SPD; b.style.visibility = 'hidden'; play('horn', .5, 1.3); vib(30);
  let stop = false; const skip = ask().then(() => { stop = true; }), t0 = performance.now(); let der = 0;
  await new Promise(res => { const f = n => { if (G !== g || !t.isConnected) return res(); const u = stop ? 1 : Math.min(1, (n - t0) / D), a = end * (1 - (1 - u) ** 3.4); t.style.transform = `rotate(${a}deg)`; const q = Math.floor((a + A / 2) / A); if (q !== der) { der = q; play('card', .55, 1.1 + u * .5, { gap: 30 }); vib(8); if (!REDUCE()) w.animate([{ transform: 'rotate(-22deg)' }, { transform: 'none' }], { duration: 120 }); } if (u < 1) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); }); // le hasard est tiré avant ; la barre s'arrête dessus, sans mise en scène de « presque »
  if (G !== g) return; PICK = null; const k = ROUE[i]; putRule(g, k); play(k === 'pot' ? 'rev5' : 'rev4', .8); vib(k === 'pot' ? [40, 40, 120] : [30, 30, 60]); burst(innerWidth / 2, innerHeight * .4, k === 'pot' ? 40 : 18, 1.2);
  const h = $('#rouh'); h.textContent = k === 'norm' ? 'Partie normale' : RULES[k].n + '\u00a0!'; h.classList.add('gros'); await sleep(900); if (G !== g) return; $('#fx').innerHTML = ''; draw('');
}
const ruleTxt = () => G.rule === 'fete' ? `${F[G.fete].n} vaut double.` : RULES[G.rule].t;
// dessins et textes des modes : ce qui change, puis un conseil
const MSV = {
  pot: `<svg viewBox="0 0 100 100"><circle cx="50" cy="44" r="34" fill="#EFE6FF" stroke="${ZO}" stroke-width="6"/><path d="M50 14Q78 20 78 46Q74 70 50 72Q36 72 28 62Q56 66 64 46Q68 28 50 14Z" fill="#C9B4F2"/><text x="52" y="94" text-anchor="middle" font-family="Titan One" font-size="42" fill="#fff" stroke="${ZO}" stroke-width="9" paint-order="stroke">×2</text></svg>`,
  norm: `<svg viewBox="0 0 100 100"><path d="M8 50Q34 16 66 44L90 22V78L66 56Q34 84 8 50Z" fill="#3F8FE8" stroke="${ZO}" stroke-width="7" stroke-linejoin="round"/><circle cx="30" cy="46" r="7" fill="#fff" stroke="${ZO}" stroke-width="3"/><circle cx="29" cy="46" r="3" fill="${ZO}"/></svg>`,
  brume: `<svg viewBox="0 0 100 100"><path d="M20 62Q4 60 8 44Q14 32 28 35Q34 12 58 14Q78 18 78 38Q96 38 94 54Q92 64 80 64Z" fill="#fff" stroke="${ZO}" stroke-width="6" stroke-linejoin="round"/><path d="M18 78H66M34 92H84" stroke="${ZO}" stroke-width="14" stroke-linecap="round"/><path d="M18 78H66M34 92H84" stroke="#CFE6FB" stroke-width="6" stroke-linecap="round"/><text x="50" y="56" text-anchor="middle" font-family="Titan One" font-size="36" fill="#1F5FD0">?</text></svg>`,
  lots: `<svg viewBox="0 0 100 100"><rect x="10" y="16" width="44" height="62" rx="8" fill="#9BE08A" stroke="${ZO}" stroke-width="6" transform="rotate(-9 32 47)"/><rect x="44" y="20" width="44" height="62" rx="8" fill="#FFC928" stroke="${ZO}" stroke-width="6" transform="rotate(8 66 51)"/><text x="66" y="66" text-anchor="middle" font-family="Titan One" font-size="30" fill="#fff" stroke="${ZO}" stroke-width="7" paint-order="stroke">×2</text></svg>`,
  mer: `<svg viewBox="0 0 100 100"><path d="M4 88V62Q16 20 48 20Q74 22 74 44Q60 34 52 46Q48 66 68 70Q84 72 96 62V88Z" fill="#5DC1FF" stroke="${ZO}" stroke-width="6" stroke-linejoin="round"/><path d="M16 66Q24 34 48 30" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>`,
  fete: `<svg viewBox="0 0 100 100"><path d="M4 18Q50 46 96 18" fill="none" stroke="${ZO}" stroke-width="6"/><path d="M12 24L34 32L18 50Z" fill="#F0405A" stroke="${ZO}" stroke-width="5" stroke-linejoin="round"/><path d="M40 34L62 34L51 56Z" fill="#FFC928" stroke="${ZO}" stroke-width="5" stroke-linejoin="round"/><path d="M68 32L90 23L84 49Z" fill="#46D97F" stroke="${ZO}" stroke-width="5" stroke-linejoin="round"/><text x="50" y="94" text-anchor="middle" font-family="Titan One" font-size="38" fill="#fff" stroke="${ZO}" stroke-width="8" paint-order="stroke">×2</text></svg>`
};
const MTX = {
  brume: ['Tu mises <b>sans voir la carte</b>. Seul le vendeur la connaît.', 'Ne mise pas trop\u00a0: elle vaut peut-être 50.'],
  lots: ['Certaines caisses cachent <b>2 cartes pareilles</b>. Le gagnant prend les deux.', 'Si tu vois ×2, mise plus haut.'],
  norm: ['Les règles habituelles, <b>sans surprise</b>.', 'Tu connais déjà\u00a0: réunis 3\u00a0pareils.'],
  pot: ['Les gains sont <b>doublés</b> pour les trois premiers.', 'Joue placé\u00a0: même 3e, tu récupères presque ta mise.'],
  mer: ['Tout le monde a <b>1 harpon de plus</b>.', 'Réunis vite 3 cartes pareilles\u00a0: on ne peut plus te les voler.'],
  fete: ['Une famille vaut <b>2 fois plus de points</b>.', 'Vise-la en premier. Avec une 2e\u00a0famille, ton total double encore\u00a0!']
};
const mTxt = k => G && G.rule === k && k === 'fete' ? `<b>${F[G.fete].n}</b> vaut <b>${fmt(F[G.fete].v)}</b> au lieu de ${fmt(F[G.fete].v0 || F[G.fete].v / 2)}.` : MTX[k][0];
const mPic = (k, w = 100) => `<div class="mdv">${k === 'fete' && G && G.fete ? hsCard(G.fete, w + 14) : k === 'brume' ? fogCard(w + 14) : k === 'lots' ? hsCard(FISH[3].k, w) + '<span class="vs">+</span>' + hsCard(FISH[3].k, w) : k === 'norm' ? `<i class="im" style="width:${w}px;height:${w}px;background:none">${MSV.norm}</i>` : k === 'pot' ? `<i class="im i-perle" style="width:${w * .8}px;height:${w * .8}px"></i><span class="vs">×2</span>` : HARP.repeat(G ? Math.min(4, ME().harp) : 3)}</div>`;
const rulePill = () => G.rule ? `<button class="info rl" data-k="rule" aria-label="Règle de la partie : ${RULES[G.rule].n}">${RULES[G.rule].n}</button>` : '';
const ruleSheet = () => { if (G && G.rule) modal(`<h2>${RULES[G.rule].n}</h2>${mPic(G.rule, 92)}<p>${mTxt(G.rule)}</p><p><b>Conseil\u00a0:</b> ${MTX[G.rule][1]}</p><button class="b bi" data-k="close">Compris</button>`); };
const relCout = g => g.mise && !g.rel ? Math.max(10, Math.round(g.mise * .2 / 10) * 10) : 0; // une seule fois par partie, vers un autre mode
function undoRule(g) { if (g.rule === 'mer') g.players.forEach(p => { p.harp--; }); if (g.rule === 'fete') { unfete(); g.fete = null; } const k = g.rule || 'norm'; g.rule = null; g.roue = rnd(ROUE.map((_, i) => i).filter(i => ROUE[i] !== k)); }
async function sayRule() { // reste affiché jusqu'au toucher : on a le temps de lire
  const g = G, k = G.rule || 'norm', rc = relCout(g), peut = rc && PER() >= rc; draw(''); play('horn', .7, 1.1); vib([30, 30, 60]);
  $('#fx').innerHTML = `<div class="fx gfx mdx"><h1>${k === 'norm' ? 'Partie normale' : RULES[k].n}</h1>${mPic(k)}<p class="mdt">${mTxt(k)}</p><button class="b bo" data-k="mok" style="width:min(80vw,320px)">C’est parti\u00a0!</button>${peut ? `<button class="relb" data-k="rel">Un autre mode ${perle(rc)}</button>` : ''}</div>`;
  let c; do { c = await ask(); if (G !== g) return; } while (c !== 'mok' && c !== 'rel'); $('#fx').innerHTML = ''; if (c === 'rel') { g.rel = 1; perAdd(-rc); play('got', .7); undoRule(g); return 'rel'; }
}
const fogCard = (w = 104, id = '') => `<div class="cd r1 fog ${w < 120 ? 'sm2' : ''}" ${id ? `id="${id}"` : ''} style="--w:${w}px"><span class="cbg"><span class="win"></span></span><span class="art fq">?</span><span class="pl"><span class="cname">Mystère</span></span></div>`;
const X2 = '<b class="x2">×2</b>', withX2 = (h, n) => n > 1 ? h.replace(/<\/button>\s*$/, X2 + '</button>') : h;
// ---------- la ruse de chaque poisson quand on le harponne : un mouvement, une phrase
const RUSE = { crevette: ['bond', 'Elle avance par bonds', .5], sardine: ['zig', 'Elle zigzague'], mouton: ['feinte', 'Il fait demi-tour'], huitre: ['bond', 'Elle avance, puis s’arrête', .48], oursin: ['recule', 'Il avance, puis recule'],
  ane: ['zig', 'Elle ondule'], homard: ['cache', 'Il se cache'], fugu: ['gonfle', 'Il gonfle et dégonfle'], cochon: ['feinte', 'Il fait demi-tour'], narval: ['freine', 'Il fonce, puis freine'], cheval: ['freine', 'Il fonce, puis freine'],
  bt0: ['encre', 'Il crache son encre'], bt1: ['zig', 'Elle ondule'], bt2: ['bond', 'Il s’endort, puis repart', .46], bt3: ['cligne', 'Il disparaît'], bt4: ['recule', 'Il avance, puis recule'], bt5: ['cligne', 'Elle s’éteint, puis s’allume'], bt6: ['freine', 'Il fonce, puis freine'], bt7: ['freine', 'Il fonce, puis freine'] };
// ---------- mon tour
// ---------- attaque au harpon : viser n'importe quelle carte adverse (les collections complètes sont à l'abri)
function targets(a) {
  if (!a.harp) return [];
  return G.players.filter(b => b !== a).flatMap(b => FISH.filter(f => cnt(b, f.k) > 0 && cnt(b, f.k) < SET).map(f => ({ to: b, k: f.k })));
}
const bubbles = n => Array.from({ length: n }, (_, i) => { const z = 5 + Math.random() * 13; return `<i class="bub amb" style="left:${Math.random() * 100}%;width:${z}px;height:${z}px;animation-duration:${5 + Math.random() * 6}s;animation-delay:-${Math.random() * 9}s"></i>`; }).join('');
// gerbe de bulles à un endroit de la zone
function plouf(box, x, y, n, d = 90) {
  if (!box || REDUCE()) return;
  for (let i = 0; i < n; i++) { const b = document.createElement('i'), z = 5 + Math.random() * 15, a = Math.random() * 6.283, r = d * (.35 + Math.random() * .75); b.className = 'bub'; b.style.cssText = `width:${z}px;height:${z}px;left:${x - z / 2}px;top:${y - z / 2}px;z-index:4`; box.appendChild(b);
    b.animate([{ transform: 'scale(.3)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) scale(1)`, opacity: 1, offset: .5 }, { transform: `translate(${Math.cos(a) * r * 1.15}px,${Math.sin(a) * r - 130}px) scale(.8)`, opacity: 0 }], { duration: 700 + Math.random() * 700, easing: 'cubic-bezier(.15,.7,.4,1)', fill: 'both' }).onfinish = () => b.remove(); }
}
const eIn = u => u * u;
// difficulté du harpon selon la carte : w = demi-largeur de la carte (px), t = marge d'erreur (ms) avant et après le tir parfait
const AIM = [0, { n: 'Facile', c: '#3FCB6E', w: 48, t: 75, b: .65 }, { n: 'Moyen', c: '#9BCB2E', w: 44, t: 66, b: .55 }, { n: 'Corsé', c: '#FFB215', w: 41, t: 58, b: .45 }, { n: 'Difficile', c: '#FF7A2E', w: 38, t: 50, b: .35 }, { n: 'Légendaire', c: '#F0405A', w: 35, t: 41, b: .25 }];
// ---------- premier essai guidé : tout s'arrête au bon moment et une main montre quoi faire. Ne compte jamais.
const HAND = '<svg class="fgr" viewBox="0 0 64 64" width="74" height="74" aria-hidden="true"><g stroke="#101A33" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"><path fill="#FFD9BD" d="M24 34V12a5 5 0 0 1 10 0v15a4.6 4.6 0 0 1 8.6 1.4 4.4 4.4 0 0 1 7.6 2.6 4 4 0 0 1 6 3.6V44c0 9-6 15-15 15h-4c-6 0-9.600-2.600-12.600-7.400L16 41.500c-1.800-3 .3-5.800 3-5.800 2 0 3.400 1 5 3z"/><path fill="none" d="M34 27v8M42.600 28.500V36M50.200 31v6"/></g></svg>';
const cue = (t, sub = '') => { const s = $('#sbot'); if (s) s.innerHTML = `<div class="cue">${HAND}<b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</div>`; };
const calm = (t, c = '') => { const s = $('#sbot'); if (s) s.innerHTML = `<span class="swipe cq ${c}"><b>${t}</b></span>`; };
const ESSAI = '<span class="essai">Essai · ne compte pas</span>';
async function doThrow(def, k) {
  return throwGame(def, k, !!(G && (G.first || G.guid)));
}
const seaTop = (def, k, t) => `<div class="seat1">${av(def.av, 40)}<b>${t} ${F[k].n}</b></div>`;
// ---------- le harpon : un seul toucher. Le bateau en haut, la carte passe dessous, le harpon met un instant à descendre : il faut tirer un peu avant.
// ms : marge de chaque côté pour un tir parfait ; ob : ce qui traverse la ligne de tir (m méduse, s requin) ; fe : chances de demi-tour pour tromper
const SHOT = [0, { ms: 94, w: 66, ob: 'm', fe: .06 }, { ms: 83, w: 62, ob: 'mm', fe: .14 }, { ms: 73, w: 57, ob: 'sm', fe: .2 }, { ms: 64, w: 53, ob: 'smm', fe: .24 }, { ms: 56, w: 49, ob: 'sms', fe: .28 }];
const SPR = {}, spr = n => SPR[n] || (SPR[n] = new Promise(r => { const e = document.createElement('i'); e.className = 'im i-' + n; e.style.cssText = 'position:absolute;left:-999px'; document.body.appendChild(e); const u = /url\("?(.*?)"?\)/.exec(getComputedStyle(e).backgroundImage); e.remove(); const g = new Image(); g.onload = () => (g.decode ? g.decode() : Promise.resolve()).then(() => r(g), () => r(g)); g.onerror = () => r(null); g.src = u ? u[1] : ''; if (!u) r(null); }));
setTimeout(() => ['ob0', 'ob1', 'ob3', 'bateau', 'harp2'].forEach(spr), 1500);
// la carte est peinte dans le même dessin que le harpon : ils ne peuvent pas se décaler
const CCOL = [0, ['#DCE6F0', '#8FA3B8', '#7E93AE'], ['#7CF0A2', '#23A552', '#2C9A5C'], ['#FFC27A', '#C56A1C', '#C9762E'], ['#D59BFF', '#7B2FD0', '#7A3CC4'], ['#FFE680', '#F09A00', '#F08A12']];
function paintCard(k, im) {
  const f = F[k], [a, b, bg] = CCOL[f.r], W = 260, H = 370, cv = document.createElement('canvas'); cv.width = W; cv.height = H + 40; const c = cv.getContext('2d'), rr = (x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  c.translate(0, 28); c.fillStyle = '#0C1838'; rr(4, 4, W - 8, H - 8, 34); c.fill(); let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; rr(12, 12, W - 24, H - 24, 28); c.fill(); c.fillStyle = '#0C1838'; rr(26, 26, W - 52, H - 52, 18); c.fill();
  c.save(); rr(31, 31, W - 62, H - 62, 14); c.clip(); g = c.createRadialGradient(W / 2, H * .42, 10, W / 2, H * .42, H * .6); g.addColorStop(0, '#fff'); g.addColorStop(.35, a); g.addColorStop(1, bg); c.fillStyle = g; c.fillRect(0, 0, W, H); c.globalAlpha = .28; c.fillStyle = '#fff'; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(W / 2, H * .42); c.arc(W / 2, H * .42, H, i * .5236, i * .5236 + .24); c.fill(); } c.restore();
  if (im) { const q = Math.min(224 / im.width, 236 / im.height); c.drawImage(im, W / 2 - im.width * q / 2, H * .43 - im.height * q / 2, im.width * q, im.height * q); }
  c.fillStyle = '#0C1838'; rr(6, H - 92, W - 12, 66, 14); c.fill(); g = c.createLinearGradient(0, H - 86, 0, H - 32); g.addColorStop(0, f.r === 5 ? '#FF6B78' : a); g.addColorStop(1, f.r === 5 ? '#C81E38' : b); c.fillStyle = g; rr(12, H - 86, W - 24, 54, 10); c.fill();
  const txt = (s, x, y, z) => { c.font = `${z}px 'Titan One', sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = z * .26; c.strokeStyle = '#0C1838'; c.strokeText(s, x, y); c.fillStyle = '#fff'; c.fillText(s, x, y); }; let z = 38; c.font = `${z}px 'Titan One', sans-serif`; z = Math.min(z, z * 212 / c.measureText(f.n).width); txt(f.n, W / 2, H - 58, z);
  c.fillStyle = '#0C1838'; rr(W - 118, -24, 114, 62, 13); c.fill(); c.fillStyle = f.r === 5 ? '#E0283F' : '#2A6BE0'; rr(W - 112, -18, 102, 50, 9); c.fill(); txt(String(f.v), W - 61, 8, 34); return cv;
}
async function throwGame(def, k, coach = false) {
  if (!G) return false;
  setAmb('eau'); const g0 = G, r = F[k].r, n0 = +ls('lc_tirs') || 0, first = coach || n0 < 1, C = coach ? { ms: 230, w: 84, ob: '', fe: 0 } : { ...SHOT[r], ms: SHOT[r].ms * (n0 < 3 ? 1.25 : 1) }, [ru, rt, rp] = (!first && RUSE[k]) || ['']; if (ru) C.fe = ru === 'feinte' ? .45 : 0; if (['cache', 'encre', 'cligne'].includes(ru)) C.ob = C.ob.slice(0, 1); C.ms *= { recule: 1.2, cligne: 1.2, gonfle: 1.15, cache: 1.1, zig: 1.2 }[ru] || 1;
  $('#fx').innerHTML = `<div class="fx sea tir" id="sea"><canvas id="dv"></canvas>${first ? seaTop(def, k, '').replace(/<b>.*<\/b>/, '<b>Touche pour tirer\u00a0!</b>') : seaTop(def, k, '')}</div>`; calmFx();
  const sea = $('#sea'), cv = $('#dv'), [iR, iJ, iS, iB, iH, iF] = await Promise.all(['ob0', 'ob1', 'ob3', 'bateau', 'harp2', k].map(spr)); try { await document.fonts.load("38px 'Titan One'"); } catch (e) {} if (G !== g0 || !sea.isConnected) return false;
  const card = paintCard(k, iF);
  return new Promise(res => {
    const c = cv.getContext('2d'), D = Math.min(2, devicePixelRatio || 1), W = sea.clientWidth, H = sea.clientHeight; cv.width = W * D; cv.height = H * D;
    const rn = (a, b) => a + Math.random() * (b - a), Kx = Math.min(1.3, W / 390), cw = C.w * Kx, ch = cw * 1.42, X0 = W / 2, YW = Math.max(150, H * .235), HL = 96, REST = YW + 74, YC = Math.min(H - 170, YW + (H - YW) * .56), A = W / 2 + cw * .5, FLY = .23; // surface, pointe au repos, ligne de la carte, durée du vol
    const vMax = (cw / 2 + 4) / (C.ms / 1000); // vitesse au milieu : elle fixe la marge
    let t = 0, st = 'vise', st0 = 0, dir = Math.random() < .5 ? 1 : -1, x = X0 - dir * A, y = YC, v = vMax, wait = .5, fe = 0, tip = REST, slow = 1, shake = 0, flash = 0, bob = [], ok = false, bad = null, hx = 0, hy = 0, rot = 0, sc = 1, note = 0, spinH = 0, xh = X0, tries = 0, pass = 0, mark = null, drops = [], y0 = 0, why = '', out = false, ps = 0, nx = 0, off = 0, rk = 0, bd = null;
    const ampl = ru === 'zig' ? 30 : 7, freq = ru === 'zig' ? 5.5 : 3, big1 = T => ru === 'gonfle' ? 1 + .34 * Math.sin(T * 5.2) : 1, seen = T => ru === 'cligne' ? .5 + .5 * Math.tanh(5 * Math.sin(T * 6.6 + .6)) : 1;
    const mul = (X, d1, T) => { const d = (X - X0) * d1; return ru === 'freine' ? (d < -cw * 1.7 || d > cw * .9 ? 1.9 : .7) : ru === 'zig' ? 1 + .4 * Math.sin(T * 5.5) : ru === 'recule' ? (T % .9 < .64 ? 1.25 : -.6) : 1; };
    const LB = () => cw * 1.3;
    const obs = [...C.ob].map((T, i, l) => { const d = Math.random() < .5 ? 1 : -1; return { T, d, y: REST + 36 + (YC - ch / 2 - REST - 72) * (l.length === 1 ? .5 : i / (l.length - 1)), x: rn(-40, W + 40), v: (T === 's' ? rn(105, 150) : rn(38, 70)) * Kx, p: Math.random() * 6 }; });
    const half = o => o.T === 's' ? 56 * Kx : 21 * Kx, hint = m => { const e = sea.querySelector('.seat1 b'); if (e) e.textContent = m; }, say2 = hint;
    const burst = (X, Y, n, p = 120, up = 40) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, q = rn(.3, 1) * p; bob.push({ x: X, y: Y, vx: Math.cos(a) * q, vy: Math.sin(a) * q - up, r: rn(2, 7), t: 0, m: rn(.5, 1.1) }); } }, splash = n => { for (let i = 0; i < n; i++) drops.push({ x: X0 + rn(-34, 34), y: YW, vx: rn(-150, 150), vy: rn(-420, -160), r: rn(3, 8) }); };
    const img = (g, X, Y, w, h, a = 0, fx = 1) => { if (!g) return; c.save(); c.translate(X, Y); if (a) c.rotate(a); if (fx < 0) c.scale(-1, 1); c.drawImage(g, -w / 2, -h / 2, w, h); c.restore(); };
    const finish = (r2, ms) => { st0 = t; st = 'fin'; setTimeout(() => { if (sea.isConnected) $('#fx').innerHTML = ''; res(r2); }, ms / SPD); };
    const surf = X => YW + 4 * Math.sin(X * .03 + t * 2.2) + 2.5 * Math.sin(X * .071 - t * 1.7);
    const swim = dt => { // la carte nage à vitesse constante ; elle peut faire demi-tour avant le milieu, jamais pendant le tir
      if (wait > 0) { wait -= dt; if (wait <= 0) { x = X0 - dir * A; v = vMax * rn(.94, 1.06); ps = 0; off = rn(-.16, .16) * cw; nx = -Math.floor((A - cw * .3) / LB()); fe = st === 'vise' && Math.random() < C.fe ? rn(.3, .62) : 0; pass++; } return; }
      if (ru === 'bond') { if (ps > 0) { ps -= dt; return; } const go = X0 + dir * (nx * LB() + off); x += dir * v * dt; if ((x - go) * dir >= 0) { x = go; ps = rp; nx++; } }
      else if (ru === 'recule' && st === 'vole') x += dir * v * (bd ?? 1.25) * dt; else x += dir * v * mul(x, dir, t) * dt; if (fe && st === 'vise' && (dir > 0 ? x > X0 - A * fe * .7 : x < X0 + A * fe * .7)) { fe = 0; dir = -dir; v = vMax * 1.1; play('pull', .4, 1.4); burst(x, y, 6, 60); }
      if (Math.abs(x - X0) > A + 6) { dir = Math.random() < .3 ? -dir : (x > X0 ? -1 : 1); wait = rn(.25, .7); if (x > X0 && dir > 0 || x < X0 && dir < 0) dir = -dir; } };
    const rocher = (X, e) => { const w = cw * 1.5, h = ch * 1.6, top = YC - h * .5, B = H + 20; c.save(); c.translate(X, 0); c.scale(e, 1); c.beginPath(); c.moveTo(-w * .62, B); c.quadraticCurveTo(-w * .5, YC + h * .9, -w * .46, YC + h * .5); c.quadraticCurveTo(-w * .6, YC + h * .1, -w * .42, top + h * .1); c.lineTo(w * .4, top + h * .1); c.quadraticCurveTo(w * .72, YC, w * .62, YC + h * .42); c.quadraticCurveTo(w * .8, YC + h * .8, w * 1.05, B); c.closePath(); const g = c.createLinearGradient(-w * .5, 0, w * .8, 0); g.addColorStop(0, '#8C97C6'); g.addColorStop(.4, '#6572AC'); g.addColorStop(1, '#36427C'); c.fillStyle = g; c.fill(); c.lineWidth = 4; c.lineJoin = 'round'; c.strokeStyle = '#0C1838'; c.stroke(); c.fillStyle = 'rgba(255,255,255,.13)'; for (const [a, b, q] of [[-.2, .3, .13], [.12, .62, .16], [-.16, 1.02, .15], [.3, 1.3, .2]]) { c.beginPath(); c.moveTo(w * (a - q), top + h * b); c.lineTo(w * a, top + h * (b - q * .7)); c.lineTo(w * (a + q), top + h * (b + .02)); c.lineTo(w * (a + q * .3), top + h * (b + q * .8)); c.closePath(); c.fill(); } c.restore(); const q = w * 1.2; img(iR, X, top + h * .12, q, q * 300 / 760, 0, e); };
    const encre = () => { c.save(); for (const [a, b, q, m] of [[-.9, .15, .95, 1], [-.5, -.5, .8, 2], [.15, -.6, .9, 3], [.75, -.3, .85, 4], [.95, .3, .75, 5], [.4, .6, .9, 6], [-.35, .55, .8, 7], [0, 0, 1.15, 8], [-1.2, -.3, .5, 9], [1.25, -.1, .5, 10]]) { const X = X0 + a * cw + 7 * Math.sin(t * 1.3 + m * 2), Y = YC + b * ch * .7 + 6 * Math.cos(t * 1.1 + m * 3), R = q * cw * (1 + .07 * Math.sin(t * 1.8 + m)), g = c.createRadialGradient(X, Y, 0, X, Y, R); g.addColorStop(0, 'rgba(16,10,44,.97)'); g.addColorStop(.6, 'rgba(20,14,56,.85)'); g.addColorStop(1, 'rgba(24,18,70,0)'); c.fillStyle = g; c.beginPath(); c.arc(X, Y, R, 0, 7); c.fill(); } c.restore(); if (st === 'vise') { c.lineWidth = 5; c.strokeStyle = '#FFE27A'; c.beginPath(); c.arc(X0, YC, 24, 0, 7); c.stroke(); } };
    const draw2 = () => {
      c.setTransform(D, 0, 0, D, 0, 0); c.save(); if (shake > 0 && !REDUCE()) c.translate(rn(-10, 10) * shake / .3, rn(-10, 10) * shake / .3);
      let g = c.createLinearGradient(0, 0, 0, YW); g.addColorStop(0, '#5DB8FF'); g.addColorStop(1, '#D6F1FF'); c.fillStyle = g; c.fillRect(-20, -20, W + 40, YW + 40);
      c.fillStyle = '#fff'; for (const [a, b, s] of [[.12, .62, 1], [.9, .48, 1.2]]) { const X = W * a + 10 * Math.sin(t * .3 + a * 9), Y = YW * b; c.globalAlpha = .92; for (const [i, j, q] of [[-22, 4, 13], [0, -5, 19], [22, 4, 14], [0, 8, 14]]) { c.beginPath(); c.arc(X + i * s, Y + j * s, q * s, 0, 7); c.fill(); } } c.globalAlpha = 1;
      const bw = 178 * Kx, bh = bw * 286 / 380, by = YW + 20 + 3 * Math.sin(t * 2); img(iB, X0 - 4, by - bh / 2, bw, bh, .025 * Math.sin(t * 1.6));
      c.beginPath(); c.moveTo(-20, H + 20); for (let X = -20; X <= W + 20; X += 12) c.lineTo(X, surf(X)); c.lineTo(W + 20, H + 20); c.closePath(); g = c.createLinearGradient(0, YW, 0, H); g.addColorStop(0, 'rgba(52,178,240,.86)'); g.addColorStop(.18, '#2A9BE6'); g.addColorStop(.6, '#1664C4'); g.addColorStop(1, '#0A2F80'); c.fillStyle = g; c.fill();
      c.lineWidth = 5; c.strokeStyle = '#fff'; c.lineCap = 'round'; c.beginPath(); for (let X = -20; X <= W + 20; X += 12) X < 0 ? c.moveTo(X, surf(X)) : c.lineTo(X, surf(X)); c.stroke();
      c.save(); c.beginPath(); c.rect(-20, YW + 8, W + 40, H); c.clip(); c.fillStyle = '#fff'; for (let i = 0; i < 5; i++) { const X = W * (.02 + .23 * i) + 16 * Math.sin(t * .5 + i * 2); c.globalAlpha = .09 + .04 * Math.sin(t * .8 + i); c.beginPath(); c.moveTo(X, YW); c.lineTo(X + 32, YW); c.lineTo(X + 130, H); c.lineTo(X + 40, H); c.fill(); } c.globalAlpha = 1; c.restore();
      for (const [a, b, d] of [[-.02, .86, 1], [1.02, .9, -1]]) { const w = 330 * Kx; img(iR, W * a + (d > 0 ? -60 : 60) * Kx, H * b, w, w * 300 / 760, 0, d); }
      if (st === 'vise') { c.setLineDash([3, 13]); c.lineCap = 'round'; c.lineWidth = 6; c.strokeStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.moveTo(X0, REST + 12); c.lineTo(X0, YC - 30); c.stroke(); c.setLineDash([]); const q = 24 + 2 * Math.sin(t * 5); for (const [w, col] of [[10, '#0C1838'], [5, '#FFE27A']]) { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); c.arc(X0, YC, q, 0, 7); c.stroke(); for (let i = 0; i < 4; i++) { const a = i * 1.5708; c.beginPath(); c.moveTo(X0 + Math.cos(a) * (q - 6), YC + Math.sin(a) * (q - 6)); c.lineTo(X0 + Math.cos(a) * (q + 9), YC + Math.sin(a) * (q + 9)); c.stroke(); } } }
      const dead = st === 'casse', base = [X0, by - 2], tail = [xh - Math.sin(spinH) * HL, tip - Math.cos(spinH) * HL]; if (!dead || why !== 'ob') { const go = st === 'vole', mx = X0 + (go ? Math.sin(t * 38) * 9 : 0); c.lineCap = 'round'; if (tail[1] > base[1]) for (const [w, col, ds] of [[9, '#0C1838', []], [5.5, '#FFE3B0', []], [5.5, '#FF8A1F', [9, 9]]]) { c.setLineDash(ds); c.lineWidth = w; c.strokeStyle = col; c.beginPath(); c.moveTo(...base); c.quadraticCurveTo(mx, (base[1] + tail[1]) / 2, ...tail); c.stroke(); } c.setLineDash([]); }
      const putCard = () => { const w = cw * sc * (st === 'vise' || st === 'vole' || st === 'casse' ? big1(t) : 1), h = w * 410 / 260; c.save(); if (st === 'vise' || st === 'vole') c.globalAlpha = Math.max(.07, seen(t)); img(card, x, y - h * .034, w, h, rot); c.restore(); }, putH = () => { c.save(); c.translate(xh, tip); c.rotate(Math.PI + spinH); c.drawImage(iH, -10.5, 0, 21, HL); c.restore(); };
      if (st === 'gagne') { c.save(); c.globalAlpha = Math.min(1, (t - st0) * 4); g = c.createRadialGradient(X0, H * .45, 20, X0, H * .45, H * .7); g.addColorStop(0, '#FFE680'); g.addColorStop(1, '#F08A12'); c.fillStyle = g; c.fillRect(-20, -20, W + 40, H + 40); c.fillStyle = 'rgba(255,255,255,.3)'; for (let i = 0; i < 12; i++) { const a = i * .5236 + t * .5; c.beginPath(); c.moveTo(X0, H * .45); c.arc(X0, H * .45, H, a, a + .26); c.fill(); } c.restore(); putCard(); }
      else { if (st === 'pris' || st === 'monte') { putCard(); putH(); } else { putH(); if (wait <= 0 || st !== 'vise') putCard(); if (ru === 'cache') for (const e of [-1, 1]) rocher(X0 + e * cw * 1.62, e); if (ru === 'encre' && st !== 'casse') encre(); } }
      if (st !== 'gagne') for (const o of obs) { const s = 21 * Kx * 2.75; if (o.T === 'm') { const q = 1 + .07 * Math.sin(t * 6 + o.p); img(iJ, o.x, o.y + s * .1, s * .87 * q, s / q, .12 * Math.sin(t * 2 + o.p)); } else img(iS, o.x, o.y + 4 * Math.sin(t * 4 + o.p), 158 * Kx, 79 * Kx, .04 * Math.sin(t * 7), o.d); }
      for (const b of bob) { c.globalAlpha = .8 * (1 - b.t / b.m); c.fillStyle = 'rgba(255,255,255,.4)'; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(b.x, b.y, b.r, 0, 7); c.fill(); c.stroke(); } c.globalAlpha = 1; c.fillStyle = '#EAF8FF'; for (const d of drops) { c.beginPath(); c.arc(d.x, d.y, d.r, 0, 7); c.fill(); }
      if (mark) { const [mx, q] = mark; c.globalAlpha = .55 * q; const w = cw, h = w * 410 / 260; c.drawImage(card, mx - w / 2, YC - h * .534, w, h); c.globalAlpha = 1; }
      if (flash > 0) { c.fillStyle = `rgba(255,255,255,${Math.min(.85, flash * 5)})`; c.fillRect(-20, -20, W + 40, H + 40); } c.restore();
    };
    const shoot = () => { if (st !== 'vise' || t < .4) return; st = 'vole'; bd = ru === 'recule' ? mul(x, dir, t) : null; st0 = t; note = 0; y0 = tip; hint(F[k].n); play('shoot'); vib([25, 20, 45]); burst(X0, REST, 16, 120); shake = .14; };
    const miss = m => { why = m; st = 'casse'; st0 = t; vib(m === 'ob' ? [80, 40, 60] : 40); play('miss'); if (m === 'ob') { play('rope', .8); burst(X0, tip, 24, 170); shake = .3; say2(bad.T === 's' ? 'Le requin\u00a0!' : 'La méduse\u00a0!', 'no'); } else say2(m === 'tot' ? 'Trop tôt\u00a0!' : 'Trop tard\u00a0!', 'no'); };
    sea._o = () => ({ t, ru, v, ps, nx, off, LB, mul, seen, big1, ok, why, st, x, dir, v, wait, X0, cw, FLY, obs, half, tip, REST, YC, y, sc, xh, shoot });
    ticker(sea, dt0 => {
      const dt = dt0 * slow; t += dt; shake -= dt0; flash -= dt0; rot = st === 'vise' || st === 'vole' || st === 'casse' ? .07 * Math.sin(t * 5) + dir * .05 : rot;
      for (const b of bob) { b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vx *= .96; } bob = bob.filter(b => b.t < b.m); for (const d of drops) { d.x += d.vx * dt; d.vy += 900 * dt; d.y += d.vy * dt; } drops = drops.filter(d => d.y < YW + 14);
      if (st !== 'pris' && st !== 'gagne') for (const o of obs) { o.x += o.d * o.v * dt; const m = half(o) + 40; if (o.x > W + m || o.x < -m) { o.d = o.x > W ? -1 : 1; o.y += rn(-6, 6); } }
      if (st === 'vise') { swim(dt); y = YC + ampl * Math.sin(t * freq); tip = REST + 3 * Math.sin(t * 2.2); if (first && !coach && t > 3 && pass > 1 && !note) { note = 1; hint('Tire juste avant\u00a0!'); } if (t > 24) { miss('tard'); say2('Elle s’est enfuie\u00a0!', 'no'); } }
      else if (st === 'vole') {
        const u = Math.min(1, (t - st0) / FLY), p = tip; swim(dt); y = YC + ampl * Math.sin(t * freq) * (1 - u); tip = y0 + (YC + 14 - y0) * u * u * (1.6 - .6 * u); if (Math.random() < .8) bob.push({ x: X0 + rn(-6, 6), y: tip - 50, vx: rn(-20, 20), vy: -40, r: rn(2, 5), t: 0, m: .6 });
        slow = u > .5 && Math.abs(x - X0) < cw * 1.5 && !REDUCE() ? .32 : 1; // ralenti quand ça va se jouer
        for (const o of obs) if (o.y > p - 6 && o.y < tip + 6 && Math.abs(o.x - X0) < half(o)) { bad = o; slow = 1; tip = o.y; miss('ob'); break; }
        if (st === 'vole' && u >= 1) { slow = 1; if (coach && tries > 1) { x = X0; wait = 0; } const d = x - X0; if (Math.abs(d) < cw * big1(t) / 2 + 4 && wait <= 0) { ok = true; st = 'pris'; st0 = t; hx = d; flash = .16; shake = .3; play('hit'); vib([60, 30, 110]); burst(X0, YC, 34, 210); say2('Touché\u00a0!'); } else { mark = [x, 1]; miss(wait > 0 || d * dir < 0 ? 'tot' : 'tard'); } }
      } else if (st === 'pris') { const e = t - st0, q = Math.min(1, e / .45); rot = .26 * Math.sin(e * 42) * (1 - q); sc = 1 + .2 * Math.sin(q * 3.14); y = YC; x = X0 + hx; if (e > .52) { st = 'monte'; st0 = t; play('reel', .8); vib(20); } }
      else if (st === 'monte') { const q = Math.min(1, (t - st0) / .85), e = q * q; tip = YC + 14 + (YW - 6 - YC - 14) * e; y = tip - 14 + ch * .3 * Math.min(1, q * 3); x = X0 + hx * (1 - Math.min(1, q * 2.5)); rot = .09 * Math.sin(t * 20); xh = X0; if (Math.random() < .8) bob.push({ x: X0 + rn(-20, 20), y: y + ch / 2, vx: rn(-20, 20), vy: 60, r: rn(2, 6), t: 0, m: .6 }); if (q === 1) { st = 'gagne'; st0 = t; y0 = y; splash(26); bob = []; flash = .1; shake = .2; play('got'); play('rev' + Math.max(3, r), .7); vib([40, 30, 90]); say2('Volée\u00a0!'); } }
      else if (st === 'gagne') { const q = Math.min(1, (t - st0) / .5), e = 1 - (1 - q) ** 3; y = y0 + (H * .45 - y0) * e - 40 * Math.sin(q * 3.14); x = X0; const S = Math.min(W * .56, H * .3) / cw; sc = 1 + (S - 1) * (q < 1 ? 1 + 1.7 * (q - 1) ** 3 + .7 * (q - 1) ** 2 + 0 : 1); if (q === 1) sc = S * (1 + .015 * Math.sin((t - st0) * 5)); rot = (1 - e) * 6.28 * .5 * 0 + .03 * Math.sin(t * 3); if (t - st0 > 1.25 && !out) { out = true; ls('lc_tirs', n0 + 1); setTimeout(() => { if (sea.isConnected) $('#fx').innerHTML = ''; res(true); }, 60 / SPD); } }
      else if (st === 'casse') { const e = t - st0; if (why === 'ob') { spinH += dt * 7; tip += 130 * dt; xh += 60 * dt; } else tip += (e < .14 ? 700 : -900 * Math.min(1, e)) * dt; if (tip < REST) tip = REST; if (mark) mark[1] = e < .55 ? 1 : Math.max(0, 1 - (e - .55) * 4); x += dir * v * 1.9 * dt; if (e > (first ? 1.15 : .95)) {
        if (coach || (n0 < 1 && tries < 1)) { tries++; st = 'vise'; t = .3; tip = REST; xh = X0; spinH = 0; mark = null; bad = null; why = ''; wait = .5; x = X0 - dir * A; pass = 0; note = 1; hint(coach ? 'Encore\u00a0! Un peu avant' : 'Deuxième chance\u00a0!'); }
        else { ls('lc_tirs', n0 + 1); finish(false, 40); } } }
      draw2(); if (!sea.isConnected) return true;
    });
    sea.onpointerdown = e => { e.preventDefault(); shoot(); }; sea.oncontextmenu = e => e.preventDefault();
  });
}
// ---------- mini-jeux : moulinet, bras de fer, mouette voleuse
// boucle commune : le temps s'arrête quand l'app passe en arrière-plan ; fn renvoie true pour finir
const ticker = (el, fn) => { let l = 0; const f = t => { if (!el.isConnected) return; const dt = l && !coaching() ? Math.min(.05, (t - l) / 1000) : 0; l = t; if (!fn(dt * SPD)) requestAnimationFrame(f); }; requestAnimationFrame(f); };

// le moulinet : une grosse prise se débat, on tire quand elle se calme
const REEL = { 1: { up: .58, pull: 1.5, calm: .3 }, 2: { up: .52, pull: 1.6, calm: .32 }, 3: { up: .46, pull: 1.65, calm: .33 }, 4: { up: .4, pull: 1.72, calm: .34 }, 5: { up: .36, pull: 1.8, calm: .37 } };

// le bras de fer : tapote plus vite que l'adversaire ; lead = avance de départ (−1 à 1, positif pour moi)
async function armGame(foe, lead = 0) {
  await tip('bras', 'Bras de fer\u00a0!', '<b>Tapote</b> le plus vite possible\u00a0!');
  if (!G) return false; const me = ME(), force = ({ prudente: .8, maline: .9, flambeur: 1 }[foe.style] || .9) * (.93 + Math.random() * .14) * .95;
  $('#fx').innerHTML = `<div class="fx arm" id="arm"><h1>Bras de fer\u00a0!</h1><div class="armb"><div class="who3">${av(me.av, 78)}<b>Toi</b></div><div class="who3">${av(foe.av, 78)}<b>${foe.name}</b></div><div class="ar" id="ar"><i class="brL"></i><i class="brR"></i><i class="brM"></i></div><div class="tbl"></div></div>
    <div class="arst" id="arst"></div><div class="tug"><i class="tgf" id="tgf"></i><i class="tgm" id="tg"></i><b>Toi</b><b>${foe.name}</b></div><div class="rl" id="rl">Prêt\u00a0?</div></div>`;
  play('crate'); vib(20);
  return new Promise(res => {
    const box = $('#arm'), ar = $('#ar'), tg = $('#tg'), lb = $('#rl'); let v = lead, el = -1.1, taps = 0, done = false, surge = 1.6, sg = false, kick = 0, last = 0, pos = lead, vel = 0, goal = null, sh = 0;
    const EL = ar.querySelector('.brL'), ER = ar.querySelector('.brR'), EM = ar.querySelector('.brM'), H0 = [264, 92];
    const limb = (e, a, a2, h) => { const x = H0[0] - a[0], y = H0[1] - a[1], x2 = h[0] - a2[0], y2 = h[1] - a2[1], l = Math.hypot(x, y), q = Math.hypot(x2, y2) / l, t = Math.atan2(y, x), t2 = Math.atan2(y2, x2), c = Math.cos(t), s = Math.sin(t), C = Math.cos(t2), S = Math.sin(t2), z = ar.clientHeight / 460;
      const A = C * q * c + S * s, B = S * q * c - C * s, D = C * q * s - S * c, E = S * q * s + C * c; e.style.transform = `matrix(${A},${B},${D},${E},${(a2[0] - A * a[0] - D * a[1]) * z},${(a2[1] - B * a[0] - E * a[1]) * z})`; };
    const pose = (p, j) => { const th = p * .7, g = Math.max(0, Math.abs(p) - 1), h = [264 + Math.sin(th) * 300 * (1 - .3 * g) + j, 392 - Math.cos(th) * 300], z = ar.clientHeight / 460, sl = p * 62;
      limb(EL, [78, 388], [78 + sl - (p < 0 ? g * 24 : 0), 388], h); limb(ER, [444, 388], [444 + sl + (p > 0 ? g * 24 : 0), 388], h); EM.style.transform = `translate(${(h[0] - H0[0]) * z}px,${(h[1] - H0[1]) * z}px) rotate(${th * 34}deg)`; };
    pose(lead, 0);
    box.onpointerdown = e => { if (el < 0 || done) return; const n = performance.now(); if (n - last < 55) return; v += .115 * Math.min(1, (n - last) / 150); last = n; taps++; kick = 1; play('tap', .7, .8 + (v + 1) * .35, { gap: 30 }); vib(8);
      const s = document.createElement('i'); s.className = 'pf'; s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px'; box.appendChild(s); setTimeout(() => s.remove(), 350); };
    const fin = ok => { done = true; goal = ok ? 1.95 : -1.95; { let l = 0; const from = pos, t0 = performance.now(), f = t => { if (!ar.isConnected) return; const u = Math.min(1, (t - t0) * SPD / 210), b = t - t0 > 210 / SPD ? Math.exp(-(t - t0 - 210 / SPD) * SPD / 110) * Math.sin((t - t0 - 210 / SPD) * SPD / 38) * .09 : 0; pose(from + (goal - from) * u * u - Math.sign(goal) * Math.abs(b), 0); if (t - t0 < 700 / SPD) requestAnimationFrame(f); }; requestAnimationFrame(f); } setTimeout(() => { play('gavel'); vib([60, 30, 60]); box.classList.add('shk'); }, 200 / SPD); play(ok ? 'rev3' : 'loss', .9, 1, { delay: .3 }); lb.className = 'rl ' + (ok ? 'ok' : 'ko'); lb.textContent = ''; { const e = $('#arst'); e.className = 'arst ' + (ok ? 'w' : 'l'); e.textContent = ok ? 'Gagné\u00a0!' : 'Perdu…'; } setTimeout(() => { $('#fx').innerHTML = ''; res(ok); }, 1450 / SPD); };
    ticker(box, dt => {
      if (done) return true; const was = el; el += dt; if (was < 0 && el >= 0) { lb.textContent = 'Tapote\u00a0!!'; lb.className = 'rl go'; play('alarm', .7); vib(40); }
      if (el >= 0) { surge -= dt; if (surge <= 0) { sg = !sg; surge = sg ? .7 : 1.1 + Math.random() * .8; if (sg) play('creak', .6); lb.textContent = sg ? `${foe.name} force\u00a0!` : 'Tapote\u00a0!!'; lb.className = 'rl ' + (sg ? 'ko' : 'go'); } v -= .745 * force * (sg ? 1.45 : .85) * dt; }
      kick *= .85; v = Math.max(-1, Math.min(1, v)); { const tgt = v * .92 + kick * .05; vel += ((tgt - pos) * 210 - vel * 21) * dt; pos += vel * dt; sh += ((sg ? 1 : 0) - sh) * Math.min(1, dt * 9); pose(pos, sh * Math.sin(performance.now() / 21) * 2.4); } tg.style.left = 50 + v * 50 + '%'; $('#tgf').style.width = 50 + v * 50 + '%'; { const w = el < 0 ? '' : v > .06 ? 'w' : v < -.06 ? 'l' : 'e', e = $('#arst'); if (e.dataset.w !== w) { e.dataset.w = w; e.className = 'arst ' + w; e.textContent = { w: 'Tu gagnes\u00a0!', l: 'Tu perds\u00a0!', e: 'Égalité' }[w] || ''; } }
      if (v >= 1 || v <= -1 || el > 5) { fin(v > 0); return true; }
    });
  });
}

// la mouette voleuse : elle rôde, puis plonge sur mes billets
async function gullGame(by) {
  const dg = Math.max(0, Math.min(1, ls('lc_gd') === null || ls('lc_gd') === '' || ls('lc_gd') === undefined ? .7 : +ls('lc_gd'))), RG = 58 - 31 * dg; let coups = 2; // difficulté qui suit le joueur : plus dure après une réussite, plus facile après un échec, donc une fois sur deux
  const me = ME(), b = total(me) >= 50 && Math.random() < .5 ? 50 : total(me) >= 10 ? 10 : 0; if (!b) return;
  await tip('mouette', 'Au voleur\u00a0!', '<b>Touche la mouette</b> avant qu’elle ne prenne un billet. Tu as 2\u00a0essais.'); if (!G) return;
  const w = document.createElement('div'); w.id = 'gullw'; w.innerHTML = '<div class="gsh" id="gsh"></div><div class="gg" id="gg"><i class="i-gull"></i></div>'; document.body.appendChild(w); toast('Une mouette\u00a0!'); play('gull1', .55); vib([30, 30, 30]);
  const ok = await new Promise(res => {
    const g = $('#gg'), sh = $('#gsh'), im = g.firstChild, W = innerWidth, H = innerHeight, tgt = purse(me, b).getBoundingClientRect(), tx = tgt.left + tgt.width / 2, ty = tgt.top + tgt.height / 2, s = Math.random() < .5 ? 1 : -1, P = Math.random();
    const X = s > 0 ? x => x : x => W - x, pts = [[X(-110), H * .3], [X(W * (.6 + P * .25)), H * (.16 + P * .14)], [X(W * (.2 + Math.random() * .2)), H * (.36 + Math.random() * .2)], [X(W * (.65 + Math.random() * .22)), H * (.24 + Math.random() * .2)], [tx, ty]]; // passage, demi-tour, puis plongeon
    let u = 0, x = pts[0][0], y = pts[0][1], done = false, scr = false; const D = 2.8 - 1.75 * dg + Math.random() * .2, trail = [];
    const at = q => { const n = pts.length - 1, f = Math.min(.9999, q) * n, i = Math.floor(f), t = f - i, p = j => pts[Math.max(0, Math.min(n, j))], c = k => { const a = p(i - 1)[k], b2 = p(i)[k], c2 = p(i + 1)[k], d = p(i + 2)[k]; return .5 * (2 * b2 + (c2 - a) * t + (2 * a - 5 * b2 + 4 * c2 - d) * t * t + (3 * b2 - a - 3 * c2 + d) * t * t * t); }; return [c(0), c(1)]; };
    const feathers = () => { for (let i = 0; i < 12; i++) { const f = document.createElement('i'), a = Math.random() * 6.283, r = 40 + Math.random() * 70; f.className = 'fth'; f.style.left = x + 'px'; f.style.top = y + 'px'; w.appendChild(f); f.animate([{ transform: 'translate(-50%,-50%) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) rotate(${a * 60}deg)`, opacity: 1, offset: .35 }, { transform: `translate(${Math.cos(a) * r * 1.2}px,${Math.sin(a) * r + 130}px) rotate(${a * 160}deg)`, opacity: 0 }], { duration: 1100, easing: 'ease-out', fill: 'forwards' }); } };
    const leave = (ok, dx, dy) => { const x0 = x, y0 = y; g.animate([{ transform: `translate(${x0}px,${y0}px)` }, { transform: `translate(${x0 + dx}px,${y0 + dy}px)` }], { duration: (ok ? 750 : 1000) / SPD, easing: 'cubic-bezier(.4,0,.9,.7)', fill: 'forwards' }); setTimeout(() => { w.remove(); res(ok); }, (ok ? 850 : 1100) / SPD); };
    w.onpointerdown = e => { if (done || coups < 1) return; const nw = performance.now(); if (![[nw, x, y], ...trail.filter(q => nw - q[0] < 70)].some(q => Math.hypot(e.clientX - q[1], e.clientY - q[2]) < RG)) { coups--; play('miss', .4, 1.3); floatTxt(g, coups ? 'Raté\u00a0!' : 'Trop tard\u00a0!', 'neg'); return; } { done = true; g.classList.add('ko'); feathers(); play('flip'); play('gull2', .6, 1.25); play('got', .6, 1, { delay: .1 }); vib([40, 20, 60]); im.style.scale = x > W / 2 ? '1 1' : '-1 1'; leave(true, (x > W / 2 ? 1 : -1) * W, -H * .5); } };
    ticker(g, dt => {
      if (done) return true; u += dt / D * (u > .75 ? 1.35 : 1); const [nx, ny] = at(u); if (Math.abs(nx - x) > .2) im.style.scale = nx > x ? '1 1' : '-1 1'; x = nx; y = ny; trail.push([performance.now(), x, y]); if (trail.length > 24) trail.shift(); const z = u > .75 ? 1 + (u - .75) * .8 : 1;
      g.style.transform = `translate(${x}px,${y}px) scale(${z}) rotate(${u > .78 ? (tx > x ? 28 : -28) : 0}deg)`; sh.style.transform = `translate(${x}px,${Math.max(y + 40, ty)}px) scale(${.5 + Math.max(0, y / H) * .6})`;
      if (u > .72 && !scr) { scr = true; play('gull2', .8, 1.1); vib(40); }
      if (u >= 1) { done = true; const c = document.createElement('div'); c.className = 'swag'; c.innerHTML = bill(b); g.appendChild(c); play('bills'); play('gull3', .5, 1.15); vib([80, 40, 80]); feathers(); leave(false, s * W, -H * .9); return true; }
    });
  });
  if (!G) return; ls('lc_gd', Math.max(0, Math.min(1, dg + (ok ? .13 : -.13))).toFixed(2));
  if (ok) { liveMoney([10], 1); me.bills.push(10); toast('Elle lâche un billet de 10\u00a0!', 'ok'); } else { liveMoney([b], -1); me.bills = spend(me.bills, b); if (by) by.bills.push(b); toast(`Elle t’a volé ${b}\u00a0!`); }
  return ok;
}
// ---------- créatures de légende : elles surgissent en pleine partie, le premier à 5 touches la garde pour toujours dans son carnet
const HR = () => new Date().getHours(), BETES = [
  { n: 'Le Kraken', q: 'N’importe quand', w: 3, sp: 1, ok: () => true, t: 'Huit bras, zéro patience.' },
  { n: 'La Baleine d’or', q: 'Très rare', w: 1, sp: 1.12, ok: () => true, t: 'Elle pèse son poids en or.' },
  { n: 'Le Poisson-lune', q: 'De 22 h à 6 h', lim: 1, w: 4, sp: .92, ok: () => HR() >= 22 || HR() < 6, t: 'Il allait justement se coucher.' },
  { n: 'L’Espadon fantôme', q: 'De 18 h à 22 h', lim: 1, w: 4, sp: 1.08, ok: () => HR() >= 18 && HR() < 22, t: 'Bouh. En garde.' },
  { n: 'Le Crabe pirate', q: 'De 6 h à midi', lim: 1, w: 4, sp: 1, ok: () => HR() >= 6 && HR() < 12, t: 'Il marche de travers, il vole tout droit.' },
  { n: 'La Méduse néon', q: 'De midi à 18 h', lim: 1, w: 4, sp: .95, ok: () => HR() >= 12 && HR() < 18, t: 'Belle, brillante, et très piquante.' },
  { n: 'Le Requin du week-end', q: 'Samedi et dimanche', lim: 1, w: 4, sp: 1.05, ok: () => [0, 6].includes(new Date().getDay()), t: 'Il ne mord pas le week-end.' },
  { n: 'Le Thon de Noël', q: 'Du 24 au 26 décembre', lim: 1, w: 7, sp: 1, ok: () => { const d = new Date(); return d.getMonth() === 11 && d.getDate() >= 24 && d.getDate() <= 26; }, t: 'Ho ho ho… glou.' },
];
const NF = 3, N0 = () => FISH.length * SET; // 3 familles par partie (Hadrien, 29/12) ; N0 = nombre de caisses au départ
// ---------- les familles : une petite, une moyenne, une grosse ; finir avec une famille fait gagner sa carte
BETES.forEach((b, i) => { const f = { k: 'bt' + i, n: b.n, v: 1000, r: 5, t: b.t, q: b.q, ok: b.ok, w: b.w > 1 ? 1 : .3 }; ALL.push(f); F[f.k] = f; });
const alb = () => { if (!ls('lc_albm')) { ls('lc_albm', '1'); const o = {}; (ls('lc_bete') || '').split(',').filter(Boolean).forEach(x => { const [i, n] = x.split(':'); if (F['bt' + i]) o['bt' + i] = +n || 1; }); BASE.forEach(k => { if (ls('lc_nac_' + k)) o[k] = 4; }); ls('lc_alb', JSON.stringify(o)); } try { return JSON.parse(ls('lc_alb')) || {}; } catch (e) { return {}; } }; // reprend les créatures et les nacrées déjà gagnées
const albLv = n => n >= 4 ? 3 : n >= 2 ? 2 : n ? 1 : 0; // 1 carte, 2 cartes, puis 4 : nacrée
const albAdd = k => { const a = alb(), was = a[k] || 0; a[k] = was + 1; ls('lc_alb', JSON.stringify(a)); return { k, n: was + 1, neu: !was, up: albLv(was + 1) > albLv(was), lv: albLv(was + 1) }; };
const albN = () => Object.keys(alb()).filter(k => F[k]).length;
const stars = n => `<span class="stars">${[1, 2, 3].map(i => `<i class="${albLv(n) >= i ? 'on' : ''}"></i>`).join('')}</span>`;
const wpick = (l, w) => { let r = Math.random() * sum(l.map(w)); for (const x of l) if ((r -= w(x)) < 0) return x; return l[l.length - 1]; };
function pickFams() {
  const a = alb(), last = (ls('lc_last') || '').split(','), pool = r => ALL.filter(f => f.r === r && (!f.ok || f.ok())), w = f => (f.w || 1) * (a[f.k] ? 1 : 2.4) * (last.includes(f.k) ? .3 : 1) * (VED[ILE()].includes(f.k) ? 3 : 1);
  const leg = !games() || ls('lc_leg') === '0' || Math.random() < .6; ls('lc_leg', leg ? '1' : '0'); // jamais deux parties de suite sans carte à 1 000
  const rs = NIV() < 4 ? (games() ? [3, 4, 5] : [2, 4, 5]) : leg ? [rnd([1, 2]), rnd([3, 4]), 5] : [rnd([1, 2]), 3, 4], out = []; for (const r of rs) out.push(wpick(pool(r).filter(f => !out.includes(f)), w));
  for (const i of shuffle(rs.map((_, i) => i))) { if (out.filter(f => !a[f.k]).length >= 2) break; const m = pool(rs[i]).filter(f => !a[f.k] && !out.includes(f)); if (m.length && a[out[i].k]) out[i] = wpick(m, f => f.w || 1); } // au moins deux familles qui manquent, tant qu'il en reste
  return out.map(f => f.k);
}
const nextFams = () => { const l = (ls('lc_next') || '').split(',').filter(k => F[k] && (!F[k].ok || F[k].ok())); if (l.length === NF) return l; const n = pickFams(); ls('lc_next', n.join(',')); return n; };
const setFish = keys => { unfete(); FISH.splice(0, FISH.length, ...keys.map(k => F[k])); };
const unk = (k, w) => hsCard(k, w).replace('class="cd ', 'class="cd unk ').replace(/(class="cname"[^>]*>)[^<]*/, '$1???').replace(/style="--ns:[^"]*"/, '');
function albumSheet() {
  const a = alb(), l = [...ALL].sort((x, y) => x.r - y.r);
  modal(`<h2>Album</h2><p><b>${albN()} sur ${ALL.length}</b></p><div class="alb">${l.map(f => { const n = a[f.k] || 0; return `<button data-k="alb-${f.k}" aria-label="${n ? f.n : 'Carte à gagner'}">${n ? hsCard(f.k, 90, '', albLv(n) === 3) : unk(f.k, 90)}${n ? stars(n) : f.q ? '<small>' + (f.ok() ? 'De sortie' : 'Absente') + '</small>' : '<small></small>'}</button>`; }).join('')}</div><button class="b bi" data-k="close">Fermer</button>`);
}
function albumCard(k) {
  const f = F[k], n = alb()[k] || 0, need = n < 1 ? 1 : n < 2 ? 2 : n < 4 ? 4 : 0; play('flip', .6);
  modal(`<div class="tilt">${n ? hsCard(k, 210, '', albLv(n) === 3) : unk(k, 210)}</div>${n ? stars(n) : ''}<p>${n ? f.t : `${RNAME[f.r]}. Réunis ses 3 cartes en partie pour la gagner.`}</p>${f.q ? `<div class="btq">${f.q}</div>` : ''}${n && need ? `<p>${need === 4 ? 'Nacrée' : 'Deuxième étoile'} à ${need} cartes · tu en as <b>${n}</b></p>` : ''}<button class="b bi" data-k="album">Retour</button>`);
  const tl = document.querySelector('#modal .tilt'); let hm = 0; if (tl && n) tl.onclick = () => { hm = hm % 3 + 1; mood(hm, '#modal .tilt'); play(['', 'got', 'miss', 'out'][hm], .5); vib(12); };
}
// la récompense : les cartes des familles réunies
function winCards(res) {
  return new Promise(ok => {
    const r = Math.max(...res.map(x => F[x.k].r)), w = Math.round(Math.min(res.length === 1 ? 190 : res.length === 2 ? 142 : 100, innerWidth * (res.length === 1 ? .5 : res.length === 2 ? .36 : .26), innerHeight * .27)), one = res.length === 1;
    $('#fx').innerHTML = `<div class="fx wcs"><div class="rays r5 on"></div><h1>${one ? 'Carte gagnée\u00a0!' : `${res.length} cartes gagnées\u00a0!`}</h1><div class="wrow">${res.map((x, i) => `<div style="animation-delay:${.15 + i * .22}s">${hsCard(x.k, w, '', x.lv === 3)}<em class="${x.neu ? 'neu' : ''}">${x.neu ? 'Nouvelle\u00a0!' : x.up ? (x.lv === 3 ? 'Nacrée\u00a0!' : 'Améliorée\u00a0!') : `×${x.n}`}</em></div>`).join('')}</div><div class="albp">Album <b>${albN()} sur ${ALL.length}</b></div><button class="b bo" id="wok">Super</button></div>`;
    play('rev' + Math.max(3, r)); vib([40, 40, 80, 40, 120]); document.querySelectorAll('.wrow .art .im').forEach(e => e.classList.add('mo1'));
    $('#wok').onclick = () => { play('tap'); $('#fx').innerHTML = ''; ok(); };
  });
}
// ---------- toute première partie : on joue tout de suite, chaque geste s'apprend en le faisant
// la caisse d'un adversaire : une caisse, un coup, la carte
async function botPop(p, k, num) {
  const r = F[k].r; draw(whoHTML(p, `${p.name} ouvre la ${num}`) + `<div class="popc"><span class="pcr">${crateSVG()}${numHTML(num)}</span></div>`); play('crate', .5); await sleep(520); if (!G) return;
  const b = document.querySelector('.popc'); if (b) b.innerHTML = `<span class="pcd">${G.rule === 'brume' ? fogCard(128) : hsCard(k, 128)}</span>`; play('flip', .5); if (G.rule === 'brume') { await sleep(700); return; } play('rev' + r, r > 3 ? .6 : .4, 1, { delay: .1 }); if (r > 3) vib(25); await sleep([0, 620, 680, 760, 1000, 1300][r]);
}
// ---------- le harpon à tout moment : tout s'arrête, on vole, et la partie reprend là où elle en était
const minisHTML = p => FISH.filter(f => cnt(p, f.k)).map(f => `<button class="mini" data-k="card" data-f="${f.k}" aria-label="${f.n} : ${cnt(p, f.k)}">${fishArt(f.k, true)}<b>${cnt(p, f.k)}</b></button>`).join('');
const canSteal = () => !!G && (!G.train || G.first) && !G.duel && !G.lock && !G.hold && !$('#fx').firstChild && !$('#modal').firstChild && ME().harp > 0 && targets(ME()).length > 0;
const hot1 = () => targets(ME()).some(t => cnt(ME(), t.k) === SET - 1); // une famille à finir
const stealBtn = () => { const me = ME(), n = me.harp; return (G.train && !G.first) || nv() < 2 ? '' : `<button class="hnow ${n && targets(me).length && !G.lock && !G.duel ? '' : 'off'} ${n && !G.duel && (hot1() || !ls('lc_tirs')) ? 'hot' : ''}" id="hnow" data-k="hnow" aria-label="Voler une carte, ${plural(n, 'harpon')}">${HARP}<span>Voler</span><b>${n}</b></button>`; };
const freshSteal = () => { const e = $('#hnow'); if (e && G) e.outerHTML = stealBtn(); const a = $('#atks'); if (a && G) a.outerHTML = attBtns(); };
async function stealNow() {
  if (!canSteal()) { if (G && ME().harp < 1) toast('Plus de harpon'); return; }
  const g = G, me = ME(), prev = PICK, h0 = HURRY; let rel; G.hold = new Promise(r => { rel = r; }); PICK = null; HURRY = 1; const dead = () => G !== g;
  const tg = targets(me).filter(t => !G.first || t.k === 'cheval').sort((a, b) => cnt(me, b.k) - cnt(me, a.k) || F[b.k].v - F[a.k].v); play('ready', .8); vib(15);
  $('#fx').innerHTML = `<div class="fx pickh"><h1>Vole une carte</h1><div class="prs">${tg.map((t, i) => `<button data-k="h${i}" aria-label="${F[t.k].n} de ${t.to.name}">${hsCard(t.k, tg.length > 6 ? 70 : 88)}${av(t.to.av, 32)}</button>`).join('')}</div><button class="b bi" data-k="back">Retour</button></div>`;
  let k; do { k = await ask(); if (dead()) return; } while (k !== 'back' && !/^h\d+$/.test(k));
  $('#fx').innerHTML = '';
  if (k !== 'back') {
    const t = tg[+k.slice(1)]; me.harp--; let ok = await doThrow(t.to, t.k); if (dead()) return;
    $('#fx').innerHTML = '';
    if (ok) { await flowCard(t.k, seatEl(t.to), seatEl(me)); if (dead()) return; take(t.to, t.k); give(me, t.k); const m = seatEl(t.to); if (m) { m.querySelector('.minis').innerHTML = minisHTML(t.to); } bump(me); bump(t.to); }
  }
  setAmb(document.querySelector('.panel.feu') ? 'salle' : 'port'); HURRY = h0; G.hold = null; PICK = prev; rel(); freshSteal(); freshHand();
  if (G.myt && PICK) { const r = PICK; PICK = null; r('refresh'); }
}
// ---------- les attaques : on en emporte 2 par partie, on en gagne une après chaque partie, les doubles les font monter de niveau
const ATT = {
  gull: { at: 0, i: 'gull', n: 'Mouette', t: 'Envoie ta mouette', p: 'Elle vole 50, une fois sur deux.' },
  ink: { at: 0, i: 'poulpe', n: 'Poulpe', t: 'Envoie ton poulpe', p: 'Un adversaire rate une vente.' },
  crab: { at: 1, i: 'crabe', n: 'Crabe', t: 'Envoie ton crabe', p: 'Il vole un harpon à un adversaire.' },
  spy: { at: 2, i: 'lvue', n: 'Longue-vue', t: 'Qui veux-tu espionner\u00a0?', p: 'Tu vois l’argent d’un adversaire.' },
  net: { at: 3, i: 'filet', n: 'Filet', p: 'Il bloque un harpon contre toi.', self: 1 },
  lamp: { at: 4, i: 'lampe', n: 'Lanterne', p: 'Elle montre 3 caisses fermées.', self: 1 },
  krak: { at: 5, i: 'bt0', n: 'Kraken', p: 'Il échange une de tes cartes contre une des leurs.', self: 1 }
};
const ATK = Object.keys(ATT), ATN = [1, 3, 6]; // exemplaires pour les niveaux 1, 2 et 3
const APX = { gull: 30, ink: 30, crab: 60, spy: 150, net: 300, lamp: 600, krak: 1500 }, SPX = { harp: 500, puff: 1000, purse: 2000, flair: 4000, assur: 8000 }, LOT = 3, MAXA = 3; // un lot de 3 ; une attaque = 20 % de la mise de son île
if (!ls('lc_malle')) { const m = { gull: 3, ink: 3 }; if (games() || ls('lc_niv') === '4') { let o; try { o = JSON.parse(ls('lc_att')); } catch (e) {} o = o || {}; for (const k of ATK) { const n = Math.max(o[k] || 0, PORT() >= ATT[k].at ? 1 : 0); if (n) m[k] = n >= 6 ? 50 : n >= 3 ? 25 : 10; } } ls('lc_malle', JSON.stringify(m)); } // les joueurs d'avant : 10, 25 ou 50 selon leur niveau
const malle = () => { try { return JSON.parse(ls('lc_malle')) || {}; } catch (e) { return {}; } }, attN = k => malle()[k] || 0, malAdd = (k, n) => ls('lc_malle', JSON.stringify({ ...malle(), [k]: Math.max(0, attN(k) + n) }));
const attLv = k => attN(k) > 0 ? 1 : 0;
const attEq = () => { const l = (ls('lc_eq') || '').split(',').filter(k => ATT[k] && attLv(k)); for (const k of ATK) if (l.length < 2 && attLv(k) && !l.includes(k)) l.push(k); return l.slice(0, 2); };
const attPut = k => { const l = attEq(); if (!l.includes(k)) ls('lc_eq', (l.length < 2 ? [...l, k] : [l[1], k]).join(',')); };
const aIco = k => `<i class="ai i-${ATT[k].i}"></i>`, fois = n => n + '\u00a0fois par partie';
const prix = k => SKI[k] ? [0, SPX[k], 0][skLv(k)] : PORT() >= ATT[k].at ? APX[k] : 0, LV = k => SKI[k] ? skLv(k) : attLv(k), NOM = k => (SKI[k] || ATT[k]).n, ICO = k => SKI[k] ? skIco(k) : aIco(k);
const mesPer = () => `<div class="mper">Tu as <b>${perle(PER())}</b></div>`;
const btnAch = (k, p, t) => PER() < p ? `<span class="shb peu">${perle(p)}<em>il manque ${fmt(p - PER())}</em></span>` : `<button class="shb" data-k="buy-${k}">${t}${perle(p)}</button>`;
function attSheet() { // ma malle : ce que j'ai, ce que j'emporte, ce que je peux racheter
  ls('lc_attn', ''); const e = attEq(), sk = skNow(), ms = SKK.filter(skLv), P = PORT(), vis = ATK.filter(k => attN(k) || P >= ATT[k].at), fut = [1, 2, 3, 4, 5].filter(i => i > P);
  const lock = (k, i) => `<div class="mrow non">${ICO(k)}<span><b>${NOM(k)}</b><small>${SKI[k] ? SKI[k].p(1) : ATT[k].p}</small></span><span class="shk">${PORTS[i][0]}</span></div>`;
  const row = (k, on, nom, txt, p, plus, vide) => `<div class="mrow ${on ? 'on' : ''} ${vide ? 'vide' : ''}" data-a="${k}" ${on || vide ? '' : `data-k="eq-${k}" role="button" tabindex="0"`} aria-label="${NOM(k)}${on ? ', choisi' : ''}">${ICO(k)}<span><b>${nom}</b><small>${txt}</small></span>${p ? btnAch(k, p, plus) : ''}</div>`;
  const av2 = $('.goal'); modal(`<h2>${av2 ? 'Tes attaques' : 'Boutique'}</h2>${av2 ? '' : onglets(0)}${mesPer()}
    <div class="sh3">Attaques<small>Choisis-en 2</small></div><p class="max3">Chacune sert <b>3\u00a0fois au plus</b> par partie.</p><div class="shl">${vis.map(k => { const n = attN(k); return row(k, e.includes(k), `${ATT[k].n} <i class="stk">×${n}</i>`, ATT[k].p, prix(k), `+${LOT} `, !n); }).join('')}</div>
    ${ms.length ? `<div class="sh3">Skill<small>Choisis-en 1</small></div><div class="shl">${ms.map(k => row(k, k === sk, SKI[k].n, SKI[k].p(skLv(k)), prix(k), 'Niveau 2', 0)).join('')}</div>` : ''}
    ${fut.length ? `<div class="sh3">Prochaine île<small>${PORTS[fut[0]][0]}</small></div><div class="shl">${(attN(ileAtt(fut[0])) ? '' : lock(ileAtt(fut[0]), fut[0])) + lock(ileSk(fut[0]), fut[0])}</div>`.replace(/<span class="shk">[^<]*<\/span>/g, '<span></span>') : ''}
    <button class="b bi" data-k="close">Fermer</button>`);
}
const refait = f => { const m = $('#modal .box'), y = m ? m.scrollTop : 0; f(); const n = $('#modal .box'); if (n) { n.style.animation = 'none'; n.scrollTop = y; } };
const manque = p => PER() < p ? `Il te manque ${fmt(p - PER())} perles` : PER() - p < MISE[0] ? `Garde ${MISE[0]} perles pour jouer` : '';
function attBuy(k) { // on montre le compte avant de payer
  const p = prix(k), l = LV(k); if (!p || PER() < p) return play('miss', .5); const r = PER() - p;
  modal(`<div class="shc">${ICO(k)}<h2>${NOM(k)}${SKI[k] ? '' : ` ×${LOT}`}</h2></div><p>${SKI[k] ? SKI[k].p(2) : `${ATT[k].p}<br>Tu en auras <b>${attN(k) + LOT}</b>, et tu peux en utiliser <b>3 par partie</b>.`}</p>
    <table class="cpt"><tr><td>Tu as</td><td>${perle(PER())}</td></tr><tr><td>Prix</td><td>−\u00a0${perle(p)}</td></tr><tr><td>Il te restera</td><td>${perle(r)}</td></tr></table>
    ${r < MISE[0] ? `<p><b>Garde ${MISE[0]}\u00a0perles</b> pour pouvoir jouer.</p>` : `<button class="b bo" data-k="pay-${k}">${SKI[k] ? 'Améliorer' : 'Acheter'}</button>`}<button class="b bi" data-k="atts">Retour</button>`);
}
function attPay(k) {
  const p = prix(k); if (!p || manque(p)) return attSheet(); const l = LV(k); perAdd(-p);
  if (SKI[k]) ls('lc_skl', JSON.stringify({ ...skO(), [k]: l + 1 })); else { malAdd(k, LOT); ls('lc_sans', ''); if (attEq().length < 2) attPut(k); } const h = $('.tch.per'); if (h) h.childNodes[1].textContent = fmt(PER());
  play('got', .9); vib([30, 30, 70]); attSheet(); burst(innerWidth / 2, innerHeight * .45, 24, 1); const c = $(`.mrow[data-a="${k}"]`); if (c) { c.scrollIntoView({ block: 'center' }); if (!REDUCE()) c.animate([{ scale: 1 }, { scale: 1.06 }, { scale: 1 }], { duration: 420, iterations: 2 }); }
}
const ACP = 500; // un accessoire choisi ; au hasard, c'est 300
function accVoir(r) {
  if (r && r[0] === 144) DECOR(6);
  if (!r) return; const X = r[4] || ACP, m = PER() < X ? `Il te manque ${fmt(X - PER())}\u00a0perles.` : PER() - X < MISE[0] ? `Garde ${MISE[0]}\u00a0perles pour pouvoir jouer.` : '';
  modal(`<div class="shc"><span class="rbig" style="height:110px;display:grid;place-items:center">${r[0] === 144 ? '<i class="salb"></i>' : objHTML(r)}</span><h2>${r[1]}</h2></div><table class="cpt"><tr><td>Tu as</td><td>${perle(PER())}</td></tr><tr><td>Prix</td><td>−\u00a0${perle(X)}</td></tr>${m ? '' : `<tr><td>Il te restera</td><td>${perle(PER() - X)}</td></tr>`}</table>${m ? `<p><b>${m}</b></p>` : `<button class="b bo" data-k="acc-${r[0]}">Acheter</button>`}<button class="b bi" data-k="close">Retour</button>`);
}
function accPay(id) {
  const r = RARE.find(x => x[0] === id); if (!r || hasRare(id) || manque(r[4] || ACP)) return; perAdd(-(r[4] || ACP)); ls('lc_rare', [...rares(), id].join(',')); closeModal(); if (id === 144) { ls('lc_salle', '1'); putPort(); play('rev5', .9); vib([40, 40, 120]); home(); burst(innerWidth / 2, innerHeight * .35, 50, 1.6); return; } ls('lc_look', wear(id)); play('got', .9); vib([30, 30, 70]); lookEdit().catch(() => {}); burst(innerWidth / 2, innerHeight * .35, 30, 1.2);
}
function accBuy() { // un accessoire au hasard
  const m = manque(300); if (m) { play('miss', .5); return refait(() => shopSheet(m)); } const r = winRare(); if (!r) return; perAdd(-300); const h = $('.tch.per'); if (h) h.childNodes[1].textContent = fmt(PER()); rareModal(r);
}
const krakMine = () => FISH.filter(f => cnt(ME(), f.k) && cnt(ME(), f.k) < SET), krakTo = () => targets(ME()).filter(t => krakMine().some(f => f.k !== t.k) && cnt(t.to, t.k) < SET);
const attLibre = k => k === 'krak' ? krakTo().length > 0 : k === 'net' ? !ME().filet : k === 'lamp' ? G.num.some(q => !(G.peek || {})[q]) : attTo(k).length > 0;
const attOk = k => !!G && (!G.train || G.lat) && !G.duel && !G.lock && ME()[k] > 0 && attLibre(k);
const attTo = k => G.players.filter(p => p.bot && (k === 'gull' ? total(p) >= 10 : k === 'crab' ? p.harp > 0 : k === 'spy' ? !p.vu : (G.vente || (G.deck.length && !G.players.some(q => q.bot && q.ink))) && !p.ink && p !== (G.vente ? G.seller : G.players[G.active])));
const attBtns = () => !G || (G.train && !G.lat) || nv() < 3 ? '' : `<span class="atks" id="atks">${G.eq.map(k => { const a = ATT[k], n = ME()[k]; return `<button class="hnow att ${attOk(k) ? '' : 'off'} ${k === 'net' && ME().filet ? 'mis' : ''}" data-k="att-${k}" aria-label="${a.n} : ${a.p}"><i class="im i-${a.i}"></i>${n > 1 || (G.vrai && n) ? `<b>${n}</b>` : ''}</button>`; }).join('')}</span>`;
const wt = ms => new Promise(r => setTimeout(r, ms / SPD)); // attente qui ne dépend pas de la pause de la partie
async function attNow(k) {
  if (!G || G.hold || $('#fx').firstChild || $('#modal').firstChild) return;
  if (!attOk(k)) { if (k === 'net' && ME().filet) toast('Ton filet est tendu'); else if (!ME()[k]) toast(G.vrai && attN(k) ? '3 fois par partie, pas plus' : 'Tu n’en as plus'); else if (k === 'ink' && G.players.some(p => p.bot && p.ink)) toast('Un seul aveuglé à la fois'); return; }
  const g = G, me = ME(), a = ATT[k], prev = PICK, h0 = HURRY, tg = a.self ? [] : attTo(k); let rel; G.hold = new Promise(r => { rel = r; }); PICK = null; HURRY = 1; play('ready', .8); vib(15);
  let c = 'h0'; if (!a.self) {
  $('#fx').innerHTML = `<div class="fx pickh pickj"><i class="im i-${a.i} pji"></i><h1>${a.t}</h1><p>${a.p}</p><div class="prs">${tg.map((p, i) => `<button data-k="h${i}" aria-label="${p.name}">${av(p.av, 84)}<b>${p.name}</b></button>`).join('')}</div><button class="b bi" data-k="back">Retour</button></div>`;
  do { c = await ask(); if (G !== g) return; } while (c !== 'back' && !/^h\d+$/.test(c));
  $('#fx').innerHTML = ''; }
  if (c !== 'back') { const p = tg[+c.slice(1)]; const av0 = me[k]; me[k]--; await ({ gull: gullTo, ink: inkTo, crab: crabTo, spy: spyTo, net: netUp, lamp: lampOn, krak: krakOn })[k](p); if (g.vrai && me[k] < av0) malAdd(k, -1); if (G !== g) return; }
  HURRY = h0; G.hold = null; PICK = prev; rel(); freshSteal();
  if (G.myt && PICK) { const r = PICK; PICK = null; r('refresh'); }
}
async function gullTo(p) {
  const g = G, me = ME(), v = Math.min(50, total(p)), w = document.createElement('div'); w.id = 'gullw'; w.className = 'mine'; w.innerHTML = '<div class="gg"><i class="i-gull"></i></div>'; document.body.appendChild(w);
  const b = w.firstChild, im = b.firstChild, s = seatEl(p).getBoundingClientRect(), m = seatEl(me).getBoundingClientRect(), tx = s.left + s.width / 2, ty = s.top + s.height * .5, x0 = m.left + 30, y0 = m.top, T = (x, y, z = 1, r = 0) => ({ transform: `translate(${x}px,${y}px) scale(${z}) rotate(${r}deg)` });
  const go = (k, d) => { b.animate(k, { duration: d / SPD, easing: 'cubic-bezier(.4,.1,.5,.95)', fill: 'forwards' }); return wt(d); };
  play('gull1', .7); vib(20); await go([T(x0 - 140, y0 + 60, .7), T(innerWidth * .25, (y0 + ty) / 2, 1), T(tx, ty, .9, 18)], 900); if (G !== g) return w.remove();
  if (!g.guid && Math.random() < .5) { // il la voit venir
    play('flip'); play('gull2', .7, 1.25); vib([40, 20, 40]); bump(p); floatTxt(seatEl(p).querySelector('.nm') || seatEl(p), 'Ouste\u00a0!', 'pos'); im.style.scale = '-1 1'; toast(`${p.name} a chassé ta mouette\u00a0!`);
    await go([T(tx, ty, .9, -20), T(innerWidth * .5, ty - 60, .9, 60), T(innerWidth + 160, ty - 220, .8, 120)], 800); w.remove(); if (G === g) await wt(250); return;
  }
  const got = mkB(v), c = document.createElement('div'); c.className = 'swag'; c.innerHTML = bill(got[0]); b.appendChild(c); play('gull2', .8, 1.1); play('bills'); vib([50, 30, 50]); im.style.scale = '-1 1';
  p.bills = spend(p.bills, v); p.vis = p.bills.length; setPurse(p, 0); floatTxt(seatEl(p), '−' + v, 'neg'); if (G.mx) G.mx[p.id] = Math.min(G.mx[p.id], total(p));
  const e = $('#money-me').getBoundingClientRect(); await go([T(tx, ty, .9), T(innerWidth * .4, (y0 + ty) / 2, 1.05), T(e.left, e.top, .8)], 850); if (G !== g) return w.remove();
  c.remove(); me.bills.push(...got); G.live = null; if (G.snap) G.snap.me = [...me.bills]; const o = $('#money-me'); o.textContent = fmt(total(me)); o.classList.add('tick', 'up2'); glints(o, 8); play('got', .7); vib([30, 30, 60]); floatTxt(o, '+' + v, 'pos');
  im.style.scale = '1 1'; b.animate([T(e.left, e.top, .8), T(innerWidth + 160, e.top - 260, .8)], { duration: 600 / SPD, easing: 'ease-in', fill: 'forwards' }); setTimeout(() => w.remove(), 650 / SPD); await wt(450);
}
const icone = (n, z = 74) => `<i class="im i-${n}" style="width:${z}px;height:${z}px"></i>`;
async function crabTo(p) {
  const g = G, me = ME(); play('flip', .8); vib(20); await flyEl(icone('crabe'), seatEl(me), seatEl(p), { dur: 620, end: 1 }); if (G !== g) return;
  play('hit', .7, 1.2); vib([50, 30, 50]); bump(p); p.harp--; floatTxt(seatEl(p).querySelector('.nm') || seatEl(p), 'Aïe\u00a0!', 'neg'); await wt(200); await flyEl(icone('iharp', 60), seatEl(p), $('#hnow') || seatEl(me), { dur: 560, end: .7 }); if (G !== g) return;
  me.harp++; freshSteal(); play('got', .8); vib([30, 30, 60]); const h = $('#hnow'); if (h) { glints(h, 8); floatTxt(h, '+1', 'pos'); } await wt(350);
}
async function spyTo(p) {
  const g = G; play('flip', .8); vib(20); await flyEl(icone('lvue'), seatEl(ME()), seatEl(p), { dur: 560, end: 1 }); if (G !== g) return;
  p.vu = 1; setPurse(p, 0); play('got', .8, 1.2); bump(p); const e = document.querySelector(`[id="money-${p.id}"]`); if (e) glints(e, 8); await wt(600);
}
async function netUp() { const g = G; play('flip', .8); vib(20); await flyEl(icone('filet', 96), $('#atks') || seatEl(ME()), $('#hand') || seatEl(ME()), { dur: 520, end: 1.3 }); if (G !== g) return; ME().filet = 1; play('card', .9, .8); vib([30, 30, 60]); const h = $('#hand'); if (h) glints(h, 10); await wt(250); toast2('Ton filet est tendu\u00a0!'); }
const toast2 = t => setTimeout(() => toast(t, 'gold'), 60); // après la fin de la pause
async function krakOn() { // une des leurs contre une des miennes
  const g = G, me = ME(), pick = async (h, l) => { $('#fx').innerHTML = `<div class="fx pickh"><i class="im i-bt0" style="width:92px;height:92px;z-index:2"></i><h1>${h}</h1><div class="prs">${l.map((t, i) => `<button data-k="h${i}" aria-label="${F[t.k].n}">${hsCard(t.k, l.length > 6 ? 70 : 88)}${t.to ? av(t.to.av, 32) : ''}</button>`).join('')}</div><button class="b bi" data-k="back">Retour</button></div>`; let c; do { c = await ask(); if (G !== g) return null; } while (c !== 'back' && !/^h\d+$/.test(c)); $('#fx').innerHTML = ''; return c === 'back' ? null : l[+c.slice(1)]; };
  for (;;) {
    const a = await pick('Tu veux laquelle\u00a0?', krakTo().sort((x, y) => cnt(me, y.k) - cnt(me, x.k) || F[y.k].v - F[x.k].v)); if (G !== g) return; if (!a) { me.krak++; return; }
    const b = await pick('Tu donnes laquelle\u00a0?', krakMine().filter(f => f.k !== a.k).map(f => ({ k: f.k })).sort((x, y) => F[x.k].v - F[y.k].v)); if (G !== g) return; if (!b) continue;
    play('horn', .7, .8); vib([60, 40, 60]); shakeAll(5); take(a.to, a.k); take(me, b.k); await Promise.all([flowCard(a.k, seatEl(a.to), seatEl(me)), flowCard(b.k, seatEl(me), seatEl(a.to))]); if (G !== g) return;
    give(a.to, b.k); give(me, a.k); const m = seatEl(a.to); if (m) m.querySelector('.minis').innerHTML = minisHTML(a.to); bump(me); bump(a.to); freshHand(); return;
  }
}
const lampOn = () => voirCaisses(3, '<i class="ai i-lampe" style="width:92px;height:92px"></i>');
async function voirCaisses(nb, ico) {
  const g = G; g.peek = g.peek || {}; const l = shuffle(g.num.filter(q => !g.peek[q])).slice(0, nb).sort((a, b) => a - b), w = Math.round(Math.min(104, innerWidth * .27)); l.forEach(q => { g.peek[q] = 1; });
  $('#fx').innerHTML = `<div class="fx gfx awx">${ico}<h1>${l.length > 1 ? 'Dans ces caisses' : 'Dans cette caisse'}</h1><div class="pk3">${l.map((q, i) => `<span style="animation-delay:${.15 + i * .2}s"><b>n°\u00a0${q}</b>${hsCard(g.deck[g.num.indexOf(q)], w)}</span>`).join('')}</div><p>Tu ${l.length > 1 ? 'les' : 'la'} reverras au moment d’ouvrir.</p><button class="b bo" data-k="vu" style="width:min(78vw,320px)">Compris</button></div>`;
  play('rev3', .8); vib(20); let c; do { c = await ask(); if (G !== g) return; } while (c !== 'vu'); $('#fx').innerHTML = '';
}
async function inkTo(p) {
  const g = G, w = document.createElement('div'); w.id = 'gullw'; w.className = 'mine'; w.innerHTML = '<i class="im i-poulpe plp"></i>'; document.body.appendChild(w); const o = w.firstChild;
  play('flip', .8); vib(20); o.animate([{ transform: 'translateY(130%)' }, { transform: 'translateY(-8%)', offset: .4 }, { transform: 'none', offset: .5 }, { transform: 'scale(1.12,.84) translateY(9%)', offset: .78 }, { transform: 'scale(.9,1.14) translateY(-6%)', offset: .9 }, { transform: 'none' }], { duration: 900 / SPD, fill: 'forwards', easing: 'ease-out' }); await wt(800); if (G !== g) return w.remove();
  play('shoot', .8); await flyEl('<i class="im i-encre" style="width:74px;height:68px"></i>', o, seatEl(p), { dur: 480, end: 1.1 }); if (G !== g) return w.remove();
  p.ink = 1; if (G.mx) G.mx[p.id] = 0; const s = seatEl(p); if (s && !s.querySelector('.inkv')) s.insertAdjacentHTML('beforeend', INKV + INKT); play('hit', .8, .8); vib([60, 30, 40]); bump(p);
  o.animate([{ transform: 'none' }, { transform: 'translateY(130%)' }], { duration: 300 / SPD, delay: 250 / SPD, fill: 'forwards', easing: 'ease-in' }); await wt(800); w.remove();
}
const INKV = '<i class="im i-encre inkv"></i>', INKT = '<b class="inkt">Aveuglé</b>';
// un adversaire m'envoie son poulpe : l'encre cache les boutons, on la frotte du doigt
function inkMe(p) {
  const a = document.querySelector('#panel .offer'), z = $('#panel'); if (!a || !z || $('#inkw')) return; G.inkB = 0; const r = z.getBoundingClientRect(), y0 = a.getBoundingClientRect().top - 10, h = r.bottom - y0 + 6, d = document.createElement('div'); d.id = 'inkw'; d.style.cssText = `left:${r.left}px;top:${y0}px;width:${r.width}px;height:${h}px`;
  d.innerHTML = [[.2, .3], [.52, .22], [.82, .32], [.28, .76], [.72, .74]].map(([x, y], i) => `<i class="im i-encre" style="left:${x * 100}%;top:${y * 100}%;rotate:${i * 71}deg;animation-delay:${i * .05}s"></i>`).join('') + `<b>Frotte\u00a0!</b>`; document.body.appendChild(d); play('hit', .8, .7); vib([80, 40, 80]); emo(p, EMO.win, 300);
  const end = () => { if (d.isConnected) { d.classList.add('bye'); setTimeout(() => d.remove(), 250); } }, rub = e => { for (const i of d.querySelectorAll('i:not(.off)')) { const q = i.getBoundingClientRect(); if (Math.hypot(e.clientX - q.left - q.width / 2, e.clientY - q.top - q.height / 2) < q.width * .5) { i.classList.add('off'); play('card', .5, 1.2, { gap: 40 }); vib(10); } } if (!d.querySelector('i:not(.off)')) end(); };
  d.onpointerdown = d.onpointermove = rub; setTimeout(end, 3200 / SPD);
}

async function harpoon(att, def, k) { G.lock = 1; try { return await harpoon1(att, def, k); } finally { if (G) G.lock = 0; freshSteal(); } }
async function harpoon1(att, def, k) {
  const me = ME(); att.harp--; let hit, bloque = 0, lost = false;
  if (att === me || def === me) HURRY = .9;
  if (att === me) { hit = await doThrow(def, k); }
  else if (def === me) {
    G.hitMe = 1; G.hitN = (G.hitN || 0) + 1;
    draw(whoHTML(att, `${att.name} te harponne\u00a0!`) + cardHTML(k, true)); play('alarm', .7); vib([60, 40, 60]); await sleep(900); if (!G) return;
    play('shoot', .8); await flyEl('<i class="im i-iharp" style="width:64px;height:64px"></i>', seatEl(att), $('#pcard'), { dur: 480, end: 1 }); if (!G) return;
    if (me.filet) { me.filet = 0; bloque = 1; freshSteal(); await flyEl(icone('filet', 110), $('#atks') || seatEl(me), $('#pcard'), { dur: 320, end: 1.2 }); if (!G) return; }
    hit = !bloque && Math.random() < AIM[F[k].r].b; play(hit ? 'hit' : 'miss'); vib(hit ? [80, 40, 80] : 30); await sleep(250);
  } else { draw(whoHTML(att, `${att.name} harponne ${def.name}\u00a0!`) + cardHTML(k, true)); play('shoot', .6); await sleep(1000); await flyEl('<i class="im i-iharp" style="width:54px;height:54px"></i>', seatEl(att), $('#pcard'), { dur: 520, end: 1 }); hit = Math.random() < AIM[F[k].r].b + .15 * (G.lv || 0); await sleep(250); }
  if (!G) return;
  const head = whoHTML(att, `${att === me ? 'Tu harponnes' : att.name + ' harponne'} ${F[k].n} ${def === me ? 'chez toi' : 'de ' + def.name}`);
  if (!hit) return say(`${head}${def === me ? cardHTML(k, true).replace(`i-${k}"`, `i-${k} mo1"`) : ''}<p class="res ${def === me ? 'good' : ''}" style="text-align:center">${def === me ? bloque ? 'Ton filet l’a bloqué\u00a0!' : 'Raté\u00a0! Tu la gardes.' : lost ? 'Elle s’est échappée\u00a0!' : 'Raté\u00a0!'}</p>${center('')}`, att === me || def === me ? 1500 : 1600);
  draw(`${head}${cardHTML(k, true)}<p class="res ${att === me ? 'good' : def === me ? 'badc' : ''}" style="text-align:center">Touché\u00a0!</p>`); mood(2); await sleep(att === me || def === me ? 650 : 950); if (!G) return;
  await flowCard(k, seatEl(def), seatEl(att)); take(def, k); give(att, k); bump(att); bump(def);
  return say(`${head}${att === me || def === me ? cardHTML(k, true).replace(`i-${k}"`, `i-${k} mo${att === me ? 1 : 3}"`) : ''}${center(`La carte va ${att === me ? 'dans ta main' : 'chez ' + att.name}.`)}`, att === me || def === me ? 1200 : 1500);
}

async function myTurn() {
  const me = ME(), g = G;
  if (!G.train && nv() > 3 && G.deck.length < N0() - 2) if (G.eq.length) await tip('attaques', 'Tes attaques', G.eq.map(k => `<b>${ATT[k].n}</b>\u00a0: ${ATT[k].p[0].toLowerCase() + ATT[k].p.slice(1)}`).join('<br>')); if (G !== g) return;
  for (;;) {
    const tr = trades(me), open = G.deck.length; if (!open && !tr.length) return;
    draw(`${whoHTML(me, 'À toi\u00a0!')}
      ${open ? `<button class="b bo" data-k="draw" style="min-height:84px;font-size:1.85rem">Ouvrir une caisse</button>` : ''}
      ${tr.length ? `<div class="atk one"><button class="b bi" data-k="deal">Marchander</button></div>` : ''}
      ${open ? '' : '<button class="link" data-k="pass" style="color:#FFD94A;text-shadow:var(--ts)">Passer mon tour</button>'}`);
    G.myt = 1; const k = await ask(); if (G !== g) return; G.myt = 0;
    if (k === 'draw') return drawCard(me);
    if (k === 'pass') return;
    if (k === 'deal') {
      G.lock = 1; draw(`<h2 style="text-align:center">Quelle carte\u00a0?</h2><div class="list" style="max-height:44vh;overflow-y:auto">${tr.map((t, i) => `<button class="opt" data-k="t${i}"><span class="f">${fishArt(t.k, true)}</span><span>${F[t.k].n} de ${t.to.name}</span></button>`).join('')}</div><button class="b bi" data-k="back" style="min-height:48px;font-size:1.05rem">Retour</button>`, 'nohand');
      const d = await ask(); if (G !== g) return; G.lock = 0; if (/^t\d+$/.test(d)) { const t = tr[+d.slice(1)]; return trade(me, t.to, t.k, t.n); }
    }
  }
}

// ---------- ouverture d'une carte (paquet à déchirer)
// ---------- grande entrée (Bars, Thon) : noir, corne de brume, puis des indices un par un. Toucher passe à l'indice suivant.
async function walkout(k) {
  const f = F[k], r = f.r, box = $('#fxo'); if (!box) return;
  const w = document.createElement('div'); w.className = 'wk'; w.innerHTML = `<div class="wkbeam a"></div><div class="wkbeam bb"></div><div class="wksun r${r}" id="wks"></div><div class="wkf" id="wkf"><i class="im i-${k}"></i></div><div class="wkfloor"></div><div class="wkt" id="wkt"></div><div class="wkv" id="wkv"></div>`; box.appendChild(w);
  let skip = null; const t0 = performance.now(), tap = () => performance.now() - t0 > 900; w.onpointerdown = () => { if (skip && tap()) skip(); }; const wait = ms => Promise.race([sleep(ms), new Promise(o => { skip = o; })]);
  const alive = () => G && w.isConnected, txt = t => { const e = $('#wkt'); e.textContent = t; if (!REDUCE()) e.animate([{ transform: 'scale(1.5)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 240, easing: 'ease-out' }); };
  // 1. le noir et la corne
  play('blow', .7); vib([20, 60, 20]); await wait(420); if (!alive()) return;
  w.classList.add('lit'); play('entree', .95); txt('Une grosse prise\u00a0!'); vib([60, 50, 120]); await wait(1150); if (!alive()) return;
  // 2. sa valeur : elle s'arrête à 700… ou pas
  const v = $('#wkv'); txt('Elle vaut…'); let cut = false; w.onpointerdown = () => { if (!tap()) return; cut = true; if (skip) skip(); };
  for (let i = 1; i <= 14 && !cut; i++) { v.textContent = fmt(i * 50); play('bid2', .35, .9 + i * .05, { gap: 30 }); await sleep(26 + i * 7); if (!alive()) return; }
  v.textContent = '700'; v.classList.add('hold'); cut = false; for (let i = 0; i < 3 && !cut; i++) { sBeat(.4 + i * .3); vib(20 + i * 15); await wait(400); if (!alive()) return; }
  v.classList.remove('hold');
  if (r === 5) { txt('Et ce n’est pas fini\u2026'); cut = false; w.classList.add('quake'); for (let i = 1; i <= 16 && !cut; i++) { v.textContent = fmt(700 + i * 50); play('bid2', .45, 1.5 + i * .05, { gap: 25 }); vib(10); await sleep(42); if (!alive()) return; } v.textContent = fmt(f.v); w.classList.remove('quake'); }
  else v.textContent = fmt(f.v);
  v.classList.add('done', 'r' + r); play('glow' + r, 1); await wait(450); if (!alive()) return;
  // 3. son décor, 4. sa silhouette
  w.onpointerdown = () => { if (skip) skip(); };
  txt(''); $('#wks').classList.add('on'); play('rise', .8); await wait(420); if (!alive()) return;
  $('#wkf').classList.add('up'); txt('Mais qui est là\u00a0?'); play('susp', .95); vib([15, 80, 25, 80, 40]); await wait(1150); if (!alive()) return;
  // 5. la lumière
  const fl = document.createElement('div'); fl.className = 'flash'; w.appendChild(fl); $('#wkf').classList.add('show'); w.classList.add('end'); $('#wkt').textContent = f.n; $('#wkt').classList.add('nm'); sReveal(r); spray(r, false); vib(r === 5 ? [40, 40, 80, 40, 120] : [30, 30, 60]);
  await wait(r === 5 ? 1500 : 1100);
}
// ---------- ouverture d'une caisse : elle tombe sur le quai, on la frappe, elle éclate, la carte jaillit
const GCOL = ['#FFF1C4', '#DCE8F4', '#4BE38C', '#FF9B4A', '#B983FF', '#FFD23C'];
function kfx(cv) { // éclats de bois, glace, étincelles et poussière sur un seul calque
  const D = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight, c = cv.getContext('2d'); cv.width = W * D; cv.height = H * D; c.scale(D, D); let P = [], last = 0, on = false; const off = REDUCE();
  const step = t => { if (!cv.isConnected) return; const dt = last ? Math.min(.12, (t - last) / 1000) * SPD : .016; last = t; c.clearRect(0, 0, W, H); P = P.filter(p => (p.t += dt) < p.l);
    for (const p of P) { p.vy += p.g * dt; p.vx *= 1 - p.d * dt; p.vy *= 1 - p.d * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.w * dt; if (p.fl && p.y > p.fl && p.vy > 0) { p.y = p.fl; p.vy *= -.38; p.vx *= .6; p.w *= .5; } const u = p.t / p.l, a = u < .7 ? 1 : (1 - u) / .3; c.save(); c.translate(p.x, p.y);
      if (p.k === 'dust') { const z = p.z * (.5 + 1.3 * u), g = c.createRadialGradient(0, 0, 0, 0, 0, z); c.globalAlpha = (1 - u) * .5; g.addColorStop(0, '#F3DFBD'); g.addColorStop(1, 'rgba(243,223,189,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, z, 0, 7); c.fill(); }
      else if (p.k === 'spark') { c.globalCompositeOperation = 'lighter'; c.globalAlpha = a; const z = p.z * (1 - u * .5), g = c.createRadialGradient(0, 0, 0, 0, 0, z * 2.4); g.addColorStop(0, '#fff'); g.addColorStop(.25, p.c); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, z * 2.4, 0, 7); c.fill(); }
      else { c.rotate(p.r); c.globalAlpha = a; const h = p.k === 'wood' ? p.z * .34 : p.z * .8, sq = p.k === 'conf' ? Math.abs(Math.cos(p.r * 3)) : 1; c.scale(1, sq || .05); c.fillStyle = p.c; c.strokeStyle = p.k === 'ice' ? '#7FB4E0' : '#0B1B45'; c.lineWidth = p.k === 'conf' ? 0 : 2; c.beginPath(); c.rect(-p.z / 2, -h / 2, p.z, h); c.fill(); if (p.k !== 'conf') { c.stroke(); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-p.z / 2 + 1.5, -h / 2 + 1.5, p.z - 3, h * .26); } }
      c.restore(); }
    if (P.length) requestAnimationFrame(step); else { on = false; last = 0; } };
  return (k, n, x, y, o = {}) => { if (off) return; const { v = 300, up = 0, sp = 6.283, dir = -1.571, g = 900, l = .9, z = 14, c: col = ['#fff'], d = 0, fl = 0, sx = 0 } = o;
    for (let i = 0; i < n; i++) { const a = dir + (Math.random() - .5) * sp, s = v * (.35 + Math.random() * .75); P.push({ k, x: x + (Math.random() - .5) * sx, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - up * Math.random(), g, d, fl, r: Math.random() * 6, w: (Math.random() - .5) * 16, z: z * (.6 + Math.random() * .8), l: l * (.6 + Math.random() * .7), t: 0, c: col[Math.floor(Math.random() * col.length)] }); }
    if (!on) { on = true; last = 0; requestAnimationFrame(step); } };
}
async function reveal(p, k, opt = {}) {
  const me = ME(), mine = p === me, f = F[k], r = f.r, nac = opt.nac !== undefined ? opt.nac : mine && !G.train && albLv(alb()[k]) === 3, big = mine && r >= 4 && !ls('lc_wk' + r), fast = REDUCE(); if (big) ls('lc_wk' + r, '1');
  $('#fx').innerHTML = `<div class="fx kx" id="fxo" style="--gc:${GCOL[0]}"><div class="kray" id="kray"></div><div class="who2 kwho">${av(p.av, 40)}<span>${opt.title || (mine ? (opt.num ? `Caisse n°\u00a0${opt.num}` : 'Ta caisse') : p.name + (opt.num ? ` ouvre la ${opt.num}` : ' ouvre une caisse'))}</span></div>
    <div class="kbeam" id="kbeam"></div><div class="kshd"></div><button class="kcr" id="kcr" data-k="hit" aria-label="Frapper la caisse"><span class="kbox" id="kbox"><i class="im i-corps"></i><i class="kleak"></i><i class="im klid i-couv"></i>${numHTML(opt.num)}</span></button>
    <div class="stagebox kstage" id="sbox"><div class="kring" id="kring"></div><div class="rays r${r}" id="rays"></div><div class="cardwrap" id="cw" style="opacity:0">${hsCard(k, 220, '', nac)}<div class="cback g${Math.min(r, big ? 3 : 5)}"><div class="plogo"><i class="im i-logo-s"></i></div></div></div></div>
    <canvas class="kcv" id="kcv"></canvas><div id="fxbot" class="kbot"></div></div>`;
  const o = $('#fxo'), box = $('#kbox'), cr = $('#kcr'), P = kfx($('#kcv')), alive = () => G && o.isConnected, q = s => o.querySelector(s);
  const at = () => { const w = cr.offsetWidth, h = cr.offsetHeight, x = cr.offsetLeft, y = cr.offsetTop - h / 2; return { x, top: y + h * .3, mid: y + h * .6, bot: y + h * .97, w }; }; // position au repos, même en pleine chute
  const an = (e, K, ms, ease = 'ease-out', fill = 'none') => e && !fast ? e.animate(K, { duration: ms / SPD, easing: ease, fill }) : null;
  const quake = (a, ms = 260) => an(o, [{ transform: 'none' }, { transform: `translate(${a}px,${-a}px)` }, { transform: `translate(${-a}px,${a * .6}px)` }, { transform: `translate(${a * .5}px,${a * .4}px)` }, { transform: 'none' }], ms);
  const WOOD = ['#C98243', '#E0A05A', '#9C5C28'];
  // 1. la caisse tombe du ciel
  if (!fast) { an(cr, [{ transform: 'translateY(-105vh) rotate(-9deg)' }, { transform: 'translateY(0) rotate(0)' }], mine ? 430 : 330, 'cubic-bezier(.55,0,.95,.6)', 'backwards'); await sleep(mine ? 430 : 330); if (!alive()) return; }
  { const c = at(); play('crate', mine ? 1 : .5); vib(mine ? [45, 20, 20] : 12); quake(mine ? 7 : 3); P('dust', mine ? 16 : 8, c.x, c.bot - 8, { v: 260, sp: 1.1, dir: 0, g: -30, d: 3, l: .8, z: 34 }); P('dust', mine ? 16 : 8, c.x, c.bot - 8, { v: 260, sp: 1.1, dir: 3.14, g: -30, d: 3, l: .8, z: 34 }); an(box, [{ transform: 'scale(1.2,.72)' }, { transform: 'scale(.92,1.1)', offset: .4 }, { transform: 'scale(1.05,.96)', offset: .7 }, { transform: 'none' }], 420); }
  // 2. chaque coup fait monter la lumière d'un cran… ou fait tout éclater : rien ne le dit à l'avance
  const HINT = ['Ouvre-la\u00a0!', 'Que cache-t-elle\u00a0?', 'Ça brille…', 'Ça chauffe\u00a0!', 'Oh oh oh\u00a0!!', 'NON\u2026 SI\u00a0?!'], last = big ? 3 : Math.min(r, 2);
  const glow = g => { o.style.setProperty('--gc', GCOL[g]); o.style.setProperty('--g', g); o.className = 'fx kx kg' + g; };
  const hint = g => { if (mine) $('#fxbot').innerHTML = `<div class="hintg g${g}">${HINT[g]}</div>${g < 1 ? HAND : ''}<div class="swipe"><b></b></div>`; };
  const hit = g => { const c = at(), s = g % 2 ? 1 : -1, F_ = 1 + g * .16; an(box, [{ transform: 'none' }, { transform: `scale(${1 + .07 * F_},${1 - .13 * F_})`, offset: .14 }, { transform: `translateY(${-20 * F_}px) rotate(${s * 4 * F_}deg) scale(.95,1.08)`, offset: .46 }, { transform: 'scale(1.07,.92)', offset: .76 }, { transform: 'none' }], 380); quake(2 + g * 1.6, 220);
    an(q('.klid'), [{ transform: 'none' }, { transform: `translateY(${-9 - g * 5}px) rotate(${s * (1.5 + g)}deg)`, offset: .42 }, { transform: 'none' }], 380); P('wood', 4 + g * 3, c.x, c.top + 6, { v: 330, sp: 2.4, up: 120, g: 1300, l: .8, z: 20, c: WOOD, sx: c.w * .7, fl: c.bot + 14 }); P('spark', 6 + g * 6, c.x, c.top, { v: 320 + g * 30, sp: 2.2, g: 160, d: 1.4, l: .8, z: 5 + g, c: [GCOL[g], '#fff'], sx: c.w * .6 }); };
  // un doigt posé n'importe où suffit : toucher, glisser ou « couper » la corde, tout compte
  let dn = -1e9, go = null; o.addEventListener('pointerdown', () => { if (o.dataset.k !== 'hit') return; dn = performance.now(); if (go) { const f2 = go; go = null; PICK = null; f2(); } });
  const press = () => new Promise(res => { go = res; PICK = function h(k2) { if (k2 === 'hit' && performance.now() - dn > 900) { go = null; res(); } else PICK = h; }; });
  glow(0); hint(0); if (mine) o.dataset.k = 'hit';
  if (mine) await press(); else await sleep(120); if (!alive()) return;
  { const c = at(); play('knock', mine ? 1 : .5); vib(25); an(q('.krope'), [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-46px) scaleX(1.35) rotate(5deg)', opacity: 1, offset: .4 }, { transform: 'translateY(150px) scaleX(1.5) rotate(-14deg)', opacity: 0 }], 460, 'ease-in', 'forwards');  P('spark', 12, c.x, c.top + 24, { v: 260, g: 500, l: .5, z: 4, c: ['#FFD23C', '#fff'], sx: c.w * .5 }); }
  for (let g = 1; g <= last; g++) {
    glow(g); hit(g); play(g > 1 ? 'glow' + g : 'knock', mine ? 1 : .5); vib(18 + g * 9); hint(g);
    if (mine) { await sleep(190); await press(); } else await sleep(g === last ? 380 : 230);
    if (!alive()) return;
  }
  // 3. elle retient son souffle, puis éclate
  o.removeAttribute('data-k'); cr.removeAttribute('data-k'); $('#fxbot').innerHTML = ''; box.style.animation = 'none';
  an(box, [{ transform: 'none', filter: 'brightness(1)' }, { transform: 'scale(1.12,.7) translateY(12%)', filter: 'brightness(1.9)' }], mine ? 210 : 130, 'ease-in', 'forwards'); play('rise', mine ? .8 : .35, 1.3); await sleep(mine ? 210 : 130); if (!alive()) return;
  { const c = at(), big2 = mine ? 1 : .5; play('lid', mine ? 1 : .5, .85); vib(mine ? [70, 20, 40] : 20); quake(mine ? 11 : 4, 380); o.classList.add('kopen');
    an(q('.klid'), [{ transform: 'none' }, { transform: 'translate(24vw,-46vh) rotate(260deg) scale(1.35)', offset: .45 }, { transform: 'translate(52vw,38vh) rotate(620deg) scale(1.1)' }], 1000, 'cubic-bezier(.2,.6,.6,1)', 'forwards'); if (fast) q('.klid').style.opacity = 0;
    P('wood', 26 * big2, c.x, c.top + 20, { v: 760, sp: 2.6, up: 220, g: 1700, l: 1.3, z: 30, c: WOOD, sx: c.w * .5, fl: c.bot + 18 }); P('ice', 26 * big2, c.x, c.top + 10, { v: 680, sp: 1.9, up: 260, g: 1700, l: 1.4, z: 17, c: ['#F4FBFF', '#D3ECFF', '#BFE0FF'], sx: c.w * .5, fl: c.bot + 18 }); P('spark', 40 * big2, c.x, c.top, { v: 620, sp: 2.6, g: 240, d: 1.6, l: 1.1, z: 9, c: [GCOL[last], '#fff', GCOL[last]], sx: c.w * .4 }); P('dust', 18 * big2, c.x, c.mid, { v: 340, g: -40, d: 2.5, l: .9, z: 46 });
    an(box, [{ transform: 'scale(1.12,.7) translateY(12%)', filter: 'brightness(1.9)' }, { transform: 'scale(.92,1.16)', filter: 'brightness(1.2)', offset: .3 }, { transform: 'none', filter: 'brightness(1)', offset: .55 }, { transform: 'translateY(40px) scale(.94)', filter: 'brightness(.8)', opacity: 0 }], 950, 'ease-out', 'forwards'); const fl = document.createElement('div'); fl.className = 'kflash' + (mine ? '' : ' soft'); o.appendChild(fl); setTimeout(() => fl.remove(), 500 / SPD); }
  if (big) { await sleep(260); if (!alive()) return; await walkout(k); if (!alive()) return; const w = q('.wk'); glow(r); if (w) { w.style.transition = 'opacity .3s'; w.style.opacity = 0; setTimeout(() => w.remove(), 320); } }
  // 4. la carte jaillit en tournoyant
  const cw = $('#cw'), cd = cw.querySelector('.cd'), num = cw.querySelector('.tag b'), sil = !big && r > 1; num.textContent = '?'; if (sil) cd.classList.add('sil'); cw.style.opacity = 1; play('flip', mine ? 1 : .5);
  // la carte tournoie sans vraie 3D (Safari laisse sinon le dos visible) : on la pince en largeur et on change de face à chaque quart de tour
  const D = mine && !big ? 700 : mine ? 980 : 760, T0 = mine && big ? 1440 : 1080, N = 72, Kc = [], Kb = [], eo = u => 1 - (1 - u) ** 2.4;
  for (let i = 0; i <= N; i++) { const t = i / N, a = T0 * (1 - eo(t)), c = Math.cos(a / 57.2958), z = t < .62 ? .12 + 1.02 * eo(t / .62) : 1.14 - .14 * (t - .62) / .38, y = t < .62 ? 150 - 196 * eo(t / .62) : -46 * (1 - eo((t - .62) / .38)); Kc.push({ transform: `translateY(${y.toFixed(1)}px) scale(${(z * Math.max(.04, Math.abs(c))).toFixed(3)},${z.toFixed(3)})` }); Kb.push({ opacity: c < 0 ? 1 : 0, easing: 'steps(1,end)' }); }
  an(cw, Kc, D, 'linear', 'backwards'); an(cw.querySelector('.cback'), Kb, D, 'linear', 'backwards');
  await sleep(D); if (!alive()) return;
  if (sil) { an(cw, [{ transform: 'none' }, { transform: 'scale(.93)' }], 60); if (mine) { sBeat(.6); await sleep([0, 0, 120, 200, 280, 380][r]); if (!alive()) return; } cd.classList.remove('sil'); }
  $('#kcv').style.zIndex = 1;
  // 5. le choc : anneau, lumière, valeur qui défile
  { const b = cw.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2; if (!big) sReveal(r); spray(r, nac); $('#kring').classList.add('on'); if (r >= 3 || nac) $('#rays').classList.add('on'); quake([0, 3, 5, 8, 11, 14][r] * (mine ? 1 : .5), 340); an(cw, [{ transform: 'scale(1.2)' }, { transform: 'scale(.96)', offset: .5 }, { transform: 'none' }], 360);
    P('spark', [0, 6, 18, 30, 44, 70][r] * (mine ? 1 : .5), x, y, { v: 560, g: 200, d: 1.3, l: 1.1, z: 8, c: [GCOL[r], '#fff'] }); if (r >= 3) P('conf', r * 14 * (mine ? 1 : .5), x, y - 60, { v: 620, sp: 2.6, up: 260, g: 620, d: .9, l: 2.2, z: 12, c: [GCOL[r], '#fff', '#FF5D6E', '#4FA9EA', '#FFD23C'] });
    if (r >= 4 || nac) { const fl = document.createElement('div'); fl.className = 'flash'; o.appendChild(fl); } vib(r === 5 ? [40, 40, 80, 40, 120] : r === 1 ? 10 : r >= 3 ? [30, 30, 30] : 25); if (r === 5) o.classList.add('gold'); mood(r === 1 ? 3 : r >= 3 ? 1 : 0, '#cw'); }
  const steps = [0, 2, 6, 8, 10, 16][r]; for (let i = big ? steps : 1; i <= steps; i++) { num.textContent = Math.round(f.v * i / steps / 10) * 10; if (r > 1 && i % 2) play('bid2', .3, 1 + i * .05, { gap: 30 }); await sleep(40); if (!alive()) return; }
  num.textContent = f.v; cw.classList.add('kidle');
  const n = cnt(me, k), pips = !opt.title && (mine || n) ? `<div class="pips">${[0, 1, 2].map(i => `<i class="${i < n ? 'on' : i === n && mine ? 'new' : ''}"></i>`).join('')}</div>` : '';
  $('#fxbot').innerHTML = `<div class="revtxt"><div class="rarbig r${r}">${r === 1 ? f.n + '\u00a0!' : r === 5 ? 'LÉGENDAIRE\u00a0!' : RNAME[r] + '\u00a0!'}</div>${pips}</div>`;
  o.dataset.k = 'skip'; await Promise.race([ask(), sleep((mine && !big && !G.first ? [0, 750, 850, 950, 1050, 1250] : mine ? [0, 1100, 1400, 1700, 1800, 2100] : [0, 900, 1000, 1300, 1800, 2300])[r] + (opt.title ? 6e4 : 0))]); PICK = null; $('#fx').innerHTML = '';
}

async function drawCard(seller) {
  const n = G.deck.length, at = seller === ME() && n > 1 ? await pickCrate(n) : n - 1; if (!G) return;
  const k = G.deck.splice(at, 1)[0], num = G.num.splice(at, 1)[0]; G.open[num] = k; if (seller === ME() && F[k].r >= 4) ls('lc_luck', num); // mon dernier numéro chanceux
  let n2 = 1; if (G.rule === 'lots' && cnt(seller, k) < 2 && G.deck.includes(k) && Math.random() < .7) { const j = G.deck.indexOf(k), q = G.num.splice(j, 1)[0]; G.deck.splice(j, 1); G.open[q] = k; n2 = 2; }
  if (seller.bot) await botPop(seller, k, num); else { HURRY = 1; await reveal(seller, k, { num }); HURRY = .85; } if (!G) return;
  if (n2 > 1) { play('got', .7); await say(`<div class="tidebig">Deux d’un coup\u00a0!</div><div class="rlc two">${hsCard(k, 100)}${hsCard(k, 100)}</div>`, 1500); if (!G) return; }
  return auction(seller, k, n2);
}

// ---------- enchère
const BOT = [{"base": 0.09, "mine": 0.1, "fin": 0, "block": 0.12, "lateV": 0.3, "lx": 1.5, "spread": 0.3, "hi": 1, "low": 1, "res": 0, "harpP": 0.33, "harpHot": 0.6, "tradeP": 0.2, "dw": 0.55, "dn": 0.5, "dl": 0.7, "ds": 0.5}, {"base": 0.126, "mine": 0.021, "fin": 0, "block": 0.115, "lateV": 0.815, "lx": 0.926, "spread": 0.191, "hi": 0.933, "low": 0.693, "res": 0.277, "harpP": 0.156, "harpHot": 1, "tradeP": 0, "dw": 0.671, "dn": 0.881, "dl": 0.946, "ds": 0.28}];
const LEVEL = () => Math.min(1, [.3, .45, .6, .75, .9, 1][ILE()] + Math.min(.15, TRO() / 1000 * .15)); // plus l'île est loin, plus ils sont forts
const BP = p => { const t = G.lv ?? (G.lv = G.train ? .3 : LEVEL()), o = {}; for (const x in BOT[0]) o[x] = BOT[0][x] + (BOT[1][x] - BOT[0][x]) * t; return o; };
function value(p, k) {
  const f = F[k], m = cnt(p, k), others = Math.max(0, ...G.players.filter(q => q !== p).map(q => cnt(q, k))); if (complete(k)) return 0;
  const q = BP(p), t = G.lv, end = 1 - G.deck.length / N0();
  let v = f.v * q.base * (f.r >= 4 ? q.hi : q.low) + (m ? f.v * q.mine * m + (m > 1 ? f.v * q.fin : 0) : 0) + (others >= SET - 1 ? f.v * q.block : 0);
  if (p.bot && cnt(ME(), k) >= SET - 1) v += f.v * .1; // ils bloquent mes collections
  const st = { prudente: .9, flambeur: 1.1, maline: 1 }[p.style] || 1; return v * (1 + q.lateV * end ** q.lx) * (st + (1 - st) * t);
}
function botMax(p, k) {
  const q = BP(p), t = total(p);
  if (G.tide && !complete(k)) { const c = cnt(p, k), left = G.deck.length, top = Math.max(0, ...openFam().filter(f => cnt(p, f.k)).map(f => f.v)), rival = G.players.some(o => o !== p && cnt(o, k) === SET - 1);
    if (c === SET - 1 && (left <= 2 || F[k].r >= 3)) return t;
    if (!left && c && F[k].v >= top) return t;
    if (rival || c) return Math.max(Math.floor(t * (rival ? .65 : .5) * (.6 + .4 * F[k].r / 5) / 10) * 10, Math.min(t, Math.floor(value(p, k) / 10) * 10)); }
  let v = Math.floor(value(p, k) * (.95 + .05 * G.lv + Math.random() * q.spread) / 10) * 10; v = Math.min(v, Math.floor(t * (1 - q.res * (G.deck.length / N0())) / 10) * 10);
  if (v >= t) v = p.style === 'flambeur' && Math.random() < .3 * (1 - G.lv) ? t + 40 : t; return Math.max(0, v);
}
// un battement de cœur : le cadre gonfle, le bord de l'écran rougit
function beat(t, loud) {
  const pn = $('#panel'), ms = Math.min(640, 1000 - 560 * t) / SPD; if (loud) { sBeat(t); vib(t > .6 ? [18, 60, 26] : 16); }
  if (!pn || REDUCE()) return; const a = .008 + .03 * t, x = 3 * t;
  pn.animate([{ transform: 'none' }, { transform: `scale(${1 + a}) translateX(${-x}px)`, offset: .14 }, { transform: `scale(${1 - a * .25}) translateX(${x}px)`, offset: .3 }, { transform: `scale(${1 + a * .65}) translateX(${-x * .5}px)`, offset: .44 }, { transform: 'none' }], { duration: ms, easing: 'ease-out' });
  let v = $('#vig'); if (!v) { v = document.createElement('div'); v.id = 'vig'; document.body.appendChild(v); }
  v.animate([{ opacity: 0 }, { opacity: .85 * t, offset: .14 }, { opacity: .3 * t, offset: .3 }, { opacity: .6 * t, offset: .44 }, { opacity: 0 }], { duration: ms, easing: 'ease-out' });
}
async function auction(seller, k, n = 1) { G.vente = 1; G.seller = seller; G.pan = {}; G.lead = G.won = G.panNew = null; const g = G; try { return await auction1(seller, k, n); } finally { g.vente = 0; g.pan = null; g.lead = g.won = g.seller = g.mx = null; g.players.forEach(p => { if (p.bot && p !== seller) p.ink = 0; }); $('#inkw')?.remove(); } }
async function auction1(seller, k, n = 1) {
  const me = ME(), iSell = seller === me, fog = G.rule === 'brume' && !G.train, pool = [k, ...G.deck], mean = fn => sum(pool.map(fn)) / pool.length;
  const f = fog ? { v: mean(x => F[x].v), r: 3 } : { ...F[k], v: F[k].v * n }; // dans le brouillard, les acheteurs ne connaissent que la moyenne de ce qui reste
  const bmax = p => { const t = total(p); if (fog) return Math.max(0, Math.min(t, Math.floor(mean(x => value(p, x)) * (.7 + Math.random() * .7) / 10) * 10)); const m = botMax(p, k); return n > 1 && m < t ? Math.min(t, Math.floor(m * 1.8 / 10) * 10) : m; };
  const fin4 = !!G.tide, flash = (fin4 || (!iSell && f.r <= 2)) && !G.train && !calme(); // petits poissons des adversaires
  if (!iSell) await tip('bougie', 'Mise\u00a0!', '<b>3, 2, 1…</b> le dernier à avoir misé gagne. Si quelqu’un mise, ça repart à 3.'); if (!iSell && !G.first && !G.deb && !G.train) await tip('tete', 'Touche une tête', 'Tu vois <b>ses cartes et ses billets</b>. La bougie continue de brûler\u00a0!');
  // le port avance un billet de 10 à qui n'a plus rien : il y a toujours des acheteurs
  for (const p of G.players) if (p !== seller && total(p) < 10) { p.bills.push(10); if (p === me) toast('Le port t’avance 10', 'gold'); }
  const T = ms => ms * (flash ? 1.35 : G.deb ? 1.42 : calme() ? 1.7 : 1.17) / SPD; SALEK = fog && !iSell ? null : k;
  if (!G.players.some(p => p.bot && p !== seller && !p.ink)) G.players.forEach(p => { if (p.bot) p.ink = 0; }); // il reste toujours un acheteur
  const bots = shuffle(G.players.filter(p => p.bot && p !== seller && !p.ink)), opener = bots[0], rival = bots[1] || opener;
  const openA = Math.min(total(opener), Math.max(10, Math.round(f.v * .03 / 10) * 10));
  const maxes = Object.fromEntries(G.players.map(p => [p.id, p.bot && p !== seller ? bmax(p) : 0]));
  maxes[opener.id] = Math.max(openA, Math.min(total(opener), maxes[opener.id])); // celui qui ouvre ne bluffe jamais : la vente aboutit toujours
  maxes[rival.id] = Math.max(maxes[rival.id], Math.min(total(rival), openA + 10 * (1 + Math.floor(Math.random() * 3))));
  G.mx = maxes; if (G.first) { for (const x in maxes) maxes[x] = 0; const u = G.pas === 'keep' ? 40 : 70; maxes[opener.id] = iSell ? openA + u : openA; maxes[rival.id] = iSell ? openA + u + 10 : 0; }
  let off = 0, last = Date.now(), held = false, pal = 3, cire = () => 1; const clk = () => Date.now() - off; // horloge de la vente, qui sait s'arrêter ; pal : couleur en cours, 3 blanc, 2 orange, 1 rouge
  const scene = (st, el) => `<!----><div class="cscene ${st}"><i class="etal"></i><i class="gav"></i>${fog && !iSell ? `<div class="cardbtn">${fogCard(104, 'pcard')}</div>` : withX2(cardHTML(k, true).replace('id="pcard"', `id="pcard" data-live="${k}"`), n)}${candleHTML(st, cire(el))}</div>`;
  let wideT = 0; const live = () => { const e = $('#pcard'); if (e && wideT > performance.now()) e.classList.add('wide'); }; // le prix monte : les yeux s'écarquillent
  const jump = () => { wideT = performance.now() + 900; live(); setTimeout(() => { const e = $('#pcard'); if (e && performance.now() >= wideT - 30) e.classList.remove('wide'); }, 920); };
  const bar = (p, a, c, txt) => `<div class="offer ${c}">${p ? av(p.av, 50) : ''}<span>${txt}</span><b class="num">${fmt(a)}</b></div>`;
  const intro = (st, t) => draw(scene(st, 0) + bar(null, openA, '', t || 'Mise à prix') + '<div class="wait1"></div>', 'feu' + (flash ? ' vflash' : '')) || live();
  const V = flash ? ' vflash' : '';
  if (!flash) { intro('off', ''); await sleep(300); if (!G) return; }
  intro('lit', flash ? 'Vite\u00a0!' : ''); play('match'); vib(20); await sleep(flash ? 650 : 500); if (!G) return;

  last = Date.now();
  const top = {}, feed = [], t0 = clk();
  const small = f.r <= 2, safe = G.first ? T(iSell ? (G.pas === 'sell' ? 3800 : 2300) : 2600) : T(flash ? (f.r >= 3 ? 2100 : 1500) + Math.random() * 500 : 2700 + Math.random() * 1000), life0 = safe + (G.first ? T(iSell ? (G.pas === 'sell' ? 2200 : 1300) : 3400) : T(flash ? 900 + Math.random() * (f.r >= 3 ? 1500 : 900) : 1100 + Math.random() * 3000)); // durée tirée au sort, jamais montrée
  const mi = safe * (.48 + Math.random() * .14); // fin du blanc, vers le milieu
  const pas0 = (flash ? 720 : G.first ? 1050 : calme() ? 1150 : 950) / SPD; let pas = pas0, life = safe + 3 * pas, rel = 0; // trois temps ; chaque relance les raccourcit un peu
  const rouge = G.first ? (life - safe) * 1.3 : T(flash ? (f.r >= 3 ? 2400 : 1800) : 4100); // le plus long rouge possible : la bougie ne trahit pas l'instant de la fin
  cire = el => el < mi ? 1 - el / mi / 3 : el < safe ? 2 / 3 - (el - mi) / (safe - mi) / 3 : Math.max(0, (life - el) / (3 * pas)) / 3;
  let best = { a: 0, p: null }, since = t0, done = false, blown = null, vac = false, hot = false, cdi = '', nextBot = t0 + T((900 + Math.random() * 700) * (flash ? .7 : 1)), lastBeat = 0, wasLead = false;
  const bid = (p, a) => {
    if (done || a <= best.a || p === seller) return; if (p === me && nv() < 4 && a > total(me)) return void toast('Tu n’as pas assez');
    const prev = best.p; best = { a, p }; since = clk(); if (vac) { rel++; pas = Math.max(pas0 * .55, pas0 * .9 ** rel); life = since - t0 + 3 * pas; } top[p.id] = a; feed.unshift({ p, a }); (G.pan = G.pan || {})[p.id] = a; G.lead = G.panNew = p.id;
    if (G.first && p === me) { G.lb++; if (G.lb === 1) maxes[rival.id] = a + 10; else setTimeout(lessonSale, 60, 'lead'); }
    if (p === me) { sBid(); vib(15); } else { play('bid2', .8, 1 + Math.min(.6, a / 700)); if (prev === me) { sOut(); vib([40, 30, 40]);  } }
    paint(); jump(); if (prev === me) { const pn = $('#panel'); pn && pn.classList.add('outbid'); if (G.first) setTimeout(lessonSale, 60, 'out'); }
  };
  const blow = p => { if (done || !vac || best.p !== p || !p.puff || total(p) < best.a) return; p.puff--; blown = p; done = true; };
  const paint = () => {
    const lead = best.p, mine = cnt(me, k), mineLead = lead === me;
    const preview = mineLead ? best.a : best.a + 10, pp = bestPay(me.bills, preview);
    const risk = iSell || G.first || pp ? '' : `<p class="loss1 bluff">Bluff\u00a0! Tu n’as que ${fmt(total(me))}</p>`;
    if (mineLead && !wasLead) { play('lead', .8, 1, { delay: .08 }); }
    wasLead = mineLead;
    const st = mineLead ? 'win' : top[me.id] ? 'lose' : '';
    draw(`${scene(vac ? 'vac' : 'on', clk() - t0)}${bar(lead, best.a, st, mineLead ? 'Tu mènes' : st ? 'Surenchéri\u00a0!' : lead.name)}
      ${iSell ? `<div class="wait1"><b>${vac ? 'Elle va s’éteindre\u00a0!' : 'Ta carte est en vente'}</b></div>` : mineLead ? (vac && me.puff && pp ? `<button class="b bblow" data-k="blow">${PUFF}<span>Souffler\u00a0!<small>${me.puff > 1 ? `encore ${me.puff}\u00a0fois` : '1 fois par partie'}</small></span></button>` : `<div class="wait1"><b>${vac ? 'Elle va s’éteindre\u00a0!' : ''}</b></div>`) + risk
        : `<div class="two2">${[10, 50].map(v => `<button class="b bo" data-k="b${v}" ${nv() < 4 && best.a + v > total(me) ? 'disabled' : ''}>+${v}</button>`).join('')}</div>${risk}`}`, 'feu' + V + (mineLead ? ' lead' : '') + (vac ? ' dying' : ''));
    live(); if (vac && mineLead && !iSell && me.puff && pp && !G.first && !ls('lc_tip3_souffle') && !$('#modal').firstChild) { ls('lc_tip3_souffle', '1'); setTimeout(() => { if (G && !done && $('#panel .bblow')) spot('#panel .bblow', 'Souffle\u00a0!', 'Éteins la bougie\u00a0: tu gagnes tout de suite. <b>Une seule fois par partie\u00a0!</b>', { tap: 1, force: 1 }); else ls('lc_tip3_souffle', ''); }, 30); }
    PICK = key => { if (key === 'b10') bid(me, best.a + 10); else if (key === 'b50') bid(me, best.a + 50); else if (key === 'b100') bid(me, best.a + 100); else if (key === 'blow') blow(me); else paint(); };
  };
  bid(opener, openA); if (G.first && !(iSell && G.pas === 'keep')) lessonSale(iSell ? 'mine' : 'bid');
  await new Promise(res => {
    const iv = setInterval(() => {
      if (!G) { done = true; clearInterval(iv); return res(); }
      const real = Date.now(), gap = real - last, stop = document.hidden || !!G.hold || !!$('#modal').firstChild; last = real;
      if (stop || gap > 1200) { off += gap; held = true; if (stop) return; }
      if (held) { held = false; paint(); }
      if (G.first && !iSell && best.p !== me) off += gap; // la bougie attend la première mise
      const now = clk(), el = now - t0;
      if (done || el >= life) { done = true; clearInterval(iv); PICK = null; return res(); }
{ const c = $('#candle'); if (c) c.style.setProperty('--w', cire(el).toFixed(3)); if (pal === 3 && el >= mi) { pal = 2; play('flick', .55, 1.15); vib(15); if (c) c.classList.add('pas'); } }
      if (vac) { const q = Math.max(1, Math.min(3, Math.ceil((life - el) / pas))), sc = document.querySelector('.cscene'), id = q + '-' + rel; let e = $('#cd3'); if (sc && (!e || e.dataset.i !== id)) { const neuf = cdi !== id; if (e) e.remove(); e = document.createElement('b'); e.id = 'cd3'; e.className = 'n' + q; e.dataset.i = id; e.textContent = q; e.style.setProperty('--cs', pas + 'ms'); e.style.animationDelay = -Math.max(0, q * pas - (life - el)) + 'ms'; sc.appendChild(e); if (neuf) { cdi = id; play('knock', .55, 1.25 - q * .12, { gap: 0 }); vib(q === 1 ? [30, 30, 30] : 22); } } }
      if (!vac && el >= safe) { vac = true; pal = 1; play('flick'); vib(30); paint(); if (G.first) { if (iSell) { if (G.pas === 'sell') setTimeout(lessonSale, 250 / SPD, 'vac'); } else if (best.p === me) setTimeout(lessonSale, 60, 'souffle'); } }
      const ten = el < safe * .55 ? 0 : el < safe ? .22 * (el - safe * .55) / (safe * .45) : Math.min(1, .3 + .7 * (el - safe) / T(7500)); // tension : monte avec le temps, sans trahir la fin
      if (ten > 0 && now - lastBeat > T(1050 - 640 * ten)) { lastBeat = now; beat(ten, vac && !iSell); }
      const lead = best.p;
      // un adversaire qui mène peut souffler la bougie sur une belle carte
      if (vac && !G.first && lead.bot && lead.puff && f.r >= 3 && now - since > T(1100) && Math.random() < .022) { blow(lead); return; }
      if (G.inkB && !vac && !flash && !iSell && !G.train && !calme() && f.r >= 3 && top[me.id] && !lead.ink && lead !== me && Math.random() < .04) inkMe(lead);
      if (now >= nextBot) {
        nextBot = now + T(G.first && iSell ? 520 + Math.random() * 360 : (vac ? 450 + Math.random() * 950 : 600 + Math.random() * 1300) * (flash ? .7 : 1));
        if (vac && !hot && !G.first && Math.random() < .5) { hot = true; const h = rnd(bots); if (!h.ink) maxes[h.id] = Math.max(maxes[h.id], Math.min(total(h), best.a + 10 + Math.floor(Math.random() * 3) * 10)); } // coup de chaud
        const want = vac && rel && !G.first && Math.random() > .72 ** rel ? [] : bots.filter(p => p !== lead && !p.ink && maxes[p.id] >= best.a + 10);
        if (want.length) { const p = rnd(want), gap = maxes[p.id] - best.a; if (G.tide && !fog && !p.tps && gap >= 20 && maxes[p.id] === total(p) && cnt(p, k) === SET - 1 && Math.random() < .4) { p.tps = 1; toast(`${p.name} fait tapis\u00a0!`, 'gold'); return bid(p, total(p)); } bid(p, best.a + (G.first ? (iSell && gap >= 30 && Math.random() < .3 ? 20 : 10) : gap >= 200 && Math.random() < .3 ? 100 : gap >= 80 && Math.random() < .4 ? 50 : 10)); }
      }
    }, Math.max(12, 100 / SPD));
  });
  if (!G) return;
  // le noir
  play(blown ? 'blow' : 'out'); vib([140, 380, 260]); setTimeout(sHammer, 510 / SPD); // un coup quand la flamme meurt, un long au marteau
  draw(scene('smoke', clk() - t0) + bar(best.p, best.a, best.p === me ? 'win' : top[me.id] ? 'lose' : '', best.p === me ? 'Toi\u00a0!' : best.p.name) + `<div class="wait1"></div>`, 'feu dark' + V); gavel(); if (blown) toast(blown === me ? 'Tu souffles la bougie\u00a0!' : blown.name + ' souffle\u00a0!', 'gold');
  await sleep(flash ? 960 : 1120); if (!G) return;
  // bluffs démasqués
  const order = Object.entries(top).sort((a, b) => b[1] - a[1]).map(([id, a]) => ({ p: G.players.find(q => q.id === id), a }));
  let win = null;
  for (const o of order) {
    if (total(o.p) >= o.a) { win = o; break; }
    await tip('bluff', 'Bluff raté\u00a0!', 'Pas assez d’argent = tu perds ton plus gros billet.');
    const big = o.p.bills.length ? Math.max(...o.p.bills) : null; if (big !== null) moveBills(o.p, seller, [big]);
    if (o.p === me) sLose();
    await sayWait(`<span class="stamp">Bluff\u00a0!</span>` + whoHTML(o.p, o.p === me ? 'Tu bluffais' : `${o.p.name} bluffait`) +
      center('Amende') + (big !== null ? `<div class="billrow">${bill(big)}</div>` : ''));
  }
  if (!win) win = { p: opener, a: Math.min(openA, Math.floor(total(opener) / 10) * 10) };
  const W = win.p, A = win.a;
  let keep = false;
  if (iSell || (!blown && total(seller) >= A)) {
    if (iSell) {
      
      const can = total(me) >= A;
      draw(`<span class="stamp good">Adjugé\u00a0!</span>${withX2(cardHTML(k, true), n)}
        <div class="sell2">${`<button class="b bo sellb col" data-k="sell">Vendre<small>+${fmt(A)}</small></button>`}
        <button class="b bi sellb col" ${can ? 'data-k="keep"' : 'disabled'}>Racheter<small>${can ? '−' + fmt(A) : `il te manque ${fmt(A - total(me))}`}</small></button></div>`);
      if (G.first) lessonSale('sell');
      { let d; do { d = await ask(); if (!G) return; } while ((d !== 'keep' && d !== 'sell') || (G.first && d !== G.pas)); keep = d === 'keep'; }
    } else { const c = cnt(seller, k); keep = !G.first && !seller.kept && (c === SET - n || (c === SET - 2 && F[k].r >= 4)) && value(seller, k) * n * 1.2 >= A && Math.random() < .85; if (!keep && c && G.deck.length <= (N0() > 9 ? 3 : 2) && !openFam().some(f => f.k !== k && cnt(seller, f.k))) keep = true; if (keep) seller.kept = 1; }
  }
  if (!G) return;
  if (W === me && !iSell) HURRY = .8;
  const payer = keep ? seller : W, payee = keep ? W : seller, owner = keep ? seller : W, iWin = owner === me;
  const paid = bestPay(payer.bills, A) || [];
  const title = keep ? (iSell ? 'Tu gardes ta carte\u00a0!' : `${seller.name} garde sa carte\u00a0: ${cnt(seller, k) === SET - n ? 'collection complète' : 'et de deux'}\u00a0!`) : (W === me ? 'Pour toi\u00a0!' : `Pour ${W.name}`);
  const line = `${payer === me ? 'Tu paies' : payer.name + ' paie'} ${fmt(A)} à ${payee === me ? 'toi' : payee.name}.`;
  if (iWin) play('got', .8); else if (W === me && keep) sLose();
  G.pan = {}; G.lead = G.won = owner.id;
  if (fog && !iSell) { play('flip', .8); play('rev' + F[k].r, .8, 1, { delay: .1 }); if (F[k].r > 3) vib([30, 30, 60]); }
  draw(`<span class="stamp ${iWin ? 'good' : ''}">Adjugé\u00a0!</span>${withX2(cardHTML(k, true), n)}<p class="res sold ${iWin ? 'good' : ''}" style="text-align:center">${fog && !iSell ? `${F[k].n}\u00a0! ${title}` : title}</p>`);
  mood(iWin ? 1 : 0); hop(); { const c = $('#pcard'); if (c) { const q = c.getBoundingClientRect(); burst(q.left + q.width / 2, q.top + q.height / 2, iWin ? 34 : 14, iWin ? 1.25 : .9); } } if (owner.bot) emo(owner, top[me.id] ? EMO.win : EMO.pay, 700); await sleep(payer === me || payee === me ? 800 : 1250); if (!G) return;
  // la carte part chez son propriétaire, les billets passent de main en main
  if (payer !== me && payee !== me) await Promise.all([flowBills(payer, payee, paid, A), sleep(500).then(() => G && flowCard(k, $('#pcard'), seatEl(owner), n))]); else { await flowBills(payer, payee, paid, A); if (!G) return; await flowCard(k, $('#pcard'), seatEl(owner), n); } if (!G) return;
  moveBills(payer, payee, paid); give(owner, k, n); bump(owner); bump(payee);
  await sleep(payer === me || payee === me ? 450 : 700); // le résultat reste affiché pendant que le tour suivant commence
}

// ---------- marchandage : on choisit un montant, les billets suivent
async function chooseOffer(head, { allowZero }) {
  const me = ME(), zeros = me.bills.filter(x => x === 0).length;
  let opts = Array.from({ length: Math.floor(total(me) / 10) + 1 }, (_, j) => j * 10).filter(s => allowZero || s > 0); if (!opts.length) opts = [0];
  let i = Math.min(opts.length - 1, Math.max(0, opts.findIndex(s => s >= 50))), bluff = total(me) === 0 && zeros > 0;
  if (i < 0) i = 0;
  for (;;) {
    const a = opts[i] || 0, b = [...(bestPay(me.bills, a) || []), ...(bluff ? Array(zeros).fill(0) : [])];
    draw(`${head}<div class="stepper st4"><span class="amtbig">${fmt(a)}</span>${[['dn5', '−50', 0], ['dn', '−10', 0], ['up', '+10', 1], ['up5', '+50', 1]].map(([q, t, u]) => `<button class="b bi" data-k="${q}" ${(u ? i >= opts.length - 1 : i <= 0) ? 'disabled' : ''}>${t}</button>`).join('')}</div>
      ${zeros ? `<button class="toggle ${bluff ? 'on' : ''}" data-k="bl"><span class="bx">${bluff ? '✓' : ''}</span><span>Ajouter mes ${plural(zeros, 'billet')} de 0 pour faire peur</span></button>` : ''}
      ${G.duel && opts.length > 2 ? `<div class="tp2"><button class="b batk" data-k="max" ${i >= opts.length - 1 ? 'disabled' : ''}>Tapis</button><button class="b bo" data-k="okb">Miser</button></div>` : `<button class="b bo" data-k="okb" ${!allowZero && !b.length ? 'disabled' : ''}>Miser</button>`}`);
    const k = await ask();
    if (k === 'max') i = opts.length - 1; else if (/^dn/.test(k)) i = Math.max(0, i - (k === 'dn5' ? 5 : 1)); else if (/^up/.test(k)) i = Math.min(opts.length - 1, i + (k === 'up5' ? 5 : 1)); else if (k === 'bl') bluff = !bluff; else if (k === 'okb') return b;
  }
}
const fams = p => openFam().filter(f => cnt(p, f.k)).length; // familles encore jouables d'un joueur
// accepter des billets n'a de sens que s'il reste des caisses et une autre famille à jouer
const maySell = (p, k) => !G.duel && G.deck.length > (N0() > 9 ? 3 : 2) && fams(p) > 1 && cnt(p, k) < SET - 1;
// en duel, un adversaire qui n'a plus qu'un gros billet le change : sinon il ne pourrait que faire tapis
function duelBid(p, x) {
  const t = total(p); let b = nearest(p.bills, x);
  for (let i = 0; i < 3 && x < t * .97 && t >= 20 && sum(b) === t; i++) { const g = Math.max(...p.bills); if (g < 50) break; const l = [...p.bills]; l.splice(l.indexOf(g), 1, ...(g >= 200 ? [100, ...mkB(g - 100)] : g === 100 ? [50, 10, 10, 10, 10, 10] : [10, 10, 10, 10, 10])); p.bills = l; p.vis = l.length; setPurse(p, 0); b = nearest(l, x); }
  return b;
}
function botOffer(p, k, n, attacking) { const b = botOffre(p, k, n, attacking); return sum(b) || !p.bills.length || !(attacking || G.duel) ? b : [Math.min(...p.bills)]; }
function botOffre(p, k, n, attacking) {
  if (G.duel) {
    const mine = openFam().filter(f => cnt(p, f.k)), t = total(p), crit = G.players.some(q => cnt(q, k) === SET - 1), W = f => f.v * (f.k === k && crit ? 1.4 : 1);
    if (mine.length <= 1 || (crit && F[k].v >= Math.max(...mine.map(f => f.v)))) return duelBid(p, Math.random() < (p.boss ? .4 : .3) ? t : t * (.4 + Math.random() * .45)); // tapis environ une fois sur trois, sinon une grosse mise
    return duelBid(p, t * Math.min(.9, .25 + .75 * W(F[k]) / sum(mine.map(W)) * (.85 + .3 * Math.random())));
  }
  const b = nearest(p.bills, value(p, k) * n * (attacking ? 1 : .95) * (.75 + Math.random() * .5));
  return attacking && !b.length && p.bills.length ? [Math.min(...p.bills)] : b;
}
async function trade(att, def, k, n) { G.lock = 1; try { return await trade1(att, def, k, n); } finally { if (G) G.lock = 0; freshSteal(); } }
async function trade1(att, def, k, n) {
  const me = ME(); if (att === me || def === me) HURRY = .85; let oa, od = null, accepted = false;
  if (att.bot && total(att) < 10) att.bills.push(10); // le port lui avance un billet, comme aux ventes : jamais d'offre à zéro
  n = 1; // toujours une carte contre une carte
  const tout = G.duel && duelN(k), dbl = tout && Math.max(cnt(att, k), cnt(def, k)) > 1;
  if (dbl && (att === me || def === me)) { play('horn', .6, 1.2); await say(`<span class="stamp">Quitte ou double\u00a0!</span>${cardHTML(k, true)}${center('Le gagnant prend toutes les cartes.')}`, 1700); if (!G) return; }
  if (att === me) {
    await tip('trade', 'Mise secrète', 'Vous échangez vos mises. <b>La plus grosse</b> prend la carte.<br>Attention\u00a0: beaucoup de billets, ce n’est pas toujours beaucoup d’argent\u00a0!');
    oa = await chooseOffer(`<div style="display:flex;justify-content:center">${cardHTML(k, true)}</div>`, { allowZero: !!G.duel });
    G.think = def.id; draw(whoHTML(def, `${def.name} réfléchit…`) + `<div class="billrow">${backs(oa.length, false)}</div>`); await sleep(1400); G.think = null;
    accepted = maySell(def, k) && oa.length * 40 >= value(def, k) * n * 1.3 && Math.random() < .6;
    if (!accepted) od = botOffer(def, k, n, false);
  } else if (def === me) {
    oa = botOffer(att, k, n, true);
    await tip('defend', 'On veut ta carte\u00a0!', '<b>Accepte</b> ses billets, ou <b>mise plus</b> que lui.<br>Tu vois combien de billets, pas leur valeur.');
    vib([30, 30, 30]);
    draw(whoHTML(att, `${att.name} veut ${F[k].n}\u00a0!`) + cardHTML(k, true) + `<div class="billrow">${backs(oa.length, false)}</div>
      ${G.duel ? '' : '<button class="b bo col" data-k="acc">Accepter</button>'}
      <button class="b ${G.duel ? 'bo' : 'bi'} col" data-k="ctr">${G.duel ? 'Miser' : 'Miser plus'}</button>`);
    if ((await ask()) === 'acc') accepted = true;
    else od = await chooseOffer(whoHTML(att, 'Mise plus que lui') + `<div class="billrow">${backs(oa.length, false)}</div>`, { allowZero: true });
  } else {
    oa = botOffer(att, k, n, true);
    accepted = maySell(def, k) && oa.length * 40 >= value(def, k) * n * 1.3 && Math.random() < .5;
    if (!accepted) od = botOffer(def, k, n, false);
  }
  if (!G) return;
  const mine = att === me || def === me;
  const head = whoHTML(att, `${att === me ? 'Toi' : att.name} contre ${def === me ? 'toi' : def.name}`);
  if (accepted) {
    if (att === me) { sWin(); toast('Carte volée\u00a0!', 'ok'); }
    draw(`${head}<p class="res" style="text-align:center">${def === me ? 'Tu acceptes' : def.name + ' accepte'}</p>
      <div class="billrow">${billsLine(oa)}</div>`);
    await sleep(600);
    await flowBills(att, def, oa); if (!G) return; await flowCard(k, seatEl(def), seatEl(att), n); if (!G) return;
    moveBills(att, def, oa); take(def, k, n); give(att, k, n); bump(att); bump(def);
    return say(`${head}${center(`${n === 1 ? 'La carte' : 'Les 2 cartes'} ${F[k].n} ${n === 1 ? 'va' : 'vont'} ${att === me ? 'dans ta main' : 'chez ' + att.name}.`)}`, mine ? 1600 : 1500);
  }
  // on retourne les billets
  if (mine) { play('merch'); draw(`${head}<div class="billrow">${backs(oa.length, false)}</div><div class="billrow">${backs(od.length, false)}</div>`); await sleep(1200); }
  const sa = sum(oa), sd = sum(od);
  let res, cls = '', w = null, l = null;
  let arm = null;
  if (mine && sa === sd) {
    const foe = att === me ? def : att; play('ready', .8); vib([40, 40, 40]);
    draw(`${head}<div class="tie">${[me, foe].map(p => `<span>${av(p.av, 62)}<b>${fmt(sa)}</b></span>`).join('<i>=</i>')}</div><p class="res" style="text-align:center">Égalité\u00a0!</p>`); await sleep(1500); if (!G) return;
    arm = (await armGame(foe)) ? me : foe; if (!G) return;
  }
  if (G.duel && sa === sd && !arm) arm = Math.random() < .5 ? att : def;
  if (sa === sd && !arm) res = 'Égalité : chacun reprend ses billets';
  else {
    w = arm || (sa > sd ? att : def); l = w === att ? def : att;
    res = (w === me ? 'Tu gagnes' : w.name + ' gagne') + (arm ? ' au bras de fer\u00a0!' : w === me ? '\u00a0!' : '');
    if (mine) { if (w === me) { cls = 'good'; play('got'); toast(att === me ? 'Carte volée\u00a0!' : 'Carte sauvée\u00a0!', 'ok'); } else { cls = 'badc'; sLose(); } }
  }
  const line = (p, b) => `<div class="who wl">${av(p.av, 34)}<span style="flex:1">${nm(p)}</span>${tapis(p, b) ? '<em class="tapis">Tapis\u00a0!</em>' : ''}<span class="num" style="font-size:1.5rem">${fmt(sum(b))}</span></div><div class="billrow" style="justify-content:flex-start;margin-left:44px">${billsLine(b)}</div>`;
  draw(`${head}${line(att, oa)}${line(def, od)}<p class="res ${cls}" style="text-align:center">${res}</p>`);
  await sleep(mine ? 1700 : G.duel ? 1300 : 2300); if (!G) return;
  if (w) {
    if (G.duel) { // fin de partie : le gagnant donne sa mise au perdant, aucun billet ne sort du jeu
      const bw = w === att ? oa : od; if (tout) n = cnt(l, k);
      if (bw.length) { await flowBills(w, l, bw); if (!G) return; }
      await flowCard(k, seatEl(l), seatEl(w), n); if (!G) return; take(l, k, n); give(w, k, n); moveBills(w, l, bw); bump(w); bump(l);
    } else {
    await flowBills(att, def, oa); if (!G) return; await flowBills(def, att, od); if (!G) return; await flowCard(k, seatEl(l), seatEl(w), n); if (!G) return;
    take(l, k, n); give(w, k, n); moveBills(att, def, oa); moveBills(def, att, od); bump(w); bump(l); }
    await say(`${head}${mine ? cardHTML(k, true).replace(`i-${k}"`, `i-${k} mo${w === me ? 1 : 3}"`) : ''}${center(`${n === 1 ? 'La carte' : 'Les 2 cartes'} ${F[k].n} ${n === 1 ? 'va' : 'vont'} ${w === me ? 'dans ta main' : 'chez ' + w.name}.`)}`, G.duel ? (mine ? 1000 : 600) : mine ? 1800 : 1500);
  } else await say(`${head}<p class="res" style="text-align:center">${res}</p>`, mine ? 1300 : 1500);
}

// ---------- tour d'un adversaire
async function botTurn(p, vole) {
  G.think = p.id; draw(whoHTML(p, `Au tour de ${p.name}`) + center('<span class="think"><i></i><i></i><i></i></span>'));
  await sleep(G.tide ? 300 : 600 + Math.random() * 500); G.think = null; if (!G) return;
  const tr = trades(p);
  let pick = null;
  if (tr.length) {
    const good = tr.filter(t => cnt(p, t.k) >= cnt(t.to, t.k) && total(p) >= 30);
    if (!G.deck.length) pick = (good[0] || tr[0]);
    else if (good.length && Math.random() < BP(p).tradeP) pick = rnd(good);
  }
  // harpon : on vise les cartes qui complètent sa main ou cassent celle d'un rival
  const mine = ME(), best = Math.max(0, ...FISH.filter(f => cnt(mine, f.k)).map(f => f.r));
  const tot = (G.deb === 2 && (G.gd < 9 || G.tn < 6)) || (G.hitN || 0) >= (G.deb || N0() <= 9 ? 2 : 3), tg = targets(p).filter(t => t.to !== mine || (!tot && (G.hitMe || F[t.k].r < best)));
  const onMe = targets(p).filter(t => t.to === mine), due = !G.train && !tot && onMe.length && ((!G.hitN && (G.deb === 2 || G.deck.length <= N0() * .4 || (G.deck.length <= N0() * .67 && onMe.some(t => F[t.k].r >= 2)))) || (G.hitN === 1 && G.deck.length <= (N0() > 9 ? 4 : 2) && Math.random() < .5));
  if (due && !vole) { const t = onMe.map(t => [F[t.k].v * cnt(mine, t.k) * (.6 + Math.random() * .8), t]).sort((a, b) => b[0] - a[0])[0][1]; return volePuis(p, mine, t.k); }
  const hot = tg.some(t => F[t.k].r >= 2 && (cnt(p, t.k) === SET - 1 || cnt(t.to, t.k) === SET - 1)); // une collection à finir ou à casser
  if (!vole && tg.length && Math.random() < Math.max(hot ? BP(p).harpHot : 0, BP(p).harpP)) {
    const pot = q => score(q) + sum(FISH.map(f => f.v * (cnt(q, f.k) / SET) ** 2)), top1 = G.players.filter(q => q !== p).sort((a, b) => pot(b) - pot(a))[0]; // on s'en prend d'abord à celui qui mène
    const w = t => F[t.k].v * (.3 + cnt(p, t.k) + (cnt(t.to, t.k) === SET - 1 ? 1.5 : 0) + (t.to === top1 ? 1 : 0)) * (.5 + Math.random() * .6);
    const t = tg.map(t => [w(t), t]).sort((a, b) => b[0] - a[0])[0][1];
    return volePuis(p, t.to, t.k);
  }
  if (pick) return trade(p, pick.to, pick.k, pick.n);
  if (!G.deck.length) return say(whoHTML(p, `${p.name} passe son tour`), 1600);
  return drawCard(p);
}

async function volePuis(p, to, k) {
  const g = G, tr = G.train; await harpoon(p, to, k); if (!G || G !== g || tr) return;
  if (!G.deck.length && !openFam().length) return;
  return botTurn(p, true);
}

// ---------- fin
let COMPTE = '';
function end() {
  const T9 = 1100 / SPD;
  clearFx(); ls('lc_enc', '');
  const rows = G.players.map(p => ({ p, s: score(p), sets: sets(p) })).sort((a, b) => b.s - a.s || total(b.p) - total(a.p));
  const me = ME(), mySc = score(me), place = rows.findIndex(r => r.p === me), first = place === 0;
  const best = +ls('lc_best2') || 0; const rec = mySc > best; if (rec) ls('lc_best2', mySc);
  const xp0 = XP(), gain = 40 + [120, 70, 40, 20][place] + Math.floor(mySc / 25); ls('lc_xp', xp0 + gain);
  const up = lvlOf(xp0 + gain) > lvlOf(xp0), bossP = G.players.find(p => p.boss), DF = G.defi, T = DF ? { d: 0, n: TRO(), w: 0, c: 0 } : troEnd(place, bossP), passe = !!bossP && place < rows.findIndex(r => r.p === bossP), PU = passe && portGain(), GF = giftEnd(), AS = place === 3 && G.sk === 'assur' && G.mise ? Math.round(G.mise * (G.skl > 1 ? 1 : .5)) : 0, PX = G.rule === 'pot' ? 2 : 1, TX = G.mise ? TAXE[G.ile || 0] : 0, PG = DF ? 100 : Math.round(4 * (G.mise || MISE[0]) * PART[place] * PX * (1 - TX / 100)) + AS, PM = G.mise || 0, PS = perAdd(PG), IR = ileRet(), N9 = NIV(), neuf = ls('lc_niv') !== '4' && +ls('lc_nivu') < N9 && NEUF[N9], petit = G.niv < 4;
  if (DF) defGarde({ n: DF.n, s: mySc, p: place, f: FISH.map(f => [f.k, f.r, cnt(me, f.k) === SET ? 1 : 0]) });
  COMPTE = `<h2>Tes perles</h2><table class="cpt"><tr><td>Ta mise</td><td>−\u00a0${perle(PM)}</td></tr><tr><td>${AS ? 'Assurance' : PX > 1 ? 'Gains, pot doublé' : 'Gains'}</td><td>+\u00a0${perle(PG)}</td></tr><tr><td>Tu as maintenant</td><td>${perle(PS)}</td></tr></table>${TX && PG > AS ? `<p>Le port a gardé ${TX}\u00a0% des gains.</p>` : ''}<button class="b bi" data-k="close">Fermer</button>`;
  play(first ? 'win' : 'lose'); if (first) { vib([50, 40, 80]); }
  // les étapes s'affichent une par une : familles, somme, multiplicateur, total
  const calc = r => { const n = r.sets.length, d = pairs(r.p); let s = 0; const it = r.sets.map((f, i) => `${i ? '<span data-s="' + s + '">+</span>' : ''}<span class="fc ${f.v0 ? 'fet' : ''}" data-s="${s++}">${fishArt(f.k, true)}${fmt(f.v)}</span>`); if (n > 1) it.push(`<span class="mu fam" data-s="5">${n} familles ×${n}</span>`); if (d.length) it.push(`<span class="fc" data-s="6">+ ${plural(d.length, 'paire')} ${fmt(sum(d.map(f => f.v / 2)))}</span>`); return it.join('') || '<span class="nof">Aucune famille</span>'; };
  const D1 = !DF && NIV() < 4; const opps = G.opps, got = sets(me).map(f => albAdd(f.k)), RU = RUN; HURRY = 1;
  if (got.length) setTimeout(() => { if (RU === RUN && $('.rank')) winCards(got); }, (got.length > 1 || rows.some(r => r.sets.length > 1) ? 4300 : 2900) / SPD);
  $('#app').innerHTML = `<div style="text-align:center;margin-top:${petit ? 6 : 12}px">${av(rows[0].p.av, petit ? 54 : 80)}
      <h1 style="font-size:2.2rem;margin-top:8px;color:var(--gd);animation:popin .4s ease-out both">${first ? 'Tu gagnes\u00a0!' : rows[0].p.name + ' gagne\u00a0!'}</h1>
      ${passe ? '' : `<div class="fin58">${petit || DF ? '' : PORT() < PATRONS.length ? cups(CP(), T.c) : ''}<span>${DF ? `Défi du jour n°\u00a0${DF.n}` : petit ? (neuf ? `Débloqué\u00a0: <b>${neuf[1]}</b>\u00a0!` : 'Bravo\u00a0!') : bossP ? `<b>${bossP.name}</b> reste devant` : nextTxt()}</span></div>`}</div>
    <div class="how">${petit ? '2 familles <i>=</i> points ×2, 3 <i>=</i> ×3…' : ''}${rows.some((r, i) => i && r.s === rows[i - 1].s) ? `${petit ? '<br>' : ''}Égalité\u00a0: le plus riche passe devant` : ''}</div>
    <div class="rank v20">${rows.map((r, i) => `<div class="rk ${r.p === me ? 'me1' : ''}" style="animation:slideup .3s ease-out ${i * .08}s both"><span class="p">${i + 1}</span>${av(r.p.av, 36)}
      <span class="n">${nm(r.p)}</span>
      <span class="s" data-n="${r.s}" data-b="${sum(r.sets.map(f => f.v))}">0</span><div class="calc">${calc(r)}</div></div>`).join('')}</div>
    <div class="endg gp">${PM ? `<button class="gper ${PG ? PG < PM ? 'moins' : '' : 'nul'}" data-k="compte">${PG ? '+' + perle(PG) : 'Mise perdue'}<small>détail</small></button>` : `<span class="gper">+${perle(PG)}</span>`}</div>
    <div class="sp"></div>
    ${DF ? '<button class="b bo" data-k="part" style="min-height:66px;font-size:1.6rem">Partager mon score</button>' : `<button class="b bo ${D1 ? 'bd1' : ''}" data-k="again" style="min-height:66px;font-size:${!passe && bossNow() ? 1.4 : 1.7}rem">${D1 ? 'Rejouer<span class="nvo nva2"><i class="im i-gull"></i><i class="im i-poulpe"></i>avec 2 attaques de plus</span>' : NIV() > 3 && games() === 2 && !ls('lc_acc') ? 'Continuer' : (passe ? 'Rejouer' : bossNow() ? `Défier ${bossNow().name}` : neuf ? 'Rejouer' : 'Revanche') + `<span class="nvo">mise ${perle(MISE[ILE()])}</span>`}</button>`}
    <button class="link" data-k="home" style="margin-top:8px">Accueil</button>`;
  if (GF.r) setTimeout(() => { if ($('#xpb')) rareModal(GF.r); }, 2600 / SPD);
  setTimeout(() => { if (RU === RUN && $('.gper')) play(PG ? 'got' : 'miss', .5); }, 1400 / SPD);
  if (passe) { const RU2 = RUN, t0 = Date.now(), iv = setInterval(() => { if (RU2 !== RUN || !$('.rank')) return clearInterval(iv); if (Date.now() - t0 < (got.length ? 5200 : 3600) / SPD || $('#fx').firstChild || $('#modal').firstChild) return; clearInterval(iv); portUp(); }, 150); }
  setTimeout(() => { const x = $('#xpb'); if (x) x.style.width = lvlPct(xp0 + gain) + '%'; }, 80);
  unfete(); G = null; stage(false); room();
  { const run = RUN, root = $('.rank'), roll = (e, a, b2, ms) => { const t0 = Date.now(), iv = setInterval(() => { const u = Math.min(1, (Date.now() - t0) / ms); e.textContent = fmt(u === 1 ? b2 : Math.round((a + (b2 - a) * u) / 10) * 10); if (u === 1 || !e.isConnected) clearInterval(iv); }, 40); }, w = ms => new Promise(o => setTimeout(o, ms / SPD));
    (async () => { await w(900); for (let s = 0; s < 7; s++) { if (!root.isConnected || run !== RUN) return; const l = [...root.querySelectorAll(`[data-s="${s}"]`)]; if (!l.length) continue; l.forEach(e => e.classList.add('in')); play(s === 5 ? 'mult' : 'pts', .9, 1 + Math.min(s, 4) * .12); if (s === 5) vib([20, 30, 50]);
        root.querySelectorAll('.rk').forEach(rk => { const e = rk.querySelector('.s'), has = rk.querySelector(`[data-s="${s}"]`); if (!has) return; const cur = +(e.dataset.c || 0), to = s < 5 ? [...rk.querySelectorAll('.fc.in')].reduce((q, x) => q + +x.textContent.replace(/\D/g, ''), 0) : +e.dataset.n; e.dataset.c = to; roll(e, cur, to, (s === 5 ? 650 : 260) / SPD); }); await w(s === 5 ? 900 : 480); } })(); }
  ask().then(async k => {
    while (k === 'part') { defPart(); k = await ask(); }
    if (ls('lc_fetei')) await portUp(); // parti avant la fête : on la montre d'abord
    if (k !== 'again' || (!D1 && games() === 2 && !ls('lc_acc') && NIV() > 3)) return home(); // après la 2e partie : l'accueil, et sa visite
    // certains restent, d'autres partent
    const stay = opps.filter(() => Math.random() < .6);
    const left = opps.filter(o => !stay.includes(o));
    if (left.length) { $('#app').innerHTML = `<div class="load"><div class="spinner"></div><div class="ltip">${left.map(o => `${o.name} a quitté la table`).join('<br>')}<br><br>La table se remplit…</div></div>`; await sleep(1500); }
    matchmaking(stay);
  });
}

if (!ls('lc_niv')) ls('lc_niv', games() ? '4' : 'n'); if (games() && ls('lc_acc')) ls('lc_niv', '4'); // les joueurs d'avant gardent tout
if (!ls('lc_mig82')) { ls('lc_mig82', '1'); const c = LOOK().slice(2).split('.').map(Number), l = RARE.filter(r => r[5] && c[r[2]] === r[3] && !hasRare(r[0])).map(r => r[0]); if (l.length) ls('lc_rare', [...rares(), ...l].join(',')); } // ce qu'on porte déjà reste à soi
putPort(); boot();

new MutationObserver(() => document.body.classList.toggle('kxon', !!document.querySelector('#fx .kx'))).observe($('#fx'), { childList: true, subtree: true });

{ const f = () => document.body.classList.toggle('flat', !document.querySelector('#app .home, #app .lk, #app .load')); new MutationObserver(f).observe($('#app'), { childList: true, subtree: true }); f(); }
