/* Catálogo de cursos de la Academia Virtual */
(function () {
  const COURSES = [
    { id: 'introduccion-campo-laboral', cat: 'SOCIALES', titulo: 'Introducción al campo laboral', tipo: 'Autogestivo', img: 'assets/img/introduccion_campo_laboral.webp', disponible: true },
    { id: 'marketplace', cat: 'TECNOLÓGICAS', titulo: 'Marketplace: el ABC del comercio', tipo: 'Autogestivo', img: 'assets/img/marketplace_ABC_del_comercio.webp' },
    { id: 'quibole-sat', cat: 'PROFESIONALES', titulo: 'Quibole con el SAT', tipo: 'Autogestivo', img: 'assets/img/quibole_con_el_SAT.webp' },
    { id: 'finanzas-personales', cat: 'DESARROLLO INTEGRAL', titulo: 'Finanzas personales, finanzas sanas', tipo: 'Taller', img: 'assets/img/finanzas_personales.webp' },
    { id: 'comunicacion-asertiva', cat: 'COMUNICACIÓN', titulo: 'Comunicación asertiva', tipo: 'Taller', img: 'assets/img/comunicacion_asertiva.webp' },
    { id: 'inteligencia-emocional', cat: 'EMOCIONALES', titulo: 'Inteligencia emocional', tipo: 'Taller', img: 'assets/img/inteligencia_emocional.webp' },
    { id: 'cv-entrevista', cat: 'PROFESIONALES', titulo: 'Elaboración de CV y entrevista laboral', tipo: 'Master class', img: 'assets/img/elaboracion_CV.webp' },
    { id: 'resolucion-conflictos', cat: 'SOCIALES', titulo: 'Técnicas de resolución de conflictos', tipo: 'Master class', img: 'assets/img/tecnicas_resolucion_de_conflictos.webp' },
    { id: 'mi-tienda-en-linea', cat: 'DIGITALES', titulo: 'Mi tienda en línea', tipo: 'Master class', img: 'assets/img/mi_tienda_en_linea.webp' }
  ];

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function cardHTML(c, badge, solid) {
    return `
    <article class="course-card${solid ? ' solid' : ''}">
      <img src="${c.img}" alt="Portada del curso ${esc(c.titulo)}" loading="lazy" width="800" height="533">
      <div class="flex flex-col flex-1 px-1 pt-3">
        <p class="text-[11px] font-extrabold tracking-wide text-navy/70">${esc(c.cat)}</p>
        <h3 class="mt-1 text-[15px] leading-snug font-extrabold text-navy flex-1">${esc(c.titulo)}</h3>
        <p class="mt-2 text-xs text-ink">Tipo de curso: <strong>${esc(c.tipo)}</strong></p>
        ${badge ? `<p class="mt-1 text-xs font-extrabold text-navy">${badge}</p>` : ''}
        <a href="curso.html?id=${c.id}" class="btn btn-primary mt-3 !py-1.5 text-sm">Ver curso</a>
      </div>
    </article>`;
  }

  window.FTCourses = { list: COURSES, byId: id => COURSES.find(c => c.id === id), cardHTML, esc };
})();
