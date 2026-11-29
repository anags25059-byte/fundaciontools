/* Reproductor de actividades · Introducción al campo laboral */
(function () {
  const user = FT.requireAuth();
  if (!user) return;

  const params = new URLSearchParams(location.search);
  const courseId = 'introduccion-campo-laboral';
  const course = FTCourses.byId(courseId);
  const Q = window.FT_QUESTIONS;
  const esc = FTCourses.esc;
  const app = document.getElementById('app');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PAIR_COLORS = ['#ED8923', '#25255F', '#2E8B7A', '#8A4F9E'];
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  /* ---------- Estado persistente ---------- */
  let prog = FT.getProgress(user.email, courseId);
  if (params.get('reiniciar') === '1') {
    prog = fresh(prog);
    FT.saveProgress(user.email, courseId, prog);
    history.replaceState(null, '', 'actividades.html?curso=' + courseId);
  }
  function fresh(old) {
    return { status: 'in_progress', current: 0, answers: {}, lastScore: old.lastScore, best: old.best, attempts: old.attempts, completedAt: old.completedAt };
  }
  const save = () => FT.saveProgress(user.email, courseId, prog);
  let view = prog.status === 'completed' ? 'result' : 'question';
  if (prog.status === 'idle') { prog.status = 'in_progress'; save(); }

  let selLeft = null; // selección temporal en "relacionar columnas"

  /* ---------- Evaluación ---------- */
  function isAnswered(q, v) {
    if (v === undefined || v === null) return false;
    switch (q.type) {
      case 'multiple': case 'conv': return typeof v === 'number';
      case 'tf': return typeof v === 'boolean';
      case 'order': return Array.isArray(v);
      case 'match': return q.left.every(l => v[l.id]);
      case 'fill': case 'conv-fill': return Array.isArray(v) && q.correct.every((_, i) => v[i]);
    }
    return false;
  }
  function isCorrect(q, v) {
    switch (q.type) {
      case 'multiple': case 'conv': case 'tf': return v === q.correct;
      case 'order': return q.correct.every((id, i) => v[i] === id);
      case 'match': return Object.keys(q.correct).every(k => v[k] === q.correct[k]);
      case 'fill': case 'conv-fill': return q.correct.every((w, i) => v[i] === w);
    }
  }
  function score() {
    const ok = Q.filter(q => prog.answers[q.id] && prog.answers[q.id].ok).length;
    return { ok, pct: Math.round(ok / Q.length * 100) };
  }

  /* ---------- Piezas de interfaz ---------- */
  const header = () => `
    <div class="rounded-2xl bg-navy text-white px-6 py-5 shadow-lg">
      <p class="text-brand font-extrabold text-xs">SOCIALES</p>
      <h2 class="font-black text-xl sm:text-2xl">INTRODUCCIÓN AL CAMPO LABORAL</h2>
      <p class="mt-2 text-sm text-white/90 leading-relaxed"><strong>Instrucciones:</strong> Lee cada situación y selecciona, ordena o relaciona las respuestas según corresponda. En algunas actividades tendrás que escribir una respuesta propia. Después de cada ejercicio recibirás retroalimentación para identificar qué hiciste correctamente y qué puedes mejorar.</p>
    </div>`;

  function toloImg(state) {
    if (state === 'ok' || state === 'bad') {
      const src = reduceMotion ? 'assets/tolo/tolo_principal.svg' : (state === 'ok' ? 'assets/tolo/tolo_correcto.gif' : 'assets/tolo/tolo_incorrecto.gif');
      return `<img src="${src}" alt="${state === 'ok' ? 'Tolo celebra tu respuesta correcta' : 'Tolo te anima a intentarlo de nuevo'}" class="w-24 sm:w-28 h-24 sm:h-28 object-contain" width="112" height="112">`;
    }
    return `<img src="assets/tolo/tolo_principal.svg" alt="Tolo, tu guía" class="w-24 sm:w-28" width="112" height="98">`;
  }

  function progressBar(idx, checked) {
    const done = idx + (checked ? 1 : 0);
    return `<div class="mt-5">
      <div class="flex justify-between text-xs font-extrabold text-navy mb-1"><span>Actividad ${idx + 1} de ${Q.length}</span><span>${Math.round(done / Q.length * 100)}%</span></div>
      <div class="h-3 rounded-full bg-navy/15 overflow-hidden" role="progressbar" aria-valuemin="0" aria-valuemax="${Q.length}" aria-valuenow="${done}" aria-label="Avance del curso">
        <div class="h-full bg-brand rounded-full transition-all duration-500" style="width:${done / Q.length * 100}%"></div>
      </div></div>`;
  }

  /* Cuerpo de respuesta por tipo */
  function bodyHTML(q, a) {
    const checked = !!(a && a.checked), v = a ? a.value : undefined;
    const dis = checked ? 'disabled' : '';
    switch (q.type) {
      case 'multiple': case 'conv':
        return `<div role="radiogroup" aria-label="Opciones de respuesta" class="space-y-3">` + q.options.map((o, i) => {
          let cls = 'opt';
          if (checked) { if (i === q.correct) cls += ' ok'; else if (i === v) cls += ' bad'; }
          else if (i === v) cls += ' sel';
          return `<button type="button" role="radio" aria-checked="${i === v}" data-opt="${i}" class="${cls}" ${dis}><span class="letter">${LETTERS[i]}</span><span>${esc(o)}</span></button>`;
        }).join('') + `</div>`;

      case 'tf':
        return `<div role="radiogroup" aria-label="Verdadero o falso" class="flex gap-4">` + [[false, 'FALSO'], [true, 'VERDADERO']].map(([val, label]) => {
          let cls = 'tf';
          if (checked) { if (val === q.correct) cls += ' ok'; else if (val === v) cls += ' bad'; }
          else if (val === v) cls += ' sel';
          return `<button type="button" role="radio" aria-checked="${val === v}" data-tf="${val}" class="${cls}" ${dis}>${label}</button>`;
        }).join('') + `</div>`;

      case 'order': {
        const order = Array.isArray(v) ? v : q.start;
        return `<ol id="orderList" class="space-y-2" aria-label="Lista ordenable">` + order.map((id, i) => {
          const it = q.items.find(x => x.id === id);
          let cls = 'bg-white', badge = 'bg-navy/10 text-navy';
          if (checked) { const good = q.correct[i] === id; cls = good ? 'bg-[#dff3e7] ring-2 ring-[#2E8B57]' : 'bg-[#fbe3e0] ring-2 ring-[#C8453B]'; badge = good ? 'bg-[#2E8B57] text-white' : 'bg-[#C8453B] text-white'; }
          return `<li class="flex items-center gap-3 rounded-xl px-3 py-2.5 ${cls}" data-id="${id}" ${checked ? '' : 'draggable="true"'}>
            <span class="${checked ? '' : 'cursor-grab'} text-navy/60 select-none" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 8h14M5 12h14M5 16h14"/></svg></span>
            <span class="flex-none w-7 h-7 rounded-full grid place-items-center font-extrabold text-sm ${badge}">${i + 1}</span>
            <span class="flex-1 text-navy font-semibold text-[15px]">${esc(it.text)}</span>
            ${checked ? '' : `<span class="flex flex-col gap-1">
              <button type="button" data-move="up" data-i="${i}" class="grid place-items-center w-7 h-6 rounded bg-navy/10 text-navy hover:bg-brand disabled:opacity-30" aria-label="Subir: ${esc(it.text)}" ${i === 0 ? 'disabled' : ''}>▲</button>
              <button type="button" data-move="down" data-i="${i}" class="grid place-items-center w-7 h-6 rounded bg-navy/10 text-navy hover:bg-brand disabled:opacity-30" aria-label="Bajar: ${esc(it.text)}" ${i === order.length - 1 ? 'disabled' : ''}>▼</button></span>`}
          </li>`;
        }).join('') + `</ol>`;
      }

      case 'match': {
        const pairs = v || {};
        const rightOwner = {}; Object.keys(pairs).forEach(l => rightOwner[pairs[l]] = l);
        const badge = n => `<span class="pair-badge" style="background:${PAIR_COLORS[(+n - 1) % 4]}">${n}</span>`;
        const left = q.left.map(l => {
          const paired = pairs[l.id];
          let st = 'bg-white', extra = '';
          if (selLeft === l.id && !checked) st = 'bg-white ring-4 ring-brand';
          if (checked) st = q.correct[l.id] === paired ? 'bg-[#dff3e7] ring-2 ring-[#2E8B57]' : 'bg-[#fbe3e0] ring-2 ring-[#C8453B]';
          return `<button type="button" data-left="${l.id}" class="flex items-center gap-3 text-left rounded-xl px-3 py-2.5 text-navy font-semibold text-[15px] ${st}" ${dis} aria-label="${esc(l.text)}${paired ? ', emparejado con ' + paired : ''}">
            ${badge(l.id)}<span class="flex-1">${esc(l.text)}</span>${paired ? `<span class="font-extrabold text-navy/70" aria-hidden="true">→ ${paired}</span>` : ''}</button>`;
        }).join('');
        const right = q.right.map(r => {
          const owner = rightOwner[r.id];
          let st = 'bg-white';
          if (checked && owner) st = q.correct[owner] === r.id ? 'bg-[#dff3e7] ring-2 ring-[#2E8B57]' : 'bg-[#fbe3e0] ring-2 ring-[#C8453B]';
          return `<button type="button" data-right="${r.id}" class="flex items-center gap-3 text-left rounded-xl px-3 py-2.5 text-navy font-semibold text-[15px] ${st}" ${dis}>
            <span class="flex-none w-7 h-7 rounded-full grid place-items-center font-extrabold text-sm bg-navy/10">${r.id}</span><span class="flex-1">${esc(r.text)}</span>${owner ? badge(owner) : ''}</button>`;
        }).join('');
        return `<p class="text-sm text-navy/80 mb-3">${checked ? '' : (selLeft ? 'Ahora elige la pareja en la columna derecha.' : 'Elige un elemento de la izquierda y luego su pareja de la derecha. Toca un elemento emparejado para deshacerlo.')}</p>
          <div class="grid sm:grid-cols-2 gap-x-6 gap-y-3"><div class="space-y-3">${left}</div><div class="space-y-3">${right}</div></div>`;
      }

      case 'fill': case 'conv-fill': {
        const vals = Array.isArray(v) ? v : [];
        const html = esc(q.template).replace(/\{(\d)\}/g, (_, n) => {
          const i = +n - 1; let cls = 'blank';
          if (checked) cls += vals[i] === q.correct[i] ? ' ok' : ' bad';
          return `<select data-blank="${i}" class="${cls}" aria-label="Espacio ${n}" ${dis}><option value="">Elige…</option>` +
            q.bank.map(w => `<option value="${esc(w)}" ${vals[i] === w ? 'selected' : ''}>${esc(w)}</option>`).join('') + `</select>`;
        });
        return `<p class="bg-white rounded-xl px-4 py-4 text-navy font-semibold leading-[2.6]">${html}</p>`;
      }
    }
  }

  function correctAnswerText(q) {
    switch (q.type) {
      case 'multiple': case 'conv': return `${LETTERS[q.correct]}. ${q.options[q.correct]}`;
      case 'tf': return q.correct ? 'Verdadero' : 'Falso';
      case 'order': return '<ol class="list-decimal pl-5 mt-1 space-y-0.5">' + q.correct.map(id => `<li>${esc(q.items.find(i => i.id === id).text)}</li>`).join('') + '</ol>';
      case 'match': return '<ul class="mt-1 space-y-0.5">' + q.left.map(l => `<li>${l.id} → ${q.correct[l.id]}. ${esc(q.right.find(r => r.id === q.correct[l.id]).text)}</li>`).join('') + '</ul>';
      case 'fill': case 'conv-fill': return q.correct.join(' / ');
    }
  }

  /* ---------- Render de pregunta ---------- */
  function renderQuestion() {
    const idx = prog.current, q = Q[idx], a = prog.answers[q.id], checked = !!(a && a.checked);
    const ready = checked || isAnswered(q, a ? a.value : (q.type === 'order' ? q.start : undefined));
    const isConv = q.type === 'conv' || q.type === 'conv-fill';
    const hints = { multiple: 'Selecciona una respuesta.', tf: 'Indica si el enunciado es verdadero o falso.', order: 'Arrastra los elementos o usa las flechas para ordenarlos.', match: '', fill: 'Elige la palabra que completa cada espacio.', conv: 'Tu turno: selecciona la respuesta más adecuada.', 'conv-fill': (q.lead || '') };

    const prompt = isConv
      ? `<div class="flex-1"><div class="relative bg-white rounded-2xl rounded-tl-sm px-5 py-4 text-navy font-extrabold leading-relaxed shadow-sm">«${esc(q.prompt)}»</div>
         <p class="mt-3 text-sm font-bold text-navy/80">${hints[q.type]}</p></div>`
      : `<div class="flex-1"><p class="text-navy font-extrabold text-lg leading-relaxed">${esc(q.prompt)}</p><p class="mt-1 text-sm text-navy/70">${hints[q.type]}</p></div>`;

    const feedback = checked ? `
      <div class="pop mt-6 rounded-2xl px-5 py-4 ${a.ok ? 'bg-[#dff3e7] border-2 border-[#2E8B57]' : 'bg-[#fbe3e0] border-2 border-[#C8453B]'}" role="status">
        <p class="font-black text-navy">${a.ok ? '¡Correcto!' : 'Todavía no. Esta es la respuesta correcta:'}</p>
        ${a.ok ? '' : `<div class="mt-1 text-navy font-semibold text-[15px]">${correctAnswerText(q)}</div>`}
        <p class="mt-2 text-sm text-ink leading-relaxed">${esc(q.feedback)}</p>
      </div>` : '';

    const last = idx === Q.length - 1;
    app.innerHTML = `
      ${header()}
      ${progressBar(idx, checked)}
      <section class="mt-5 rounded-2xl bg-sand/50 p-5 sm:p-7" aria-label="Actividad ${idx + 1}">
        ${isConv ? `<div class="bg-white/70 rounded-xl px-4 py-3 mb-5 text-sm text-navy"><strong>CONTEXTO:</strong> ${esc(q.context)}</div>` : ''}
        <div class="flex items-start gap-4 mb-6">
          <div class="flex-none" id="tolo">${toloImg(checked ? (a.ok ? 'ok' : 'bad') : 'idle')}</div>
          ${prompt}
        </div>
        ${bodyHTML(q, a ? a : (q.type === 'order' ? { value: q.start } : null))}
        ${feedback}
      </section>
      <div class="mt-5 flex items-center justify-between gap-3">
        <button type="button" id="prev" class="btn btn-dark" ${idx === 0 ? 'disabled' : ''}>← Anterior</button>
        ${checked
          ? `<button type="button" id="next" class="btn btn-primary">${last ? 'Terminar' : 'Siguiente →'}</button>`
          : `<button type="button" id="check" class="btn btn-primary" ${ready ? '' : 'disabled'}>Comprobar</button>`}
      </div>`;
    bind(q);
    if (checked) { const f = app.querySelector('[role=status]'); if (f && window.__ftScroll) f.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' }); }
  }

  /* ---------- Interacción ---------- */
  function setValue(q, value) {
    const old = prog.answers[q.id];
    if (old && old.checked) return;
    prog.answers[q.id] = { value, checked: false, ok: false };
    save();
    renderQuestion();
  }
  function curValue(q) { const a = prog.answers[q.id]; return a ? a.value : (q.type === 'order' ? q.start.slice() : undefined); }

  function bind(q) {
    const $ = s => app.querySelector(s), $$ = s => [...app.querySelectorAll(s)];
    $('#prev').onclick = () => { if (prog.current > 0) { prog.current--; selLeft = null; save(); renderQuestion(); window.scrollTo({ top: 0 }); } };
    const chk = $('#check');
    if (chk) chk.onclick = () => {
      const v = curValue(q);
      prog.answers[q.id] = { value: v, checked: true, ok: isCorrect(q, v) };
      selLeft = null; window.__ftScroll = true; save(); renderQuestion(); window.__ftScroll = false;
    };
    const nxt = $('#next');
    if (nxt) nxt.onclick = () => {
      if (prog.current < Q.length - 1) { prog.current++; save(); renderQuestion(); window.scrollTo({ top: 0 }); }
      else finish();
    };

    $$('[data-opt]').forEach(b => b.onclick = () => setValue(q, +b.dataset.opt));
    $$('[data-tf]').forEach(b => b.onclick = () => setValue(q, b.dataset.tf === 'true'));

    $$('[data-blank]').forEach(s => s.onchange = () => {
      const v = (Array.isArray(curValue(q)) ? curValue(q) : []).slice();
      v[+s.dataset.blank] = s.value; for (let i = 0; i < q.correct.length; i++) if (!v[i]) v[i] = '';
      const ready = q.correct.every((_, i) => v[i]);
      prog.answers[q.id] = { value: ready ? v : v, checked: false, ok: false }; save(); renderQuestion();
      const el = app.querySelector(`[data-blank="${s.dataset.blank}"]`); if (el) el.focus();
    });

    // Relacionar columnas
    $$('[data-left]').forEach(b => b.onclick = () => {
      const pairs = Object.assign({}, curValue(q) || {}), id = b.dataset.left;
      if (pairs[id]) { delete pairs[id]; selLeft = null; return setValue(q, pairs); }
      selLeft = selLeft === id ? null : id; renderQuestion();
      const el = app.querySelector(`[data-left="${id}"]`); if (el) el.focus();
    });
    $$('[data-right]').forEach(b => b.onclick = () => {
      const id = b.dataset.right, pairs = Object.assign({}, curValue(q) || {});
      const owner = Object.keys(pairs).find(l => pairs[l] === id);
      if (owner && !selLeft) { delete pairs[owner]; return setValue(q, pairs); }
      if (!selLeft) return;
      if (owner) delete pairs[owner];
      pairs[selLeft] = id; selLeft = null; setValue(q, pairs);
    });

    // Ordenar
    const list = $('#orderList');
    if (list && !(prog.answers[q.id] && prog.answers[q.id].checked)) {
      const move = (from, to) => {
        const v = curValue(q); if (to < 0 || to >= v.length) return;
        v.splice(to, 0, v.splice(from, 1)[0]); setValue(q, v);
      };
      $$('[data-move]').forEach(b => b.onclick = () => {
        const i = +b.dataset.i, to = b.dataset.move === 'up' ? i - 1 : i + 1;
        move(i, to);
        const nb = app.querySelector(`[data-move="${b.dataset.move}"][data-i="${to}"]`); if (nb) nb.focus();
      });
      let dragId = null;
      $$('#orderList li').forEach(li => {
        li.addEventListener('dragstart', e => { dragId = li.dataset.id; li.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', dragId); });
        li.addEventListener('dragend', () => li.classList.remove('dragging'));
        li.addEventListener('dragover', e => { e.preventDefault(); li.classList.add('drag-over'); });
        li.addEventListener('dragleave', () => li.classList.remove('drag-over'));
        li.addEventListener('drop', e => {
          e.preventDefault(); li.classList.remove('drag-over');
          const v = curValue(q), from = v.indexOf(dragId), to = v.indexOf(li.dataset.id);
          if (from > -1 && to > -1 && from !== to) move(from, to);
        });
      });
    }
  }

  /* ---------- Resultado ---------- */
  function finish() {
    const s = score();
    prog.status = 'completed'; prog.lastScore = s.pct; prog.best = Math.max(prog.best || 0, s.pct);
    prog.attempts = (prog.attempts || 0) + 1; prog.completedAt = Date.now(); save();
    view = 'result'; renderResult(); window.scrollTo({ top: 0 });
  }

  function renderResult() {
    const s = score();
    const msg = s.pct >= 90 ? '¡Excelente! Dominas lo esencial para dar tus primeros pasos en el campo laboral.'
      : s.pct >= 70 ? '¡Muy bien! Ya cuentas con una base sólida. Repasa las actividades que fallaste para reforzarla.'
      : 'Buen comienzo. Repite el curso para reforzar los temas donde tuviste dudas; cada intento te ayuda a mejorar.';
    const aes = Object.keys(FT_AE).map(k => {
      const qs = Q.filter(q => q.ae === k), ok = qs.filter(q => prog.answers[q.id] && prog.answers[q.id].ok).length;
      return { k, total: qs.length, ok };
    });
    const r = 90, circ = Math.PI * r;
    app.innerHTML = `
      <div class="rounded-2xl bg-navy text-white px-6 py-4 shadow-lg">
        <p class="text-brand font-extrabold text-xs">SOCIALES</p>
        <h2 class="font-black text-xl sm:text-2xl">INTRODUCCIÓN AL CAMPO LABORAL</h2>
      </div>
      <section class="mt-5 rounded-2xl bg-sand/50 p-6 sm:p-10 text-center pop">
        <h2 class="text-navy font-black text-3xl sm:text-4xl">COMPLETASTE ESTE CURSO</h2>
        <div class="mt-6 grid sm:grid-cols-2 gap-6 items-center max-w-2xl mx-auto">
          <div class="flex items-center gap-3 justify-center">
            <img src="assets/tolo/tolo_principal.svg" alt="Tolo" class="w-28" width="112" height="98">
            <p class="bg-brand text-navy font-bold rounded-2xl rounded-bl-sm px-4 py-3 text-sm text-left leading-snug">${esc(msg)}</p>
          </div>
          <div>
            <svg viewBox="0 0 200 112" class="w-full max-w-[260px] mx-auto" role="img" aria-label="Resultado: ${s.pct} por ciento">
              <path d="M10 100 A90 90 0 0 1 190 100" fill="none" stroke="#25255F" stroke-opacity=".15" stroke-width="18" stroke-linecap="round"/>
              <path d="M10 100 A90 90 0 0 1 190 100" fill="none" stroke="#ED8923" stroke-width="18" stroke-linecap="round" stroke-dasharray="${circ * s.pct / 100} ${circ}"/>
              <text x="100" y="92" text-anchor="middle" font-size="34" font-weight="900" fill="#25255F" font-family="Raleway,sans-serif">${s.pct}%</text>
            </svg>
            <p class="text-navy font-extrabold -mt-1">${s.ok} de ${Q.length} actividades correctas</p>
            ${prog.best != null ? `<p class="text-sm text-ink">Mejor resultado: ${prog.best}% · Intentos: ${prog.attempts}</p>` : ''}
          </div>
        </div>

        <details class="mt-8 max-w-2xl mx-auto text-left bg-white rounded-xl px-5 py-3">
          <summary class="cursor-pointer font-extrabold text-navy">Resultado por aprendizaje</summary>
          <ul class="mt-3 space-y-2 text-sm text-navy">
            ${aes.map(a => `<li class="flex items-center gap-3"><span class="flex-1"><strong>${a.k}.</strong> ${esc(FT_AE[a.k])}</span><span class="font-extrabold ${a.ok === a.total ? 'text-[#2E8B57]' : 'text-[#C8453B]'}">${a.ok}/${a.total}</span></li>`).join('')}
          </ul>
        </details>

        <div class="mt-8 flex flex-wrap gap-4 justify-center">
          <button type="button" id="retry" class="btn btn-dark">Intentar de nuevo</button>
          <a href="academia.html" class="btn btn-primary">Ir al Aula Virtual</a>
        </div>
      </section>`;
    document.getElementById('retry').onclick = () => { prog = fresh(prog); save(); view = 'question'; selLeft = null; renderQuestion(); window.scrollTo({ top: 0 }); };
  }

  if (view === 'result') renderResult(); else renderQuestion();
})();
