/* Cabecera, pie de página y estado de sesión compartidos */
(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const page = document.body.dataset.page || '';
  const user = window.FT && FT.current();
  const link = (href, text, key) =>
    `<a href="${href}" class="font-bold ${page === key ? 'text-brand' : 'text-navy hover:text-brand'} transition-colors" ${page === key ? 'aria-current="page"' : ''}>${text}</a>`;

  const authDesktop = user
    ? `<span class="flex items-center gap-2 text-navy font-bold"><img src="assets/icons/usuario.svg" alt="" class="w-5 h-5 icon-navy"><span class="max-w-[10rem] truncate">${esc(user.name.split(' ')[0])}</span></span>
       <button type="button" data-logout class="btn btn-outline !py-1.5 text-sm">Cerrar sesión</button>`
    : `${link('login.html', 'Inicio de sesión', 'login')}
       <a href="registro.html" class="btn btn-primary !py-1.5 text-sm">Regístrate</a>`;

  const header = `
  <header class="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-navy/10">
    <div class="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">
      <a href="index.html" class="flex items-center gap-2" aria-label="Fundación Tools, inicio">
        <img src="assets/img/logo.webp" alt="Fundación Tools" class="h-11 w-11" width="44" height="44">
      </a>
      <nav class="hidden md:flex items-center gap-6" aria-label="Principal">
        ${link('academia.html', 'Academia virtual', 'academia')}
        ${authDesktop}
      </nav>
      <button type="button" id="menuBtn" class="md:hidden p-2 text-navy" aria-label="Abrir menú" aria-expanded="false" aria-controls="mobileMenu">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </div>
    <nav id="mobileMenu" class="hidden md:hidden border-t border-navy/10 bg-white px-5 py-4 flex flex-col gap-3" aria-label="Móvil">
      ${link('academia.html', 'Academia virtual', 'academia')}
      ${user
        ? `<span class="text-navy font-bold">Hola, ${esc(user.name.split(' ')[0])}</span><button type="button" data-logout class="btn btn-outline">Cerrar sesión</button>`
        : `${link('login.html', 'Inicio de sesión', 'login')}<a href="registro.html" class="btn btn-primary">Regístrate</a>`}
    </nav>
  </header>`;

  const footer = `
  <footer class="bg-navy text-white">
    <div class="mx-auto max-w-6xl px-6 py-10 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16">
      <img src="assets/img/logo.webp" alt="Fundación Tools" class="h-20 w-20" width="80" height="80" loading="lazy">
      <div>
        <h2 class="font-extrabold tracking-wide text-sm mb-3">REDES SOCIALES</h2>
        <ul class="space-y-2 text-sm">
          <li><a href="#" class="flex items-center gap-2 hover:text-brand"><img src="assets/icons/facebook.svg" alt="" class="w-4 h-4 icon-white">Fundación Tools</a></li>
          <li><a href="#" class="flex items-center gap-2 hover:text-brand"><img src="assets/icons/intagram.svg" alt="" class="w-4 h-4 icon-white">Fundación Tools</a></li>
        </ul>
      </div>
      <div>
        <h2 class="font-extrabold tracking-wide text-sm mb-3">CONTACTO</h2>
        <a href="mailto:comercial@fundaciontools.com" class="flex items-center gap-2 text-sm hover:text-brand"><img src="assets/icons/correo.svg" alt="" class="w-4 h-4 icon-white">comercial@fundaciontools.com</a>
      </div>
    </div>
  </footer>`;

  const h = document.getElementById('site-header'); if (h) h.outerHTML = header;
  const f = document.getElementById('site-footer'); if (f) f.outerHTML = footer;

  const btn = document.getElementById('menuBtn'), menu = document.getElementById('mobileMenu');
  if (btn) btn.addEventListener('click', () => {
    const open = menu.classList.toggle('hidden') === false;
    btn.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('[data-logout]').forEach(b => b.addEventListener('click', () => { FT.logout(); location.href = 'index.html'; }));
})();
