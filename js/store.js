/* Fundación Tools · Autenticación y progreso con localStorage */
(function () {
  const K = { users: 'ft_users', session: 'ft_session', progress: 'ft_progress' };

  function read(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (e) { return false; }
  }

  // Hash SHA-256 (con respaldo simple si el navegador no ofrece crypto.subtle, p. ej. http sin localhost)
  async function hash(password, salt) {
    const text = salt + ':' + password;
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 5381;
    for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
    return 'x' + (h >>> 0).toString(16);
  }
  function randomSalt() {
    if (window.crypto && crypto.getRandomValues) {
      return Array.from(crypto.getRandomValues(new Uint8Array(12))).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    return Math.random().toString(36).slice(2, 14);
  }

  const normEmail = e => String(e || '').trim().toLowerCase();
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const FT = {
    EMAIL_RE,

    async register({ name, email, password }) {
      name = String(name || '').trim().replace(/\s+/g, ' ');
      email = normEmail(email);
      const users = read(K.users, {});
      if (users[email]) return { ok: false, field: 'email', error: 'Ya existe una cuenta con este correo. Inicia sesión.' };
      const salt = randomSalt();
      users[email] = { name, email, salt, hash: await hash(password, salt), createdAt: Date.now() };
      if (!write(K.users, users)) return { ok: false, error: 'No pudimos guardar tu cuenta. Revisa que tu navegador permita almacenamiento local.' };
      write(K.session, { email, ts: Date.now() });
      return { ok: true };
    },

    async login({ email, password }) {
      email = normEmail(email);
      const u = read(K.users, {})[email];
      if (!u) return { ok: false, field: 'email', error: 'No encontramos una cuenta con este correo. Regístrate para crearla.' };
      if ((await hash(password, u.salt)) !== u.hash) return { ok: false, field: 'password', error: 'La contraseña no es correcta. Inténtalo de nuevo.' };
      write(K.session, { email, ts: Date.now() });
      return { ok: true };
    },

    logout() { try { localStorage.removeItem(K.session); } catch (e) {} },

    current() {
      const s = read(K.session, null);
      if (!s) return null;
      const u = read(K.users, {})[s.email];
      return u ? { name: u.name, email: u.email } : null;
    },

    // Redirige a login si no hay sesión
    requireAuth() {
      const u = FT.current();
      if (!u) {
        const here = location.pathname.split('/').pop() + location.search;
        location.replace('login.html?next=' + encodeURIComponent(here));
        return null;
      }
      return u;
    },

    // Solo permite redirigir a páginas .html del propio sitio
    safeNext(next, fallback) {
      return /^[\w\-]+\.html(\?[\w=&\-%.]*)?$/i.test(next || '') ? next : fallback;
    },

    /* Progreso por usuario y curso */
    getProgress(email, courseId) {
      const all = read(K.progress, {});
      return (all[email] && all[email][courseId]) || { status: 'idle', current: 0, answers: {}, lastScore: null, best: null, attempts: 0, completedAt: null };
    },
    saveProgress(email, courseId, data) {
      const all = read(K.progress, {});
      all[email] = all[email] || {};
      all[email][courseId] = data;
      return write(K.progress, all);
    }
  };

  window.FT = FT;
})();
