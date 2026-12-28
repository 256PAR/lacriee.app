// La Criée en application : installation, hors connexion, comptage anonyme. Fichier à part : jeu.js n'est pas modifié.
(() => {
  const L = 'https://la-criee-stats.netlify.app/c', g = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, s = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const q = new URLSearchParams(location.search), de = (q.get('de') || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 24);
  if (de === 'moi') s('lc_stat', '0'); // mon propre téléphone n'est pas compté
  if (de && de !== 'moi' && !g('lc_de')) s('lc_de', de);
  const seul = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true, vrai = /(\.github\.io|^(www\.)?lacriee\.app)$/.test(location.hostname) && !navigator.webdriver;
  const env = ev => { if (!vrai || g('lc_stat') === '0') return; try { navigator.sendBeacon(L, ev + '|' + (g('lc_de') || 'direct')); } catch (e) {} };
  // visite, premier jour, retour le lendemain, retour après une semaine : calculés sur le téléphone, sans identifiant
  const une = (k, ev) => { if (g('lc_neuf') === '1' && !(g('lc_nv') || '').includes(k)) { s('lc_nv', (g('lc_nv') || '') + k); env(ev); } }; // parcours d'un nouveau joueur, une fois par étape
  let vu = 0, parties = 0, cache = 0; const PAL = [1, 3, 5, 10, 20, 30];
  const visite = () => {
    vu = parties = 0; env('visite'); const jr = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5), d0 = g('lc_j0');
    if (!d0) { s('lc_j0', jr); if (!g('lc_name')) { s('lc_neuf', '1'); env('nouveau'); } else s('lc_vj', '17'); }
    else { const n = jr - d0, v = g('lc_vj') || ''; if (n === 1 && !v.includes('1')) { env('j1'); s('lc_vj', v + '1'); } else if (n >= 7 && !v.includes('7')) { env('j7'); s('lc_vj', v + '7'); } }
  };
  visite();
  // temps avec le jeu à l'écran, par paliers ; une appli rouverte après 30 minutes = une nouvelle visite
  setInterval(() => { if (document.hidden) return; vu += 5; const m = vu / 60; if (PAL.includes(m)) env('t' + m); }, 5000);
  document.addEventListener('visibilitychange', () => { if (document.hidden) cache = Date.now(); else if (cache && Date.now() - cache > 18e5) visite(); });
  if (seul && !g('lc_inst')) { s('lc_inst', '1'); env('installe'); }
  // ce qui se passe dans le jeu
  const autour = (n, avant) => { const f = window[n]; if (typeof f === 'function') window[n] = function (...a) { try { avant(...a); } catch (e) {} return f.apply(this, a); }; };
  let passe = false; document.addEventListener('click', e => { if (e.target.closest && e.target.closest('.cskip')) passe = true; }, true);
  let enTuto = false; autour('lesson', () => { enTuto = true; passe = false; env('tuto'); une('a', 'n_tuto'); }); autour('lessonOut', () => { if (enTuto) { env(passe ? 'tuto_passe' : 'tuto_fin'); une('b', 'n_tutofin'); } enTuto = false; });
  autour('newGame', (o, run = true) => { if (!run) return; env('partie'); if (++parties === 2) env('relance'); une(g('lc_fins') ? 'e' : 'c', g('lc_fins') ? 'n_relance' : 'n_partie'); }); autour('end', () => { s('lc_fins', (+g('lc_fins') || 0) + 1); env('fin'); une('d', 'n_fin'); });
  // installation
  let inv = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); inv = e; }); addEventListener('appinstalled', () => { if (!g('lc_inst')) { s('lc_inst', '1'); env('installe'); } });
  const ua = navigator.userAgent, ios = /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), dansAppli = /Instagram|FBAN|FBAV|TikTok|musical_ly|Bytedance|Snapchat|Reddit/i.test(ua);
  const peut = () => !seul && (inv || ios || dansAppli);
  const fiche = () => {
    const txt = dansAppli ? `Touche <b>•••</b> en haut, puis <b>Ouvrir dans ${ios ? 'Safari' : 'le navigateur'}</b>.` : inv ? 'Un bouton sur ton écran, comme une vraie appli.' : 'Touche <b>Partager</b>, puis <b>Sur l’écran d’accueil</b>.';
    modal(`<img src="icone.png" width="84" height="84" alt="" style="border-radius:20px;margin:0 auto;display:block"><h2>Garde La Criée</h2><p>${txt}</p>${inv && !dansAppli ? '<button class="b bo" id="insOui">Installer</button>' : ''}<button class="${inv && !dansAppli ? 'link' : 'b bo'}" id="insNon">${inv && !dansAppli ? 'Plus tard' : 'OK'}</button>`, false);
    const non = document.getElementById('insNon'), oui = document.getElementById('insOui'); non.onclick = e => { e.stopPropagation(); closeModal(); };
    if (oui) oui.onclick = async e => { e.stopPropagation(); closeModal(); const p = inv; inv = null; try { await p.prompt(); } catch (_) {} };
  };
  // proposée à l'accueil après la 1re partie finie, puis une dernière fois après la 4e
  const home0 = window.home; window.home = function (...a) { const r = home0.apply(this, a); const n = +g('lc_fins') || 0, vu = +g('lc_insvu') || 0; if (peut() && ((n >= 1 && vu < 1) || (n >= 4 && vu < 2))) { s('lc_insvu', n >= 4 ? 2 : 1); setTimeout(() => { if (document.querySelector('#app .home') && !document.getElementById('modal').firstChild) fiche(); }, 700); } return r; };
  const regles0 = window.rulesSheet; window.rulesSheet = function (...a) { const r = regles0.apply(this, a), b = document.querySelector('#modal .box'); if (!b) return r;
    if (peut()) { const i = document.createElement('button'); i.className = 'b bi'; i.textContent = 'Installer le jeu'; i.onclick = e => { e.stopPropagation(); fiche(); }; b.insertBefore(i, b.lastElementChild); }
    const c = document.createElement('button'), dit = () => { c.textContent = `Statistiques anonymes : ${g('lc_stat') === '0' ? 'non' : 'oui'}`; }; c.className = 'link'; c.style.fontSize = '.85rem'; dit(); c.onclick = e => { e.stopPropagation(); s('lc_stat', g('lc_stat') === '0' ? '1' : '0'); dit(); }; b.appendChild(c); return r; };
  if ('serviceWorker' in navigator && location.protocol === 'https:' || location.hostname === '127.0.0.1') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
