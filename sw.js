// La page vient du réseau (toujours la dernière version), les fichiers « ?v= » du téléphone. Sans réseau, tout vient du téléphone.
const C = 'criee', page = u => u.pathname.startsWith('/chalut') ? '/chalut/' : './'; // une page gardée par jeu
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const garde = async (r, rep) => { if (!rep.ok) return rep; const c = await caches.open(C), u = new URL(r.url); if (r.mode === 'navigate') await c.put(page(u), rep.clone()); else { for (const k of await c.keys()) { const v = new URL(k.url); if (v.pathname === u.pathname && v.search !== u.search) await c.delete(k); } await c.put(r, rep.clone()); } return rep; };
self.addEventListener('fetch', e => { const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname === '/chalut') return e.respondWith(Response.redirect('/chalut/' + u.search, 302)); // sans « / » final, GitHub redirige et le navigateur refuserait la réponse
  if (r.mode === 'navigate') return e.respondWith(fetch(u.href, { cache: 'no-cache' }).then(x => x.redirected ? Response.redirect(x.url, 302) : garde(r, x)).catch(async () => (await caches.match(page(u))) || Response.error()));
  e.respondWith((async () => { const m = await caches.match(r); if (m && u.search) return m; try { return await garde(r, await fetch(r)); } catch (x) { if (m) return m; throw x; } })()); });
