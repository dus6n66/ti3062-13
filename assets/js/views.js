/* ============================================================
   TI3062 · Vistas de las secciones
   Renderizado declarativo desde TI.state. Sin dependencias.
   ============================================================ */
(function () {
  'use strict';
  const TI = window.TI3062;
  if (!TI) return;
  const V = TI.views = TI.views || {};
  const E = TI.esc;
  const I = TI.icon;

  /* ---------------------------- helpers ---------------------------- */
  function head(sec, actions) {
    return '<div class="page-head">' +
      '<div><div class="eyebrow"><span class="line"></span>' + E(sec.kicker) + '</div>' +
      '<h1>' + E(sec.title) + '</h1><p>' + E(sec.subtitle) + '</p></div>' +
      '<div class="page-actions">' + (actions || '') + '</div></div>';
  }
  function card(title, body, opts) {
    opts = opts || {};
    return '<section class="card' + (opts.className ? ' ' + opts.className : '') + '">' +
      (opts.noHead ? '' : '<div class="card-head"><div><h2>' + (opts.icon ? I(opts.icon, 16) : '') + E(title) + '</h2>' +
        (opts.hint ? '<div class="hint">' + E(opts.hint) + '</div>' : '') + '</div>' +
        (opts.actions ? '<div class="head-actions">' + opts.actions + '</div>' : '') + '</div>') +
      '<div class="card-body">' + body + '</div></section>';
  }
  function btn(label, action, opts) {
    opts = opts || {};
    return '<button type="button" class="btn ' + (opts.kind || 'ghost') + (opts.sm ? ' sm' : '') + '" data-action="' + E(action) + '"' +
      (opts.col ? ' data-col="' + E(opts.col) + '"' : '') +
      (opts.idx != null ? ' data-idx="' + E(opts.idx) + '"' : '') +
      (opts.title ? ' title="' + E(opts.title) + '"' : '') + '>' +
      (opts.icon ? I(opts.icon, opts.sm ? 13 : 15) : '') + E(label) + '</button>';
  }
  function iconBtn(label, action, opts) {
    opts = opts || {};
    return '<button type="button" class="icon-btn" data-action="' + E(action) + '"' +
      (opts.col ? ' data-col="' + E(opts.col) + '"' : '') +
      (opts.idx != null ? ' data-idx="' + E(opts.idx) + '"' : '') +
      ' title="' + E(label) + '" aria-label="' + E(label) + '">' + I(opts.icon || 'edit', 15) + '</button>';
  }
  function empty(text, icon) {
    return '<div class="empty-state">' + I(icon || 'info', 30) + '<b>' + E(text || 'Sin registros') + '</b><span>Agrega información para que aparezca aquí y en el PDF.</span></div>';
  }
  function ring(p, label, small) {
    return '<div class="ring' + (small ? ' small' : '') + '" style="--p:' + TI.clamp(p, 0, 100) + '">' +
      '<div class="ring-core"><b>' + p + '<span>%</span></b>' + (small ? '' : '<small>' + E(label || 'Preparación') + '</small>') + '</div></div>';
  }
  function dateLong(d) { return TI.fmtDate(d, 'long'); }
  function monthShort(iso) {
    const d = TI.dateObj(iso);
    return d ? d.toLocaleDateString('es-CL', { month: 'short' }).replace('.', '') + ' ' + d.getFullYear() : '—';
  }
  function initials(name) {
    const parts = String(name || '').replace(/[():]/g, ' ').split(/\s+/).filter(Boolean);
    return (parts[0] || '?').slice(0, 1).toUpperCase() + (parts[1] ? parts[1].slice(0, 1).toUpperCase() : '');
  }
  function metaLine(icon, text) {
    return '<span class="meta-chip">' + I(icon, 12) + '<b>' + E(text) + '</b></span>';
  }

  /* ---------------------------- chrome ---------------------------- */
  V.badgeCount = function (id, S) {
    switch (id) {
      case 'planificacion': return S.tasks.length;
      case 'problematica': return S.reqs.length;
      case 'cloud': return S.providers.length;
      case 'nist': return S.controls.length;
      case 'bitacora': return S.logs.length;
      case 'validacion': return S.tests.length;
      case 'gobierno': return S.gov.length;
      case 'documento': return 0;
      default: return 0;
    }
  };

  V.renderChrome = function () {
    const S = TI.stats || TI.computeStats();
    const nav = document.getElementById('nav-list');
    if (nav) {
      let group = '';
      nav.innerHTML = TI.SECTIONS.map(function (s) {
        let html = '';
        if (s.id === 'resumen' && group !== 'inicio') { group = 'inicio'; html += '<div class="nav-label">Inicio</div>'; }
        if (s.id === 'planificacion' && group !== 'gestion') { group = 'gestion'; html += '<div class="nav-label">Gestión</div>'; }
        if (s.id === 'bitacora' && group !== 'evidencia') { group = 'evidencia'; html += '<div class="nav-label">Evidencia y cierre</div>'; }
        const count = V.badgeCount(s.id, S);
        return html + '<button type="button" class="nav-item' + (TI.ui.section === s.id ? ' is-active' : '') + '" data-nav="' + s.id + '">' +
          I(s.icon, 17) + '<span>' + E(s.label) + '</span>' +
          (count ? '<span class="nav-count">' + count + '</span>' : '') + '</button>';
      }).join('');
    }
    const sp = document.getElementById('side-progress');
    if (sp) {
      sp.innerHTML = '<div class="sp-top"><span>Avance del proyecto</span><b>' + S.progress + '%</b></div>' +
        '<div class="sp-bar"><i style="width:' + S.progress + '%"></i></div>' +
        '<div class="sp-meta"><span>' + S.done + '/' + S.tasks.length + ' tareas</span><span>' + S.controlsImpl + '/' + S.controls.length + ' controles</span></div>';
    }
    const sec = TI.sectionById(TI.ui.section);
    const kicker = document.getElementById('topbar-kicker');
    const title = document.getElementById('topbar-title');
    if (kicker) kicker.textContent = sec.kicker;
    if (title) title.textContent = sec.title;
    document.title = sec.title + ' · TI3062 NN 13';
  };

  /* --------------------------- dashboard --------------------------- */
  function donut(S) {
    const total = S.tasks.length || 1;
    const items = [
      { k: 'Completada', c: '#b8ff6a', label: 'Completadas' },
      { k: 'En curso', c: '#a174ff', label: 'En curso' },
      { k: 'Pendiente', c: '#6b5a86', label: 'Pendientes' },
      { k: 'Bloqueada', c: '#ff5f7e', label: 'Bloqueadas' }
    ];
    let offset = 0;
    const circles = items.map(function (it) {
      const n = S.byStatus[it.k] || 0;
      const pct = (n / total) * 100;
      const c = '<circle cx="21" cy="21" r="15.915" fill="none" stroke="' + it.c + '" stroke-width="3.6" pathLength="100" ' +
        'stroke-dasharray="' + pct.toFixed(2) + ' 100" stroke-dashoffset="' + (-offset).toFixed(2) + '" stroke-linecap="butt"/>';
      offset += pct;
      return c;
    }).join('');
    return '<div class="donut"><svg viewBox="0 0 42 42" aria-hidden="true">' +
      '<circle cx="21" cy="21" r="15.915" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="3.6"/>' +
      circles + '</svg><div class="donut-core"><b>' + S.progress + '%</b><span>avance</span></div></div>' +
      '<div class="legend">' + items.map(function (it) {
        const n = S.byStatus[it.k] || 0;
        return '<div class="legend-row"><span class="legend-dot" style="background:' + it.c + ';color:' + it.c + '"></span>' +
          '<span class="lbl">' + it.label + '</span><b>' + n + '</b><small>' + TI.pct(n, total) + '%</small></div>';
      }).join('') + '</div>';
  }

  function checkList(S) {
    return '<div class="check-list">' + S.checks.map(function (c) {
      return '<div class="check-row' + (c.ok ? '' : ' bad') + '"><span class="ck">' + I(c.ok ? 'check' : 'x', 10) + '</span>' +
        '<span class="ck-txt"><b>' + E(c.label) + '</b><small>' + E(c.detail) + '</small></span></div>';
    }).join('') + '</div>';
  }

  V.renderResumen = function () {
    const S = TI.stats;
    const meta = S.meta;
    const hero = '<section class="hero"><div class="hero-main">' +
      '<span class="chip acid"><span class="dot"></span>Evaluación 4 · Proyecto Integrador</span>' +
      '<h1>' + E(meta.tema || 'Proyecto Integrador de Seguridad') + '</h1>' +
      '<p class="hero-sub">' + E(meta.resumen || 'Sistema de gestión del proyecto con planificación, evidencias, controles NIST y documento técnico generado desde los datos.') + '</p>' +
      '<div class="hero-meta">' +
        metaLine('user', meta.estudiante || 'Sin registrar') +
        metaLine('fingerprint', 'NN ' + (meta.numeroLista || '13')) +
        metaLine('layers', 'VPC-13 · 10.13.0.0/16') +
        metaLine('cloud', 'AWS Academy · us-east-1a') +
        metaLine('shield', S.controls.length + ' controles NIST') +
      '</div>' +
      '<div class="hero-actions">' +
        btn('Ver planificación', 'nav-plan', { kind: 'primary', icon: 'calendar' }) +
        btn('Generar PDF', 'generate-pdf', { kind: 'ghost', icon: 'download' }) +
        btn('Editar portada', 'edit-meta', { kind: 'ghost', icon: 'edit' }) +
      '</div></div>' +
      '<aside class="hero-aside"><div class="sync-card">' +
        ring(S.readiness, 'Preparación') +
        '<div class="sync-label">Estado del entregable</div>' +
        '<div class="sync-sub">' + (S.readiness >= 85 ? 'Listo para revisión final' : S.readiness >= 60 ? 'Avance sólido, faltan detalles' : 'Completa los módulos pendientes') + '</div>' +
        '<div class="hero-mini-grid" style="margin-top:14px">' +
          '<div class="hero-mini"><b>' + S.done + '/' + S.tasks.length + '</b><span>Tareas</span></div>' +
          '<div class="hero-mini"><b>' + S.testsApproved + '/' + S.tests.length + '</b><span>Pruebas</span></div>' +
          '<div class="hero-mini"><b>' + S.evidenceCount + '</b><span>Evidencias</span></div>' +
          '<div class="hero-mini"><b>' + S.residual.Alto + '</b><span>Riesgo alto</span></div>' +
        '</div></div></aside></section>';

    const kpis = '<div class="kpi-grid">' +
      '<div class="kpi green"><div class="kpi-top"><span class="kpi-icon">' + I('activity', 15) + '</span><span class="kpi-tag">Avance</span></div>' +
        '<div class="kpi-value">' + S.progress + '<small>%</small></div><div class="kpi-label">Tareas completadas</div>' +
        '<div class="kpi-bar"><i style="width:' + S.progress + '%"></i></div><div class="kpi-foot"><span>' + S.done + ' de ' + S.tasks.length + '</span><span>' + S.hitos.length + ' hitos</span></div></div>' +
      '<div class="kpi violet"><div class="kpi-top"><span class="kpi-icon">' + I('shield', 15) + '</span><span class="kpi-tag">NIST</span></div>' +
        '<div class="kpi-value">' + S.controlsImpl + '<small>/' + S.controls.length + '</small></div><div class="kpi-label">Controles implementados</div>' +
        '<div class="kpi-bar"><i style="width:' + TI.pct(S.controlsImpl, S.controls.length) + '%"></i></div><div class="kpi-foot"><span>' + S.layers.map(function (l) { return l.implemented; }).join(' · ') + '</span><span>4 capas</span></div></div>' +
      '<div class="kpi green"><div class="kpi-top"><span class="kpi-icon">' + I('checkCircle', 15) + '</span><span class="kpi-tag">Pruebas</span></div>' +
        '<div class="kpi-value">' + S.testsApproved + '<small>/' + S.tests.length + '</small></div><div class="kpi-label">Validaciones aprobadas</div>' +
        '<div class="kpi-bar"><i style="width:' + TI.pct(S.testsApproved, S.tests.length) + '%"></i></div><div class="kpi-foot"><span>' + S.findings.length + ' hallazgos</span><span>' + S.testsFailed + ' fallidas</span></div></div>' +
      '<div class="kpi amber"><div class="kpi-top"><span class="kpi-icon">' + I('alertTriangle', 15) + '</span><span class="kpi-tag">Riesgos</span></div>' +
        '<div class="kpi-value">' + S.risks.length + '</div><div class="kpi-label">Riesgos identificados</div>' +
        '<div class="kpi-bar"><i style="width:' + TI.pct(S.residual.Bajo, S.risks.length) + '%"></i></div><div class="kpi-foot"><span>' + S.residual.Bajo + ' residual bajo</span><span>' + S.residual.Medio + ' medio</span></div></div>' +
      '<div class="kpi violet"><div class="kpi-top"><span class="kpi-icon">' + I('fingerprint', 15) + '</span><span class="kpi-tag">Gobierno</span></div>' +
        '<div class="kpi-value">' + S.govScore + '<small>%</small></div><div class="kpi-label">Madurez de gobierno TI</div>' +
        '<div class="kpi-bar"><i style="width:' + S.govScore + '%"></i></div><div class="kpi-foot"><span>' + S.gov.length + ' dimensiones</span><span>' + S.improvements.length + ' mejoras</span></div></div>' +
      '</div>';

    const dashboard = '<div class="dash-grid">' +
      '<div class="stack">' +
        card('Distribución de tareas', '<div class="donut-wrap">' + donut(S) + '</div>' +
          '<div class="role-bars">' + S.roles.map(function (r) {
            return '<div class="role-bar"><span>' + E(r.role) + '</span><div class="role-track"><i style="width:' + r.progress + '%;--role-color:' + TI.roleColor(r.role) + '"></i></div><b>' + r.done + '/' + r.total + '</b></div>';
          }).join('') + '</div>', { icon: 'activity', hint: 'Calculado desde las tareas y sus estados.' }) +
        card('Hitos del proyecto', '<div class="milestone-mini-list">' + S.milestoneStats.map(function (m) {
          return '<div class="milestone-mini"><div class="milestone-mini-top"><b>' + E(m.id + ' · ' + m.nombre) + '</b><span>' + m.progress + '%</span></div>' +
            '<div class="bar"><i style="width:' + m.progress + '%"></i></div>' +
            '<div class="dates"><span>' + E(TI.fmtDate(m.inicio)) + '</span><span>' + m.done + '/' + m.total + ' tareas</span><span>' + E(TI.fmtDate(m.fin)) + '</span></div></div>';
        }).join('') + '</div>', { icon: 'calendar', actions: btn('Ver planificación', 'nav-plan', { sm: true, icon: 'arrowRight' }) }) +
        '<section class="card"><div class="card-head"><div><h2>' + I('alert', 16) + 'Portal SOC-13 — aplicación del caso</h2>' +
          '<div class="hint">La aplicación web es independiente del sistema de gestión y se ejecuta en web-13 con MariaDB en bd-13.</div></div>' +
          '<div class="head-actions">' + btn('Editar app', 'edit-caso', { sm: true, icon: 'edit' }) + '</div></div><div class="card-body">' +
          '<div class="case-banner" style="margin-bottom:0"><span class="cb-mark">' + I('server', 21) + '</span>' +
          '<div class="cb-copy"><b>' + E(S.caso.nombre || 'Portal SOC-13') + '</b><span>' + E(S.caso.stack || '') + '</span></div>' +
          btn('Ver detalle', 'nav-problematica', { sm: true, icon: 'arrowRight', kind: 'soft' }) + '</div>' +
        '</div></section>' +
      '</div>' +
      '<div class="stack">' +
        card('Preparación para la entrega', '<div class="readiness"><div style="flex:0 0 auto">' + ring(S.readiness, 'Preparación', true) + '</div>' +
          '<div class="readiness-copy"><b>' + (S.checks.filter(function (c) { return c.ok; }).length + ' de ' + S.checks.length + ' requisitos verificados') + '</b>' +
          '<span>' + (S.readiness >= 85 ? 'El entregable cubre la pauta; revisa redacción y evidencias.' : 'Aún hay puntos por completar en los módulos.') + '</span></div></div>' +
          checkList(S), { icon: 'checkCircle', actions: btn('Documento', 'nav-documento', { sm: true, icon: 'doc' }) }) +
        card('Actividad reciente', S.sortedLogs.slice(0, 4).map(function (l) {
          const d = TI.dateObj(l.fecha);
          return '<div class="activity-row"><div class="activity-date"><b>' + (d ? String(d.getDate()).padStart(2, '0') : '—') + '</b>' + (d ? d.toLocaleDateString('es-CL', { month: 'short' }).replace('.', '') : '') + '</div>' +
            '<div class="activity-copy"><b>' + E(l.titulo) + '</b><span>' + E(l.instancia + ' · ' + l.responsable + ' · ' + l.control) + '</span></div></div>';
        }).join('') || empty('Sin registros en la bitácora', 'book'), { icon: 'clock', actions: btn('Bitácora', 'nav-bitacora', { sm: true, icon: 'arrowRight' }) }) +
        card('Cobertura por capa', '<div class="layer-mini-grid">' + S.layers.map(function (l) {
          return '<div class="layer-mini"><div class="lm-top"><span>' + E(l.layer) + '</span><b>' + l.implemented + '/' + l.total + '</b></div>' +
            '<div class="lm-name">' + l.controls.map(function (c) { return c.codigo; }).join(' · ') + '</div>' +
            '<div class="lm-track"><i style="width:' + TI.pct(l.implemented, l.total) + '%"></i></div></div>';
        }).join('') + '</div>', { icon: 'layers', actions: btn('NIST', 'nav-nist', { sm: true, icon: 'arrowRight' }) }) +
        card('Riesgos residuales', '<div class="risk-mini-list">' + S.risks.slice(0, 5).map(function (r) {
          return '<div class="risk-mini"><span class="rid">' + E(r.id) + '</span><span class="rtxt">' + E(r.descripcion) + '</span>' + TI.pill(r.residual) + '</div>';
        }).join('') + '</div>', { icon: 'alertTriangle', hint: 'Ordenados por registro. El análisis completo está en Validación.', actions: btn('Ver riesgos', 'nav-validacion', { sm: true, icon: 'arrowRight' }) }) +
      '</div></div>';

    return head(TI.sectionById('resumen'), btn('Exportar JSON', 'export-json', { icon: 'download' }) + btn('Generar PDF', 'generate-pdf', { kind: 'primary', icon: 'doc' })) +
      hero + kpis + dashboard;
  };

  TI.handleAction = (function (orig) {
    return function (action, el, e) {
      if (action === 'nav-plan') { TI.navigate('planificacion'); return; }
      if (action === 'nav-problematica') { TI.navigate('problematica'); return; }
      if (action === 'nav-nist') { TI.navigate('nist'); return; }
      if (action === 'nav-bitacora') { TI.navigate('bitacora'); return; }
      if (action === 'nav-validacion') { TI.navigate('validacion'); return; }
      if (action === 'nav-cloud') { TI.navigate('cloud'); return; }
      if (action === 'nav-documento') { TI.navigate('documento'); return; }
      if (action === 'nav-infra') { TI.navigate('infraestructura'); return; }
      return orig(action, el, e);
    };
  })(TI.handleAction);

  /* -------------------------- planificación -------------------------- */
  function filteredTasks() {
    const F = TI.FILTERS;
    const q = TI.norm(F.taskQ);
    return (TI.state.tareas || []).map(function (t, i) { return { t: t, i: i }; }).filter(function (o) {
      const t = o.t;
      if (F.taskRol && t.rol !== F.taskRol) return false;
      if (F.taskEstado && t.estado !== F.taskEstado) return false;
      if (F.taskHito && t.hito !== F.taskHito) return false;
      if (q && TI.norm([t.id, t.nombre, t.rol, t.responsable, t.hito, t.dependencia, t.estado].join(' ')).indexOf(q) === -1) return false;
      return true;
    });
  }

  function taskTableBody() {
    const rows = filteredTasks();
    if (!rows.length) return '<tr><td colspan="9"><div class="table-empty">No hay tareas que coincidan con los filtros.</div></td></tr>';
    return rows.map(function (o) {
      const t = o.t;
      const h = (TI.state.hitos || []).find(function (x) { return x.id === t.hito; });
      return '<tr><td><span class="mono" style="color:var(--violet-300)">' + E(t.id) + '</span></td>' +
        '<td><span class="strong">' + E(t.nombre) + '</span><span class="sub">' + E(h ? h.nombre : '—') + '</span></td>' +
        '<td>' + E(t.hito) + '</td><td>' + E(t.rol) + '</td><td><span class="tag">' + E(t.responsable) + '</span></td>' +
        '<td class="nowrap">' + E(TI.fmtDate(t.inicio)) + '</td><td class="nowrap">' + E(TI.fmtDate(t.fin)) + '</td>' +
        '<td><span class="code">' + E(t.dependencia || '—') + '</span></td><td>' + TI.pill(t.estado) + '</td>' +
        '<td class="actions">' + iconBtn('Editar tarea', 'edit', { col: 'tareas', idx: o.i }) + iconBtn('Eliminar tarea', 'delete', { col: 'tareas', idx: o.i, icon: 'trash' }) + '</td></tr>';
    }).join('');
  }

  function taskTable() {
    const F = TI.FILTERS;
    const hitoOpts = (TI.state.hitos || []).map(function (h) { return '<option value="' + E(h.id) + '"' + (F.taskHito === h.id ? ' selected' : '') + '>' + E(h.id + ' · ' + h.nombre) + '</option>'; }).join('');
    return '<div class="filters">' +
      '<input class="filter-input" type="search" placeholder="Buscar tarea, responsable o dependencia…" data-filter="taskQ" value="' + E(F.taskQ) + '">' +
      '<select class="filter-select" data-filter="taskRol"><option value="">Todos los roles</option>' +
        ['Administración', 'Desarrollo', 'Auditoría'].map(function (r) { return '<option' + (F.taskRol === r ? ' selected' : '') + '>' + r + '</option>'; }).join('') + '</select>' +
      '<select class="filter-select" data-filter="taskEstado"><option value="">Todos los estados</option>' +
        ['Completada', 'En curso', 'Pendiente', 'Bloqueada'].map(function (r) { return '<option' + (F.taskEstado === r ? ' selected' : '') + '>' + r + '</option>'; }).join('') + '</select>' +
      '<select class="filter-select" data-filter="taskHito"><option value="">Todos los hitos</option>' + hitoOpts + '</select>' +
      '<span class="filter-count" id="task-count">' + filteredTasks().length + ' de ' + (TI.state.tareas || []).length + ' tareas</span></div>' +
      '<div class="table-wrap"><table><thead><tr><th>ID</th><th>Tarea</th><th>Hito</th><th>Rol</th><th>Responsable</th><th>Inicio</th><th>Término</th><th>Dep.</th><th>Estado</th><th></th></tr></thead>' +
      '<tbody id="task-table-body">' + taskTableBody() + '</tbody></table></div>';
  }

  function gantt() {
    const tasks = (TI.state.tareas || []).slice().sort(function (a, b) { return String(a.inicio).localeCompare(String(b.inicio)); });
    if (!tasks.length) return empty('Sin tareas para graficar', 'calendar');
    const dates = [];
    tasks.forEach(function (t) { if (t.inicio) dates.push(TI.dateObj(t.inicio)); if (t.fin) dates.push(TI.dateObj(t.fin)); });
    const valid = dates.filter(Boolean);
    if (!valid.length) return empty('Sin fechas válidas', 'calendar');
    const min = new Date(Math.min.apply(null, valid.map(function (d) { return d.getTime(); })));
    const max = new Date(Math.max.apply(null, valid.map(function (d) { return d.getTime(); })));
    const span = Math.max(1, (max - min) / 86400000);
    const ticks = [0, 0.25, 0.5, 0.75, 1].map(function (p) {
      const d = new Date(min.getTime() + span * 86400000 * p);
      return d.toLocaleDateString('es-CL', { day: '2-digit', month: 'short' }).replace('.', '');
    });
    return '<div class="gantt-wrap"><div class="gantt-inner">' +
      '<div class="gantt-scale"><span class="gantt-scale-label">Tarea / rol</span><div class="gantt-months">' +
      ticks.map(function (t) { return '<span>' + E(t) + '</span>'; }).join('') + '</div></div>' +
      tasks.map(function (t) {
        const a = TI.dateObj(t.inicio), b = TI.dateObj(t.fin) || a;
        if (!a) return '';
        const left = TI.clamp(((a - min) / 86400000) / span * 100, 0, 100);
        const width = TI.clamp((Math.max(1, (b - a) / 86400000) / span) * 100, 1.2, 100 - left);
        return '<div class="gantt-row"><div class="gantt-label"><span class="gid">' + E(t.id) + '</span><span class="gname" title="' + E(t.nombre) + '">' + E(t.nombre) + '</span></div>' +
          '<div class="gantt-track"><div class="gantt-bar ' + TI.roleClass(t.rol) + (t.estado === 'Completada' ? '' : ' is-pending') + '" style="left:' + left.toFixed(2) + '%;width:' + width.toFixed(2) + '%" title="' + E(t.nombre + ' · ' + t.inicio + ' → ' + t.fin) + '"></div></div></div>';
      }).join('') +
      '<div class="gantt-legend"><span><i style="background:#b69cff"></i>Administración</span><span><i style="background:#b8ff6a"></i>Desarrollo</span><span><i style="background:#ffc857"></i>Auditoría</span><span><i style="background:#6b5a86"></i>Pendiente / en curso</span></div>' +
      '</div></div>';
  }

  V.renderPlanificacion = function () {
    const S = TI.stats;
    const actions = btn('Nuevo hito', 'add', { col: 'hitos', icon: 'plus' }) + btn('Nueva tarea', 'add', { col: 'tareas', kind: 'primary', icon: 'plus' });
    const milestoneGrid = S.milestoneStats.map(function (m) {
      return '<div class="milestone-card"><div class="m-top"><span class="m-id">' + E(m.id) + '</span>' + TI.pill(m.estado) + '</div>' +
        '<div class="m-name">' + E(m.nombre) + '</div><div class="m-dates">' + E(TI.fmtDate(m.inicio)) + ' → ' + E(TI.fmtDate(m.fin)) + '</div>' +
        '<div class="m-progress"><div class="bar"><i style="width:' + m.progress + '%"></i></div><div class="m-meta"><span>' + m.done + '/' + m.total + ' tareas</span><b>' + m.progress + '%</b></div></div></div>';
    }).join('');
    const milestones = card('Hitos del proyecto', '<div class="milestone-grid">' + (milestoneGrid || empty('Sin hitos', 'calendar')) + '</div>',
      { icon: 'target', hint: 'Mínimo 3 hitos con fechas y estado. Haz clic en “Nuevo hito” para agregar.', actions: btn('Agregar hito', 'add', { col: 'hitos', sm: true, icon: 'plus' }) });

    const roles = card('Carga por rol', '<div class="role-summary">' + S.roles.map(function (r) {
      return '<div class="role-summary-row"><span class="rs-icon">' + I(r.role === 'Desarrollo' ? 'code' : r.role === 'Auditoría' ? 'fingerprint' : 'settings', 13) + '</span>' +
        '<span class="rs-copy"><b>' + E(r.role) + '</b><span>' + r.done + ' completadas de ' + r.total + ' · ' + r.progress + '%</span></span><span class="rs-count">' + r.total + '</span></div>';
    }).join('') + '</div>', { icon: 'users', hint: 'Tres grupos funcionales con un usuario cada uno.' });

    return head(TI.sectionById('planificacion'), actions) +
      milestones +
      '<div class="split"><div class="stack">' +
        card('Cronograma de tareas', gantt(), { icon: 'calendar', hint: 'Vista proporcional por fechas de inicio y término. Las barras atenuadas no están completadas.' }) +
        card('Tareas, dependencias y responsables', taskTable(), { icon: 'list', hint: 'Usa los filtros o edita una tarea para recalcular el avance y el PDF.', actions: btn('Agregar tarea', 'add', { col: 'tareas', sm: true, icon: 'plus' }) }) +
      '</div><div class="stack">' +
        roles +
        card('Ruta crítica y próximos pasos', (S.openTasks.length ? '<div class="check-list">' + S.openTasks.slice(0, 6).map(function (t) {
          return '<div class="check-row bad"><span class="ck">' + I(t.estado === 'Bloqueada' ? 'x' : 'clock', 10) + '</span><span class="ck-txt"><b>' + E(t.id + ' · ' + t.nombre) + '</b><small>' + E(t.rol + ' · ' + t.responsable + ' · vence ' + TI.fmtDate(t.fin)) + '</small></span></div>';
        }).join('') + '</div>' : '<div class="callout acid">' + I('checkCircle', 15) + '<span>Todas las tareas están completadas.</span></div>'), { icon: 'zap', hint: 'Ordenadas por fecha de inicio.' }) +
        card('Reglas de la planificación', '<div class="mini-list">' +
          '<div class="mini-list-item"><span class="bullet green"></span><span>10 o más tareas con ID, nombre, hito, rol, responsable, fechas, dependencia y estado.</span></div>' +
          '<div class="mini-list-item"><span class="bullet"></span><span>3 o más hitos con avance calculado desde las tareas asociadas.</span></div>' +
          '<div class="mini-list-item"><span class="bullet amber"></span><span>Los cambios se guardan en el navegador y se reflejan en el PDF generado.</span></div>' +
        '</div>', { icon: 'info' }) +
      '</div></div>';
  };

  V.updateTasks = function () {
    const body = document.getElementById('task-table-body');
    if (body) body.innerHTML = taskTableBody();
    const count = document.getElementById('task-count');
    if (count) count.textContent = filteredTasks().length + ' de ' + (TI.state.tareas || []).length + ' tareas';
  };

  /* --------------------------- problemática --------------------------- */
  function reqRows() {
    const f = TI.FILTERS.reqFilter;
    const rows = (TI.state.requerimientos || []).map(function (r, i) { return { r: r, i: i }; }).filter(function (o) {
      if (f === 'todos') return true;
      if (f === 'funcional') return o.r.tipo === 'Funcional';
      return String(o.r.tipo || '').indexOf('No funcional') === 0;
    });
    if (!rows.length) return '<tr><td colspan="6"><div class="table-empty">Sin requerimientos para este filtro.</div></td></tr>';
    return rows.map(function (o) {
      return '<tr><td><span class="mono" style="color:var(--acid)">' + E(o.r.id) + '</span></td>' +
        '<td>' + E(o.r.tipo) + '</td><td class="req-desc">' + E(o.r.descripcion) + '</td>' +
        '<td>' + E(o.r.criterio) + '</td><td><span class="code">' + E(o.r.control || '—') + '</span></td>' +
        '<td class="actions">' + iconBtn('Editar requerimiento', 'edit', { col: 'requerimientos', idx: o.i }) + iconBtn('Eliminar requerimiento', 'delete', { col: 'requerimientos', idx: o.i, icon: 'trash' }) + '</td></tr>';
    }).join('');
  }
  function reqTable() {
    const f = TI.FILTERS.reqFilter;
    return '<div class="req-tabs">' +
      [['todos', 'Todos'], ['funcional', 'Funcionales'], ['no-funcional', 'No funcionales']].map(function (t) {
        return '<button type="button" class="req-tab' + (f === t[0] ? ' is-active' : '') + '" data-action="filter-req" data-value="' + t[0] + '">' + t[1] + '</button>';
      }).join('') +
      '<span class="filter-count" id="req-count" style="margin-left:auto">' + (TI.state.requerimientos || []).length + ' requerimientos</span></div>' +
      '<div class="table-wrap"><table class="req-table"><thead><tr><th>ID</th><th>Tipo</th><th>Descripción</th><th>Criterio de aceptación</th><th>NIST</th><th></th></tr></thead>' +
      '<tbody id="req-table-body">' + reqRows() + '</tbody></table></div>';
  }

  V.renderProblematica = function () {
    const S = TI.stats;
    const p = S.problematica;
    const actions = btn('Agregar requerimiento', 'add', { col: 'requerimientos', icon: 'plus' }) + btn('Editar análisis', 'edit-problem', { kind: 'primary', icon: 'edit' });
    const context = '<section class="context-card"><p>' + E(p.contexto || 'Sin contexto registrado.') + '</p>' +
      '<div class="context-foot"><span class="tag green">Caso</span><span class="tag">Ley 19.628</span><span class="tag">Ley 21.719</span><span class="tag amber">Datos personales</span></div></section>';

    const actors = '<div class="actor-grid">' + (p.actores || []).map(function (a) {
      const name = String(a).split(':')[0];
      return '<div class="actor-card"><span class="actor-avatar">' + E(initials(name)) + '</span><span class="actor-copy"><b>' + E(name) + '</b><span>' + E(String(a).split(':').slice(1).join(':').trim() || a) + '</span></span></div>';
    }).join('') + '</div>';

    const processes = '<div class="process-list">' + (p.procesos || []).map(function (x, i) {
      return '<div class="process-item"><span class="process-num">' + String(i + 1).padStart(2, '0') + '</span><span>' + E(x) + '</span></div>';
    }).join('') + '</div>';

    const needs = '<div class="need-list">' + (p.necesidades || []).map(function (x) {
      return '<div class="need-item">' + I('check', 13) + '<span>' + E(x) + '</span></div>';
    }).join('') + '</div>';

    const features = '<div class="feature-grid">' + (p.caracteristicas || []).map(function (x, i) {
      return '<div class="feature-card"><span class="fnum">CARACTERÍSTICA ' + String(i + 1).padStart(2, '0') + '</span><b>' + E(x) + '</b></div>';
    }).join('') + '</div>';

    const caseBlock = (function () {
      const c = S.caso;
      const schema = (c.tablas || []).map(function (t) {
        return '<div class="schema-table"><div class="schema-head"><b>' + E(t.nombre) + '</b><span>' + E(t.proposito) + '</span></div>' +
          '<div class="schema-fields">' +
            '<div class="schema-field"><b class="pk">' + E(t.pk) + '</b><span>PK</span></div>' +
            '<div class="schema-field"><b class="fk">' + E(t.fk) + '</b><span>FK</span></div>' +
            '<div class="schema-field"><b>' + E(t.campos) + '</b><span>campos</span></div>' +
          '</div><div class="schema-note">' + E(c.relacion) + '</div></div>';
      }).join('');
      return '<div class="case-banner"><span class="cb-mark">' + I('server', 21) + '</span><div class="cb-copy"><b>' + E(c.nombre) + '</b><span>' + E(c.stack) + '</span></div>' +
        btn('Editar aplicación', 'edit-caso', { sm: true, icon: 'edit', kind: 'soft' }) + '</div>' +
        '<p class="muted" style="font-size:11.5px;line-height:1.65;margin-bottom:14px">' + E(c.descripcion) + '</p>' +
        '<div class="case-diagram"><div class="case-node"><span class="cn-icon">' + I('globe', 14) + '</span><b>Internet</b><span>Usuario del Portal SOC-13</span></div>' +
        '<div class="case-arrow">' + I('arrowRight', 18) + '</div>' +
        '<div class="case-node"><span class="cn-icon">' + I('server', 14) + '</span><b>web-13 · Nginx</b><span>10.13.1.30 · TCP 80/443</span></div>' +
        '<div class="case-arrow">' + I('arrowRight', 18) + '</div>' +
        '<div class="case-node"><span class="cn-icon">' + I('database', 14) + '</span><b>bd-13 · MariaDB</b><span>10.13.2.180 · TCP 3306</span></div></div>' +
        '<div class="schema-grid">' + schema + '</div>' +
        '<div class="two-col" style="margin-top:14px">' +
          '<div><div class="mini-list">' + (c.funcionalidades || []).map(function (x) { return '<div class="mini-list-item"><span class="bullet green"></span><span>' + E(x) + '</span></div>'; }).join('') + '</div></div>' +
          '<div><div class="mini-list">' + (c.seguridad || []).map(function (x) { return '<div class="mini-list-item"><span class="bullet"></span><span>' + E(x) + '</span></div>'; }).join('') + '</div></div>' +
        '</div>';
    })();

    return head(TI.sectionById('problematica'), actions) +
      context +
      '<div class="split"><div class="stack">' +
        card('Actores y procesos afectados', '<div class="layer-divider">Actores</div>' + actors + '<div class="layer-divider" style="margin-top:14px">Procesos afectados</div>' + processes, { icon: 'users' }) +
        card('Requerimientos funcionales y no funcionales', reqTable(), { icon: 'list', hint: 'Mínimo 4 RF y 4 RNF con criterio de aceptación y control NIST asociado.', actions: btn('Agregar', 'add', { col: 'requerimientos', sm: true, icon: 'plus' }) }) +
        card('Aplicación del caso: ' + (S.caso.nombre || 'Portal SOC-13'), caseBlock, { icon: 'server', hint: 'Aplicación web dinámica independiente del sistema de gestión, con dos tablas relacionadas 1:N.' }) +
      '</div><div class="stack">' +
        card('Necesidades críticas', needs, { icon: 'target' }) +
        card('Características clave', features, { icon: 'sparkles', hint: 'Entre 3 y 5 características que justifican la solución.' }) +
        card('Dependencias y limitaciones', (p.dependencias || []).length || (p.limitaciones || []).length ?
          '<div class="layer-divider">Dependencias</div><div class="mini-list">' + (p.dependencias || []).map(function (x) { return '<div class="mini-list-item"><span class="bullet"></span><span>' + E(x) + '</span></div>'; }).join('') + '</div>' +
          '<div class="layer-divider" style="margin-top:12px">Limitaciones</div><div class="mini-list">' + (p.limitaciones || []).map(function (x) { return '<div class="mini-list-item"><span class="bullet amber"></span><span>' + E(x) + '</span></div>'; }).join('') + '</div>'
          : empty('Sin dependencias registradas', 'info'), { icon: 'alertTriangle' }) +
        card('Trazabilidad RF/RNF → NIST', '<div class="table-wrap"><table class="coverage-table"><thead><tr><th>Requerimiento</th><th>Control</th><th>Tipo</th></tr></thead><tbody>' +
          S.reqs.slice(0, 12).map(function (r) { return '<tr><td class="mono">' + E(r.id) + '</td><td><span class="tag">' + E(r.control) + '</span></td><td>' + E(r.tipo) + '</td></tr>'; }).join('') +
          '</tbody></table></div>', { icon: 'link', hint: 'Cada requerimiento se conecta con al menos un control de seguridad.' }) +
      '</div></div>';
  };

  V.updateReqTable = function () {
    const body = document.getElementById('req-table-body');
    if (body) body.innerHTML = reqRows();
    document.querySelectorAll('[data-action="filter-req"]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-value') === TI.FILTERS.reqFilter);
    });
  };

  /* ------------------------------- cloud ------------------------------- */
  function cloudScore(p) {
    const criteria = (TI.state.cloud && TI.state.cloud.criterios) || [];
    const total = criteria.reduce(function (a, c) { return a + Number(c.peso || 0); }, 0) || 1;
    const raw = criteria.reduce(function (a, c) {
      const s = Number((p.puntajes || {})[c.clave] || 0);
      return a + (Number(c.peso || 0) * s) / 5;
    }, 0);
    return Math.round((raw / total) * 100);
  }
  function isSelected(p) { return p.seleccionado === true || p.seleccionado === 'Sí' || p.seleccionado === 'Si'; }

  V.renderCloud = function () {
    const S = TI.stats;
    const cloud = S.cloud;
    const criteria = cloud.criterios || [];
    const providers = S.providers;
    const sel = providers.find(isSelected) || providers[0];
    const actions = btn('Agregar proveedor', 'add', { col: 'proveedores', icon: 'plus' }) + btn('Editar decisión', 'edit-cloud', { kind: 'primary', icon: 'edit' });
    const decision = sel ? '<div class="decision-card"><span class="dc-icon">' + I('checkCircle', 20) + '</span>' +
      '<div class="dc-copy"><b>Selección: ' + E(sel.nombre) + '</b><span>' + E(sel.costo) + ' · ' + E(sel.fuente) + '</span></div>' +
      '<div class="dc-score"><b>' + cloudScore(sel) + '%</b><span>PUNTAJE PONDERADO</span></div></div>' : '<div class="callout red">' + I('alertTriangle', 15) + '<span>No hay proveedor seleccionado.</span></div>';
    const providerCards = '<div class="provider-grid">' + providers.map(function (p, i) {
      const score = cloudScore(p);
      const selected = isSelected(p);
      return '<div class="provider-card' + (selected ? ' is-selected' : '') + '"><div class="provider-head">' +
        '<span class="provider-logo ' + (i === 1 ? 'violet' : i === 2 ? 'amber' : '') + '">' + E((p.nombre || '?').slice(0, 3).toUpperCase()) + '</span>' +
        '<div><b>' + E(p.nombre) + '</b><span>' + E(p.disponibilidad || '') + '</span></div></div>' +
        '<div class="provider-cost"><b>' + E((p.costo || '').split('/')[0]) + '</b><span>' + E((p.costo || '').indexOf('/') >= 0 ? '/' + (p.costo || '').split('/').slice(1).join('/') : '') + '</span></div>' +
        '<div class="provider-score"><div class="ps-top"><span>Puntaje ponderado</span><b>' + score + '%</b></div><div class="score-track"><i style="width:' + score + '%"></i></div></div>' +
        '<div class="provider-section"><div class="ps-label">Servicio equivalente</div><p>' + E(p.servicio) + '</p></div>' +
        '<div class="pros-cons"><div class="pc-block green"><b>Beneficios</b><p>' + E(p.beneficios) + '</p></div><div class="pc-block red"><b>Limitaciones</b><p>' + E(p.limitaciones) + '</p></div></div>' +
        '<div class="provider-section"><div class="ps-label">Riesgos</div><p>' + E(p.riesgos) + '</p></div>' +
        '<div class="card-head" style="margin:10px 0 0;padding-top:10px;border-top:1px solid var(--line-2)"><div class="hint">' + E(p.fuente) + '</div><div class="head-actions">' +
          iconBtn('Editar proveedor', 'edit', { col: 'proveedores', idx: i }) + iconBtn('Eliminar proveedor', 'delete', { col: 'proveedores', idx: i, icon: 'trash' }) + '</div></div>' +
        '</div>';
    }).join('') + '</div>';
    const comparison = '<div class="table-wrap"><table class="comparison-table"><thead><tr><th>Criterio / peso</th>' +
      providers.map(function (p) { return '<th>' + E(p.nombre) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      criteria.map(function (c) {
        return '<tr><td>' + E(c.nombre) + ' · ' + c.peso + '%</td>' + providers.map(function (p) {
          return '<td>' + E((p.puntajes || {})[c.clave] || '—') + '/5</td>';
        }).join('') + '</tr>';
      }).join('') +
      '<tr><td>Puntaje ponderado</td>' + providers.map(function (p) { return '<td><b style="color:var(--acid)">' + cloudScore(p) + '%</b></td>'; }).join('') + '</tr>' +
      '<tr><td>Seguridad</td>' + providers.map(function (p) { return '<td>' + E(p.seguridad) + '</td>'; }).join('') + '</tr>' +
      '<tr><td>Disponibilidad</td>' + providers.map(function (p) { return '<td>' + E(p.disponibilidad) + '</td>'; }).join('') + '</tr>' +
      '<tr><td>Costo mensual</td>' + providers.map(function (p) { return '<td>' + E(p.costo) + '</td>'; }).join('') + '</tr>' +
      '<tr><td>Fuente oficial</td>' + providers.map(function (p) { return '<td>' + E(p.fuente) + '</td>'; }).join('') + '</tr>' +
      '</tbody></table></div>';

    return head(TI.sectionById('cloud'), actions) + decision + providerCards +
      '<div class="split"><div class="stack">' +
        card('Comparación por criterios', comparison, { icon: 'layers', hint: 'Puntajes de 1 a 5 y pesos definidos en cloud.criterios. El puntaje se recalcula al editar.' }) +
        card('Justificación de la selección', '<p style="font-size:11.5px;line-height:1.75;color:var(--text-2)">' + E(cloud.justificacion || 'Sin justificación registrada.') + '</p>', { icon: 'checkCircle' }) +
      '</div><div class="stack">' +
        card('Criterios de evaluación', '<div class="mini-list">' + criteria.map(function (c) {
          return '<div class="mini-list-item"><span class="bullet green"></span><span><b style="color:var(--text-2)">' + E(c.nombre) + '</b> · peso ' + c.peso + '%</span></div>';
        }).join('') + '</div>', { icon: 'filter' }) +
        card('Regla de evidencia y costo', '<div class="mini-list">' +
          '<div class="mini-list-item"><span class="bullet"></span><span>Cada costo debe indicar proveedor, región, recursos, fecha de consulta y enlace o nombre de la calculadora oficial.</span></div>' +
          '<div class="mini-list-item"><span class="bullet amber"></span><span>Los valores de AWS Academy son referenciales: el laboratorio no factura al estudiante.</span></div>' +
          '<div class="mini-list-item"><span class="bullet green"></span><span>La decisión debe justificar seguridad, disponibilidad, costo, operación y alineación con la asignatura.</span></div>' +
        '</div>', { icon: 'info' }) +
        card('Riesgos de la alternativa elegida', sel ? '<div class="mini-list">' + String(sel.riesgos || '').split(/\.\s+/).filter(Boolean).map(function (r) { return '<div class="mini-list-item"><span class="bullet amber"></span><span>' + E(r) + '</span></div>'; }).join('') + '</div>' : empty('Sin proveedor', 'cloud'), { icon: 'alertTriangle' }) +
      '</div></div>';
  };

  /* -------------------------------- NIST -------------------------------- */
  V.renderNist = function () {
    const S = TI.stats;
    const actions = btn('Agregar control', 'add', { col: 'controles', kind: 'primary', icon: 'plus' });
    const layers = '<div class="layer-grid">' + S.layers.map(function (l) {
      return '<div class="layer-card" style="--layer-glow:rgba(139,92,246,.18)"><span class="lc-count">' + l.total + '</span>' +
        '<span class="layer-icon">' + I(l.layer === 'Identidad' ? 'fingerprint' : l.layer === 'Red' ? 'network' : l.layer === 'Aplicación' ? 'code' : 'cloud', 14) + '</span>' +
        '<b>' + E(l.layer) + '</b><span>' + l.implemented + ' implementados · ' + TI.pct(l.implemented, l.total) + '%</span></div>';
    }).join('') + '</div>';
    const famOrder = [];
    const famMap = {};
    S.controls.forEach(function (c, i) {
      const f = c.familia || 'Otros controles';
      if (!famMap[f]) { famMap[f] = []; famOrder.push(f); }
      famMap[f].push({ c: c, i: i });
    });
    const controls = famOrder.map(function (f) {
      const partes = f.split(' — ');
      const code = partes[0] || f;
      const title = partes.slice(1).join(' — ') || f;
      return '<div class="family-bar"><span class="family-code mono">' + E(code) + '</span><b>' + E(title) + '</b><span class="family-count">' + famMap[f].length + (famMap[f].length === 1 ? ' control' : ' controles') + '</span></div>' +
        '<div class="control-grid">' + famMap[f].map(function (it) {
          const c = it.c, i = it.i;
          return '<article class="control-card"><div class="control-head"><div><span class="control-code">' + E(c.codigo) + '</span><h3>' + E(c.nombre) + '</h3></div>' + TI.pill(c.estado) + '</div>' +
            '<div class="control-body">' +
              '<div class="control-block"><b>Capa / requerimiento</b><div class="control-tags"><span class="tag">' + E(c.capa) + '</span><span class="tag green">' + E(c.requerimiento) + '</span></div></div>' +
              '<div class="control-block"><b>Riesgo mitigado</b>' + E(c.riesgo) + '</div>' +
              '<div class="control-block"><b>Punto de aplicación</b>' + E(c.punto) + '</div>' +
              '<div class="control-block"><b>Evidencia verificable</b>' + E(c.evidencia || 'Sin evidencia registrada.') + '</div>' +
              '<details class="control-details"><summary>Justificación técnica</summary><p>' + E(c.justificacion || 'Sin justificación registrada.') + '</p></details>' +
              '<div class="control-tags" style="justify-content:flex-end">' + iconBtn('Editar control', 'edit', { col: 'controles', idx: i }) + iconBtn('Eliminar control', 'delete', { col: 'controles', idx: i, icon: 'trash' }) + '</div>' +
            '</div></article>';
        }).join('') + '</div>';
    }).join('');
    const evidencias = (TI.state && TI.state.evidencias) || [];
    const evTable = evidencias.length ? '<div class="table-wrap"><table class="coverage-table"><thead><tr><th>ID</th><th>Host</th><th>Comando ejecutado</th><th>Salida verificada</th><th>Control</th></tr></thead><tbody>' +
      evidencias.map(function (e) {
        return '<tr><td><span class="mono" style="color:var(--acid)">' + E(e.id) + '</span></td><td>' + E(e.host) + '</td><td><span class="mono" style="font-size:8.5px">' + E(e.comando) + '</span></td><td>' + E(e.salida) + '</td><td><span class="tag">' + E(e.control) + '</span></td></tr>';
      }).join('') + '</tbody></table></div>' : empty('Sin evidencias', 'nist');
    const mapping = '<div class="table-wrap"><table class="coverage-table"><thead><tr><th>Capa</th><th>Control</th><th>Riesgo mitigado</th><th>Requerimiento</th><th>Estado</th></tr></thead><tbody>' +
      S.controls.map(function (c, i) {
        return '<tr><td>' + E(c.capa) + '</td><td><span class="mono" style="color:var(--acid)">' + E(c.codigo) + '</span> · ' + E(c.nombre) + '</td><td>' + E(c.riesgo) + '</td><td><span class="tag">' + E(c.requerimiento) + '</span></td><td>' + TI.pill(c.estado) + '</td></tr>';
      }).join('') + '</tbody></table></div>';

    return head(TI.sectionById('nist'), actions) +
      card('Cobertura por capa de seguridad', layers, { icon: 'layers', hint: 'Identidad, Red, Aplicación y Proveedor. Cada control se aplica en una capa concreta de la arquitectura.' }) +
      '<div class="split"><div class="stack">' +
        card('Controles NIST SP 800-53 Rev. 5', controls, { icon: 'shield', hint: 'Código, nombre, riesgo mitigado, punto de aplicación, capa y requerimiento asociado.', actions: btn('Agregar control', 'add', { col: 'controles', sm: true, icon: 'plus' }) }) +
      '</div><div class="stack">' +
        card('Matriz de trazabilidad', mapping, { icon: 'link' }) +
        card('Cómo se aplica el marco', '<div class="mini-list">' +
          '<div class="mini-list-item"><span class="bullet green"></span><span>Se cubren <b style="color:var(--text-2)">20 familias</b> de NIST SP 800-53 Rev. 5 con ' + S.controls.length + ' controles trazados a requerimientos y capa.</span></div>' +
          '<div class="mini-list-item"><span class="bullet green"></span><span><b style="color:var(--text-2)">AC-6</b> reduce privilegios con grupos, sudoers y GRANT acotado (E19).</span></div>' +
          '<div class="mini-list-item"><span class="bullet green"></span><span><b style="color:var(--text-2)">IA-2(1)</b> exige ED25519 + TOTP para accesos privilegiados (E28).</span></div>' +
          '<div class="mini-list-item"><span class="bullet green"></span><span><b style="color:var(--text-2)">SC-7</b> segmenta la red y niega la entrada a bd-13 desde Internet (E17, E18).</span></div>' +
          '<div class="mini-list-item"><span class="bullet amber"></span><span><b style="color:var(--text-2)">CP-9 / CP-10</b> cubren respaldo y recuperación probada (E06–E09).</span></div>' +
        '</div>', { icon: 'info' }) +
        card('Evidencias técnicas verificadas', evTable, { icon: 'checkCircle', hint: 'E13–E24 capturadas durante el despliegue del Portal SOC-13 en web-13 y bd-13. Sin llaves, contraseñas ni IP pública completa.' }) +
        card('Resultado de cumplimiento', '<div class="readiness"><div style="flex:0 0 auto">' + ring(TI.pct(S.controlsImpl, S.controls.length), 'Controles', true) + '</div>' +
          '<div class="readiness-copy"><b>' + S.controlsImpl + ' de ' + S.controls.length + ' controles implementados</b><span>' + (S.controlsImpl === S.controls.length ? 'Todos los controles declarados están implementados.' : 'Hay controles parciales o planificados.') + '</span></div></div>' +
          '<div class="mini-list">' + S.layers.map(function (l) { return '<div class="mini-list-item"><span class="bullet green"></span><span>' + E(l.layer) + ': ' + l.implemented + '/' + l.total + ' implementados</span></div>'; }).join('') + '</div>', { icon: 'checkCircle' }) +
      '</div></div>';
  };

  /* --------------------------- infraestructura --------------------------- */
  function topology() {
    return '<div class="topo-wrap"><svg class="topo-svg" viewBox="0 0 980 455" role="img" aria-label="Topología VPC-13 con subred pública y privada">' +
      '<defs><marker id="m-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 10 5 0 10Z" fill="#b69cff"/></marker>' +
      '<marker id="m-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 10 5 0 10Z" fill="#b8ff6a"/></marker>' +
      '<marker id="m-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 10 5 0 10Z" fill="#ff5f7e"/></marker></defs>' +
      '<rect x="20" y="20" width="940" height="415" rx="18" class="vpc"/>' +
      '<text x="42" y="46" class="t-title">VPC-13 · 10.13.0.0/16 · us-east-1a</text>' +
      '<text x="42" y="62" class="t-small">Segmentación de red, rutas explícitas y mínimo privilegio</text>' +
      '<rect x="42" y="88" width="368" height="318" rx="13" class="net"/>' +
      '<text x="58" y="110" class="t-sub">Subred pública · 10.13.1.0/24</text>' +
      '<text x="58" y="125" class="t-small">Ruta 0.0.0.0/0 → IGW-13</text>' +
      '<rect x="370" y="88" width="568" height="318" rx="13" class="net"/>' +
      '<text x="386" y="110" class="t-sub">Subred privada · 10.13.2.0/24</text>' +
      '<text x="386" y="125" class="t-small">Sin IP pública · salida pendiente de cerrar (HL-10)</text>' +
      '<rect x="62" y="150" width="170" height="98" rx="12" class="box"/>' +
      '<text x="76" y="172" class="t-sub">Internet</text><text x="76" y="188" class="t-small">Usuario / navegador</text>' +
      '<text x="76" y="208" class="t-mono">HTTP :80 / HTTPS :443</text>' +
      '<rect x="262" y="150" width="140" height="98" rx="12" class="box"/>' +
      '<text x="276" y="172" class="t-sub">IGW-13</text><text x="276" y="188" class="t-small">Internet Gateway</text><text x="276" y="208" class="t-mono">0.0.0.0/0</text>' +
      '<path d="M232 199H258" class="arrow" marker-end="url(#m-arrow)"/>' +
      '<rect x="80" y="286" width="270" height="96" rx="12" class="box-web"/>' +
      '<text x="96" y="308" class="t-title">web-13</text><text x="96" y="325" class="t-small">Ubuntu · Nginx · Gunicorn · Flask</text>' +
      '<text x="96" y="343" class="t-mono">10.13.1.30 · IP pública enmascarada</text>' +
      '<text x="96" y="360" class="t-small">Portal SOC-13 · 80/443 · UFW · auditd</text>' +
      '<rect x="600" y="286" width="300" height="96" rx="12" class="box-db"/>' +
      '<text x="616" y="308" class="t-title">bd-13</text><text x="616" y="325" class="t-small">Ubuntu · MariaDB 10.11</text>' +
      '<text x="616" y="343" class="t-mono">10.13.2.180 · sin IP pública</text>' +
      '<text x="616" y="360" class="t-small">ti3062_13 · usuario app13 · LUKS /respaldos</text>' +
      '<path d="M350 334H596" class="arrow-green" marker-end="url(#m-green)"/>' +
      '<text x="420" y="326" class="t-green">TCP 3306 · sg-web-13 → sgbd-13</text>' +
      '<path d="M195 248V282" class="arrow" marker-end="url(#m-arrow)"/>' +
      '<text x="205" y="268" class="t-small">80/443</text>' +
      '<path d="M400 199H676V282" class="arrow" marker-end="url(#m-arrow)"/>' +
      '<text x="560" y="192" class="t-small">SSH 22 solo desde administración / bastión</text>' +
      '<rect x="42" y="416" width="896" height="1" fill="none"/>' +
      '<text x="62" y="428" class="t-red">Sin ruta directa desde Internet hacia bd-13 · salida a Internet pendiente de cerrar (HL-10) · Security Group por referencia de grupo</text>' +
      '</svg></div>';
  }

  V.renderInfra = function () {
    const S = TI.stats;
    const infra = S.infra;
    const actions = btn('Editar infraestructura', 'edit-infra', { icon: 'edit' }) + btn('Política de respaldos', 'edit-respaldos', { kind: 'primary', icon: 'hardDrive' });
    const facts = '<div class="fact-grid">' +
      '<div class="fact-card"><div class="fk">VPC</div><div class="fv">10.13.0.0/16</div><div class="fn">VPC-13 · dos subredes</div></div>' +
      '<div class="fact-card"><div class="fk">Subred pública</div><div class="fv">10.13.1.0/24</div><div class="fn">Ruta a IGW-13</div></div>' +
      '<div class="fact-card"><div class="fk">Subred privada</div><div class="fv">10.13.2.0/24</div><div class="fn">Salida pendiente (HL-10)</div></div>' +
      '<div class="fact-card"><div class="fk">web-13</div><div class="fv">10.13.1.30</div><div class="fn">Nginx · Portal SOC-13</div></div>' +
      '<div class="fact-card"><div class="fk">bd-13</div><div class="fv">10.13.2.180</div><div class="fn">MariaDB · sin IP pública</div></div>' +
      '<div class="fact-card"><div class="fk">Zona</div><div class="fv">' + E(infra.zona || 'us-east-1a') + '</div><div class="fn">Riesgo de zona única asumido</div></div>' +
      '</div>';
    const sg = '<div class="rule-list">' + (infra.sg || []).map(function (r) {
      const parts = String(r).split('·');
      return '<div class="rule"><span class="rule-dir' + (/salida|sin reglas|no tiene/i.test(r) ? ' out' : '') + '">' + (/salida|sin reglas|no tiene/i.test(r) ? 'OUT' : 'IN') + '</span>' +
        '<span class="rule-port">' + E((parts[1] || '').trim().split(' ')[0] || '—') + '</span><span class="rule-src">' + E(r) + '</span></div>';
    }).join('') + '</div>';
    const ufw = '<div class="ufw-grid">' +
      '<div class="ufw-card"><h4>' + I('server', 13) + 'UFW · web-13</h4><ul>' + (infra.ufw && infra.ufw.web || []).map(function (x) { return '<li>' + E(x) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="ufw-card"><h4>' + I('database', 13) + 'UFW · bd-13</h4><ul>' + (infra.ufw && infra.ufw.bd || []).map(function (x) { return '<li>' + E(x) + '</li>'; }).join('') + '</ul></div></div>';
    const hardening = '<div class="hardening-list">' + (infra.endurecimiento || []).map(function (x, i) {
      return '<div class="hardening-item"><span class="hnum">' + String(i + 1).padStart(2, '0') + '</span><p>' + E(x) + '</p></div>';
    }).join('') + '</div>';
    const identities = '<div class="table-wrap"><table class="identity-table"><thead><tr><th>Grupo</th><th>Usuario</th><th>Autenticación</th><th>Reglas sudo</th><th>Propósito</th><th></th></tr></thead><tbody>' +
      (infra.identidades || []).map(function (x, i) {
        return '<tr><td><span class="tag">' + E(x.grupo) + '</span></td><td class="mono">' + E(x.usuario) + '</td><td>' + E(x.llave) + '</td><td>' + E(x.sudo) + '</td><td>' + E(x.proposito) + '</td>' +
          '<td class="actions">' + iconBtn('Editar identidad', 'edit', { col: 'identidades', idx: i }) + iconBtn('Eliminar identidad', 'delete', { col: 'identidades', idx: i, icon: 'trash' }) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
    const b = infra.respaldos || {};
    const backups = '<div class="backup-flow">' +
      '<div class="backup-step"><span class="bs-num">01</span><b>Respaldo diario</b><span>' + E(b.cron || '—') + '</span></div>' +
      '<div class="backup-step"><span class="bs-num">02</span><b>Cifrado</b><span>' + E(b.cifrado || '—') + '</span></div>' +
      '<div class="backup-step"><span class="bs-num">03</span><b>Retención</b><span>' + E(b.retencion || '—') + '</span></div>' +
      '<div class="backup-step"><span class="bs-num">04</span><b>Restauración</b><span>' + E(b.restauracion || '—') + '</span></div></div>' +
      '<div class="fact-grid" style="margin-top:10px">' +
        '<div class="fact-card"><div class="fk">RPO</div><div class="fv">' + E(b.rpo || '—') + '</div><div class="fn">Pérdida máxima aceptable</div></div>' +
        '<div class="fact-card"><div class="fk">RTO</div><div class="fv">' + E(b.rto || '—') + '</div><div class="fn">Tiempo objetivo de recuperación</div></div>' +
        '<div class="fact-card"><div class="fk">Snapshots</div><div class="fv">EBS</div><div class="fn">' + E(b.snapshots || '—') + '</div></div>' +
      '</div>';
    const evidences = '<div class="mini-list">' + (infra.evidencias || []).map(function (x) {
      return '<div class="mini-list-item"><span class="bullet green"></span><span>' + E(x) + '</span></div>';
    }).join('') + '</div>';

    return head(TI.sectionById('infraestructura'), actions) +
      card('Topología de la solución', topology() + '<div class="topo-mobile">' +
        '<div class="topo-flow"><b>Internet</b><span class="tf-arrow">→</span><b>IGW-13</b><span class="tf-arrow">→</span><b>web-13 · 10.13.1.30</b></div>' +
        '<div class="topo-flow"><b>web-13</b><span class="tf-arrow">→ 3306</span><b>bd-13 · 10.13.2.180</b><span>sin IP pública</span></div></div>' +
        facts, { icon: 'network', hint: 'Vista lógica de la VPC, la subred pública, la subred privada y el flujo permitido hacia MariaDB.' }) +
      '<div class="split"><div class="stack">' +
        card('Security Groups', sg, { icon: 'shield', hint: 'Entrada y salida por mínimo privilegio; 3306 solo por referencia a sg-web-13.' }) +
        card('Firewall de host (UFW)', ufw, { icon: 'lock', hint: 'Defensa en profundidad: el firewall del sistema operativo replica la intención de los Security Groups.' }) +
        card('Endurecimiento del sistema operativo', hardening, { icon: 'settings', hint: 'SSH, sudoers, permisos, MFA, auditd y servicios mínimos.' }) +
        card('Identidades y grupos funcionales', identities, { icon: 'users', actions: btn('Agregar identidad', 'add', { col: 'identidades', sm: true, icon: 'plus' }) }) +
      '</div><div class="stack">' +
        card('Respaldo, cifrado y recuperación', backups, { icon: 'hardDrive', actions: btn('Editar', 'edit-respaldos', { sm: true, icon: 'edit' }) }) +
        card('Disponibilidad y continuidad', '<p style="font-size:10.5px;line-height:1.7;color:var(--text-2)">' + E(infra.disponibilidad || 'Sin registrar.') + '</p>', { icon: 'activity' }) +
        card('Evidencias de infraestructura', evidences, { icon: 'checkCircle' }) +
        card('Nota de alcance', '<div class="note-banner">' + I('alertTriangle', 14) + '<span>La IP pública se muestra enmascarada. No se almacenan llaves privadas, contraseñas, secretos TOTP ni códigos de emergencia.</span></div>', { icon: 'info' }) +
      '</div></div>';
  };

  /* ------------------------------ bitácora ------------------------------ */
  function filteredLogs() {
    const F = TI.FILTERS;
    const q = TI.norm(F.logQ);
    return (TI.state.bitacora || []).slice().sort(function (a, b) { return String(b.fecha).localeCompare(String(a.fecha)); }).filter(function (l) {
      if (F.logInstancia && l.instancia !== F.logInstancia) return false;
      if (q && TI.norm([l.titulo, l.descripcion, l.responsable, l.instancia, l.control, l.evidencia].join(' ')).indexOf(q) === -1) return false;
      return true;
    });
  }
  function logList() {
    const rows = filteredLogs();
    if (!rows.length) return empty('Sin registros que coincidan con los filtros', 'book');
    return '<div class="log-list">' + rows.map(function (l) {
      const d = TI.dateObj(l.fecha);
      const idx = (TI.state.bitacora || []).indexOf(l);
      return '<article class="log-item"><div class="log-date"><b>' + (d ? String(d.getDate()).padStart(2, '0') : '—') + '</b><span>' + (d ? d.toLocaleDateString('es-CL', { month: 'short' }).replace('.', '') : '') + '</span></div>' +
        '<div class="log-main"><div class="log-head"><h3>' + E(l.titulo) + '</h3>' + TI.pill(l.control) + '</div>' +
        '<div class="log-meta"><span>' + I('server', 10) + E(l.instancia) + '</span><span>' + I('user', 10) + E(l.responsable) + '</span><span>' + I('link', 10) + E(l.tarea || '—') + '</span><span>' + I('calendar', 10) + E(TI.fmtDate(l.fecha)) + '</span></div>' +
        '<p class="log-desc">' + E(l.descripcion) + '</p>' +
        (l.evidencia ? '<div class="log-evidence">' + I('checkCircle', 11) + '<span>' + E(l.evidencia) + '</span></div>' : '') +
        (l.imagen ? '<img class="log-image" src="' + E(l.imagen) + '" alt="Evidencia de ' + E(l.titulo) + '">' : '') +
        '<div class="log-actions">' + btn('Editar', 'edit', { col: 'bitacora', idx: idx, sm: true, icon: 'edit' }) + btn('Eliminar', 'delete', { col: 'bitacora', idx: idx, sm: true, icon: 'trash', kind: 'ghost' }) + '</div>' +
        '</div></article>';
    }).join('') + '</div>';
  }
  function logFilters() {
    const F = TI.FILTERS;
    const inst = Array.from(new Set((TI.state.bitacora || []).map(function (l) { return l.instancia; }).filter(Boolean))).sort();
    return '<div class="filters"><input class="filter-input" type="search" placeholder="Buscar configuración, responsable o evidencia…" data-filter="logQ" value="' + E(F.logQ) + '">' +
      '<select class="filter-select" data-filter="logInstancia"><option value="">Todas las instancias</option>' + inst.map(function (x) { return '<option' + (F.logInstancia === x ? ' selected' : '') + '>' + E(x) + '</option>'; }).join('') + '</select>' +
      '<span class="filter-count" id="log-count">' + filteredLogs().length + ' de ' + (TI.state.bitacora || []).length + ' registros</span></div>';
  }

  V.renderBitacora = function () {
    const S = TI.stats;
    const dates = S.logs.map(function (l) { return l.fecha; }).filter(Boolean).sort();
    const stats = '<div class="timeline-stats">' +
      '<div class="timeline-stat"><b>' + S.logs.length + '</b><span>Registros</span></div>' +
      '<div class="timeline-stat"><b>' + S.logs.filter(function (l) { return l.evidencia; }).length + '</b><span>Con evidencia</span></div>' +
      '<div class="timeline-stat"><b>' + new Set(S.logs.map(function (l) { return l.instancia; })).size + '</b><span>Instancias</span></div>' +
      '<div class="timeline-stat"><b>' + (dates.length ? TI.fmtDate(dates[0]) + ' → ' + TI.fmtDate(dates[dates.length - 1]) : '—') + '</b><span>Periodo</span></div></div>';
    return head(TI.sectionById('bitacora'), btn('Nuevo registro', 'add', { col: 'bitacora', kind: 'primary', icon: 'plus' })) + stats +
      '<div class="split"><div class="stack">' + card('Línea de tiempo de implementación', logFilters() + logList(), { icon: 'book', hint: 'Registro cronológico con fecha, responsable, control, tarea y evidencia. Cada registro se incluye en el PDF.' }) + '</div>' +
      '<div class="stack">' +
        card('Evidencias E01–E12', '<div class="mini-list">' + (S.infra.evidencias || []).map(function (x) { return '<div class="mini-list-item"><span class="bullet green"></span><span>' + E(x) + '</span></div>'; }).join('') + '</div>', { icon: 'checkCircle' }) +
        card('Regla de evidencias', '<div class="note-banner">' + I('alertTriangle', 14) + '<span>Las capturas deben enmascarar IP pública, correos, nombres de terceros, llaves, contraseñas, secretos MFA/TOTP, códigos QR y códigos de emergencia.</span></div>' +
          '<div class="mini-list" style="margin-top:10px"><div class="mini-list-item"><span class="bullet green"></span><span>Adjunta solo capturas necesarias y comprimidas.</span></div><div class="mini-list-item"><span class="bullet"></span><span>La descripción textual de la evidencia es suficiente si la captura no es segura.</span></div></div>', { icon: 'lock' }) +
        card('Cobertura temporal', '<div class="mini-list">' + S.hitos.map(function (h) { return '<div class="mini-list-item"><span class="bullet"></span><span><b style="color:var(--text-2)">' + E(h.id + ' · ' + h.nombre) + '</b><br>' + E(TI.fmtDate(h.inicio) + ' → ' + TI.fmtDate(h.fin)) + '</span></div>'; }).join('') + '</div>', { icon: 'calendar' }) +
      '</div></div>';
  };

  V.updateLogs = function () {
    const box = document.querySelector('.log-list');
    if (box) box.outerHTML = logList();
    const count = document.getElementById('log-count');
    if (count) count.textContent = filteredLogs().length + ' de ' + (TI.state.bitacora || []).length + ' registros';
  };

  /* ------------------------------ validación ------------------------------ */
  function filteredTests() {
    const F = TI.FILTERS;
    const q = TI.norm(F.testQ);
    return (TI.state.pruebas || []).filter(function (t) {
      if (F.testResult && t.resultado !== F.testResult) return false;
      if (q && TI.norm([t.id, t.objetivo, t.comando, t.obtenido, t.control, t.evidencia].join(' ')).indexOf(q) === -1) return false;
      return true;
    });
  }
  function testCards() {
    const rows = filteredTests();
    if (!rows.length) return empty('Sin pruebas que coincidan con los filtros', 'target');
    return '<div class="test-grid">' + rows.map(function (t) {
      const idx = (TI.state.pruebas || []).indexOf(t);
      const cls = t.resultado === 'Aprobada' ? 'is-pass' : t.resultado === 'Fallida' ? 'is-fail' : 'is-pending';
      return '<article class="test-card ' + cls + '"><div class="test-head"><div><span class="test-id">' + E(t.id) + '</span><h3>' + E(t.objetivo) + '</h3></div>' + TI.pill(t.resultado) + '</div>' +
        '<div class="test-body">' +
          '<div class="test-block"><b>Comando ejecutado</b><div class="cmd">' + E(t.comando || '—') +
            '<button type="button" class="copy-btn" data-action="copy" data-copy="' + E(t.comando || '') + '" aria-label="Copiar comando">' + I('copy', 10) + '</button></div></div>' +
          '<div class="test-block"><b>Resultado esperado</b>' + E(t.esperado || '—') + '</div>' +
          '<div class="test-block"><b>Resultado obtenido</b><span class="test-obtained">' + E(t.obtenido || '—') + '</span></div>' +
          (t.evidencia ? '<div class="test-evidence">' + I('checkCircle', 11) + '<span>' + E(t.evidencia) + '</span></div>' : '') +
          (t.imagen ? '<img class="log-image" src="' + E(t.imagen) + '" alt="Evidencia de ' + E(t.id) + '">' : '') +
          '<div class="test-actions"><span class="tag">' + E(t.control || '—') + '</span>' + btn('Editar', 'edit', { col: 'pruebas', idx: idx, sm: true, icon: 'edit' }) + btn('Eliminar', 'delete', { col: 'pruebas', idx: idx, sm: true, icon: 'trash' }) + '</div>' +
        '</div></article>';
    }).join('') + '</div>';
  }
  function testFilters() {
    const F = TI.FILTERS;
    return '<div class="filters"><input class="filter-input" type="search" placeholder="Buscar prueba, control o resultado…" data-filter="testQ" value="' + E(F.testQ) + '">' +
      '<select class="filter-select" data-filter="testResult"><option value="">Todos los resultados</option>' +
      ['Aprobada', 'Fallida', 'Pendiente'].map(function (r) { return '<option' + (F.testResult === r ? ' selected' : '') + '>' + r + '</option>'; }).join('') + '</select>' +
      '<span class="filter-count" id="test-count">' + filteredTests().length + ' de ' + (TI.state.pruebas || []).length + ' pruebas</span></div>';
  }

  function riskMatrix() {
    const levels = ['Alto', 'Medio', 'Bajo'];
    const impacts = ['Bajo', 'Medio', 'Alto'];
    const rows = levels.map(function (p) {
      return '<div class="rm-label">' + p + '</div>' + impacts.map(function (i) {
        const rs = (TI.state.riesgos || []).filter(function (r) { return r.probabilidad === p && r.impacto === i; });
        const cls = (p === 'Alto' && i === 'Alto') || (p === 'Alto' && i === 'Medio') || (p === 'Medio' && i === 'Alto') ? 'high' : (p === 'Bajo' || i === 'Bajo') ? 'low' : 'med';
        return '<div class="rm-cell ' + cls + '"><b>' + rs.length + '</b><span>' + (rs.length ? rs.map(function (r) { return r.id; }).join(' ') : '—') + '</span></div>';
      }).join('');
    }).join('');
    return '<div><div class="risk-matrix"><div class="rm-label">P \\ I</div>' + impacts.map(function (x) { return '<div class="rm-label">' + x + '</div>'; }).join('') + rows + '</div><div class="rm-axis">Impacto →</div></div>';
  }

  V.renderValidacion = function () {
    const S = TI.stats;
    const actions = btn('Nueva prueba', 'add', { col: 'pruebas', icon: 'plus' }) + btn('Nuevo hallazgo', 'add', { col: 'hallazgos', kind: 'primary', icon: 'plus' });
    const summary = '<div class="test-summary">' +
      '<div class="ts ok"><b>' + S.testsApproved + '</b><span>Aprobadas</span></div>' +
      '<div class="ts bad"><b>' + S.testsFailed + '</b><span>Fallidas</span></div>' +
      '<div class="ts warn"><b>' + S.testsPending + '</b><span>Pendientes</span></div>' +
      '<div class="ts"><b>' + S.findings.length + '</b><span>Hallazgos</span></div>' +
      '<div class="ts"><b>' + S.risks.length + '</b><span>Riesgos</span></div></div>';
    const findings = '<div class="finding-list">' + (S.findings || []).map(function (h, i) {
      return '<div class="finding-item"><div class="finding-id">' + E(h.id) + '</div><div class="finding-main"><b>' + E(h.descripcion) + '</b>' +
        '<div class="finding-tags"><span class="tag amber">' + E(h.clasificacion) + '</span><span class="tag">' + E(h.requerimiento) + '</span><span class="tag green">' + E(h.control) + '</span></div>' +
        '<p class="finding-fix">' + E(h.accion) + '</p></div></div>';
    }).join('') + '</div>';
    const cia = '<div class="cia-grid">' + (S.cia || []).map(function (c) {
      return '<div class="cia-card"><span class="cia-icon">' + I(c.pilar === 'Confidencialidad' ? 'lock' : c.pilar === 'Integridad' ? 'shield' : 'activity', 16) + '</span>' +
        '<h3>' + E(c.pilar) + '</h3><div class="cia-control">' + E(c.control) + '</div><p>' + E(c.descripcion) + '</p></div>';
    }).join('') + '</div>';
    const risks = '<div class="risk-list">' + (S.risks || []).map(function (r, i) {
      return '<div class="risk-item"><span class="rid">' + E(r.id) + '</span><div class="rtxt"><b>' + E(r.descripcion) + '</b><span>' + E(r.tratamiento) + '</span></div>' +
        '<div style="display:flex;flex-direction:column;gap:3px;align-items:flex-end">' + TI.pill(r.nivel) + TI.pill(r.residual) + '</div></div>';
    }).join('') + '</div>';
    const residual = '<div class="test-summary">' +
      '<div class="ts ok"><b>' + S.residual.Bajo + '</b><span>Residual bajo</span></div>' +
      '<div class="ts warn"><b>' + S.residual.Medio + '</b><span>Residual medio</span></div>' +
      '<div class="ts bad"><b>' + S.residual.Alto + '</b><span>Residual alto</span></div></div>';
    const verification = '<div class="verification-grid">' + [
      ['P1', 'Portal SOC-13 y persistencia'], ['P2', 'bd-13 no accesible desde Internet'], ['P3', 'SSH sin contraseña y TOTP'],
      ['P4', 'Security Groups de mínimo privilegio'], ['P5', 'UFW y puertos mínimos'], ['P6', 'auditd y trazabilidad'],
      ['P7', 'Respaldo cifrado y restauración'], ['P8', 'Snapshots EBS']
    ].map(function (x) {
      const t = S.tests.find(function (y) { return y.id === x[0]; });
      return '<div class="verification-card"><b>' + x[0] + ' · ' + x[1] + '</b><span>' + E(t ? t.resultado : 'Sin registrar') + '</span><div class="vc-tags">' + (t ? TI.pill(t.resultado) : '') + '</div></div>';
    }).join('') + '</div>';

    return head(TI.sectionById('validacion'), actions) + summary +
      '<div class="split"><div class="stack">' +
        card('Pruebas de validación', testFilters() + testCards(), { icon: 'target', hint: 'Cada prueba incluye comando, resultado esperado, resultado obtenido, control y evidencia.', actions: btn('Agregar prueba', 'add', { col: 'pruebas', sm: true, icon: 'plus' }) }) +
        card('Hallazgos y correcciones', findings, { icon: 'alertTriangle', hint: 'Clasificación, requerimiento y control asociado. Incluye fallas y desviaciones reales del proceso.', actions: btn('Agregar hallazgo', 'add', { col: 'hallazgos', sm: true, icon: 'plus' }) }) +
      '</div><div class="stack">' +
        card('Análisis CIA', cia, { icon: 'layers', hint: 'Confidencialidad, integridad y disponibilidad con controles y efecto operativo.' }) +
        card('Matriz de riesgos', '<div class="risk-layout"><div>' + riskMatrix() + '</div><div>' + risks + '</div></div>' + residual, { icon: 'activity', hint: 'Probabilidad × impacto; la columna derecha muestra el riesgo residual.' }) +
        card('Cierre y verificación', verification, { icon: 'checkCircle' }) +
      '</div></div>';
  };

  V.updateTests = function () {
    const grid = document.querySelector('.test-grid');
    if (grid) grid.outerHTML = testCards();
    const count = document.getElementById('test-count');
    if (count) count.textContent = filteredTests().length + ' de ' + (TI.state.pruebas || []).length + ' pruebas';
  };

  /* ------------------------------- gobierno ------------------------------- */
  V.renderGobierno = function () {
    const S = TI.stats;
    const actions = btn('Agregar mejora', 'add', { col: 'mejoras', icon: 'plus' }) + btn('Agregar dimensión', 'add', { col: 'gobierno', kind: 'primary', icon: 'plus' });
    const govRows = '<div class="gov-grid">' + (S.gov || []).map(function (g, i) {
      return '<div class="gov-card"><div class="gc-top"><h3>' + E(g.dimension) + '</h3><span class="gc-icon">' + I(g.dimension === 'Identidad' ? 'fingerprint' : g.dimension === 'Acceso' ? 'key' : g.dimension === 'Monitoreo' ? 'eye' : g.dimension === 'Continuidad' ? 'activity' : 'hardDrive', 12) + '</span></div>' +
        TI.pill(g.estado) + '<p>' + E(g.evidencia) + '</p><div class="control-tags" style="justify-content:flex-end;margin-top:7px">' +
        iconBtn('Editar dimensión', 'edit', { col: 'gobierno', idx: i }) + iconBtn('Eliminar dimensión', 'delete', { col: 'gobierno', idx: i, icon: 'trash' }) + '</div></div>';
    }).join('') + '</div>';
    const improvements = '<div class="improvement-list">' + (S.improvements || []).map(function (m, i) {
      return '<div class="improvement-item"><span class="imp-num">' + String(i + 1).padStart(2, '0') + '</span><div class="imp-main"><b>' + E(m.accion) + '</b><p>' + E(m.impacto) + '</p><div class="imp-tags"><span class="tag green">' + E(m.control) + '</span></div></div></div>';
    }).join('') + '</div>';
    const table = '<div class="table-wrap"><table class="coverage-table"><thead><tr><th>Dimensión</th><th>Estado</th><th>Evidencia</th></tr></thead><tbody>' +
      (S.gov || []).map(function (g) { return '<tr><td><b style="color:var(--text-2)">' + E(g.dimension) + '</b></td><td>' + TI.pill(g.estado) + '</td><td>' + E(g.evidencia) + '</td></tr>'; }).join('') + '</tbody></table></div>';

    return head(TI.sectionById('gobierno'), actions) +
      '<div class="gov-score-card"><div style="flex:0 0 auto">' + ring(S.govScore, 'Gobierno TI') + '</div>' +
        '<div style="flex:1;min-width:220px"><span class="chip acid"><span class="dot"></span>Evaluación final</span>' +
        '<h2 style="font-size:18px;margin:9px 0 4px;letter-spacing:-.4px">Coherencia de identidad, acceso, monitoreo, continuidad y respaldo</h2>' +
        '<p class="muted" style="font-size:11px;line-height:1.6">El puntaje suma 100 por dimensión que cumple, 50 por cumplimiento parcial y 0 por incumplimiento. Cada dimensión debe mostrar evidencia verificable.</p></div>' +
        '<div class="dc-score"><b style="font-size:34px;color:var(--acid)">' + S.gov.filter(function (g) { return g.estado === 'Cumple'; }).length + '/' + S.gov.length + '</b><span style="font-size:8px;letter-spacing:.12em;color:var(--faint)">DIMENSIONES</span></div></div>' +
      '<div class="split"><div class="stack">' +
        card('Cinco dimensiones de gobierno TI', govRows, { icon: 'fingerprint', hint: 'Identidad, acceso, monitoreo, continuidad y respaldo. Se evalúan con evidencia, no con declaraciones.' }) +
        card('Acciones de mejora priorizadas', improvements, { icon: 'zap', hint: 'Cada mejora debe indicar el control NIST y el impacto esperado.', actions: btn('Agregar mejora', 'add', { col: 'mejoras', sm: true, icon: 'plus' }) }) +
      '</div><div class="stack">' +
        card('Matriz de cumplimiento', table, { icon: 'checkCircle' }) +
        card('Lectura de gobernanza', '<div class="mini-list">' +
          '<div class="mini-list-item"><span class="bullet green"></span><span><b style="color:var(--text-2)">Identidad:</b> tres grupos funcionales, llaves ED25519 y TOTP para administración.</span></div>' +
          '<div class="mini-list-item"><span class="bullet green"></span><span><b style="color:var(--text-2)">Acceso:</b> sudoers acotado, Security Groups por referencia y GRANT limitado.</span></div>' +
          '<div class="mini-list-item"><span class="bullet green"></span><span><b style="color:var(--text-2)">Monitoreo:</b> auditd, UFW logging y revisión de eventos.</span></div>' +
          '<div class="mini-list-item"><span class="bullet green"></span><span><b style="color:var(--text-2)">Continuidad:</b> snapshots EBS, RPO 24 h y RTO 4 h.</span></div>' +
          '<div class="mini-list-item"><span class="bullet green"></span><span><b style="color:var(--text-2)">Respaldo:</b> cron diario, LUKS, GPG y restauración probada.</span></div>' +
        '</div>', { icon: 'info' }) +
        card('Riesgo residual global', '<div class="callout amber">' + I('alertTriangle', 15) + '<span>El riesgo residual global es <b>bajo/medio</b> por la dependencia de una única zona de disponibilidad y de la sesión de AWS Academy. Las mejoras propuestas reducen ambos riesgos al migrar a una cuenta estándar.</span></div>', { icon: 'activity' }) +
      '</div></div>';
  };

  /* ------------------------------- documento ------------------------------- */
  V.renderDocumento = function () {
    const S = TI.stats;
    const meta = S.meta;
    const toc = [
      ['0', 'Portada y resumen ejecutivo', 1],
      ['1', 'Planificación y gestión', S.tasks.length],
      ['2', 'Problemática y requerimientos', S.reqs.length],
      ['3', 'Alternativas cloud y selección', S.providers.length],
      ['4', 'Controles NIST SP 800-53', S.controls.length],
      ['5', 'Implementación y evidencias', S.logs.length],
      ['6', 'Validación y hallazgos', S.tests.length + S.findings.length],
      ['7', 'Evaluación final', S.cia.length + S.risks.length + S.gov.length + S.improvements.length]
    ];
    const paper = '<div class="paper"><div class="paper-top"></div><div class="paper-watermark">13</div><div class="paper-inner">' +
      '<div class="paper-mark"><span class="pm-box">13</span>TI3062 · PROYECTO INTEGRADOR</div>' +
      '<div class="paper-kicker">Documento técnico generado desde los datos</div>' +
      '<div class="paper-title">' + E(meta.tema || 'Proyecto Integrador de Seguridad') + '</div>' +
      '<div class="paper-sub">' + E((meta.resumen || '').slice(0, 220)) + '…</div>' +
      '<div class="paper-meta">' +
        '<div><span>Estudiante</span><b>' + E(meta.estudiante) + '</b></div>' +
        '<div><span>Número de lista</span><b>NN ' + E(meta.numeroLista || '13') + '</b></div>' +
        '<div><span>Asignatura</span><b>' + E(meta.asignatura) + '</b></div>' +
        '<div><span>Sede</span><b>' + E(meta.sede) + '</b></div>' +
        '<div><span>Sistema</span><b>' + E(meta.urlSistema) + '</b></div>' +
        '<div><span>Repositorio</span><b>' + E(meta.urlRepositorio) + '</b></div>' +
      '</div><div class="paper-foot"><span>Generado: ' + E(TI.fmtDate(meta.fechaGeneracion || TI.todayISO(), 'long')) + '</span><span>TI3062 · EVA 4</span></div>' +
    '</div></div>';
    const tocHTML = '<div class="paper-toc"><h4>Contenido del documento</h4><div class="paper-toc-list">' + toc.map(function (t) {
      return '<div class="paper-toc-row"><span class="pt-num">' + t[0] + '</span><span class="pt-name">' + E(t[1]) + '</span><span class="pt-count">' + t[2] + '</span></div>';
    }).join('') + '</div></div>' +
      '<div class="data-stats">' +
        '<div class="data-stat"><span>Registros</span><b>' + (S.tasks.length + S.reqs.length + S.logs.length + S.tests.length + S.risks.length) + '</b></div>' +
        '<div class="data-stat"><span>JSON</span><b>' + TI.bytes(S.jsonSize) + '</b></div>' +
        '<div class="data-stat"><span>Fuente</span><b>' + E(TI.source === 'local' ? 'Navegador' : TI.source === 'repo' ? 'Repositorio' : 'Respaldo') + '</b></div>' +
        '<div class="data-stat"><span>Preparación</span><b>' + S.readiness + '%</b></div>' +
      '</div>';
    const actions = '<div class="action-card"><h3>' + I('doc', 13) + 'Generar el entregable</h3><p>El PDF se construye con los datos actuales. Si editas el proyecto, vuelve a generarlo.</p>' +
      '<div class="action-list">' +
        '<button type="button" class="action-row" data-action="generate-pdf"><span class="ar-icon">' + I('download', 13) + '</span><span class="ar-copy"><b>Generar PDF técnico</b><span>Portada, secciones 0–7, tablas y evidencias</span></span><span class="ar-arrow">' + I('chevron', 13) + '</span></button>' +
        '<button type="button" class="action-row" data-action="export-json"><span class="ar-icon">' + I('save', 13) + '</span><span class="ar-copy"><b>Exportar JSON</b><span>Respaldo portable de todos los datos</span></span><span class="ar-arrow">' + I('chevron', 13) + '</span></button>' +
        '<button type="button" class="action-row" data-action="import-json"><span class="ar-icon">' + I('upload', 13) + '</span><span class="ar-copy"><b>Importar JSON</b><span>Restaurar un proyecto exportado</span></span><span class="ar-arrow">' + I('chevron', 13) + '</span></button>' +
        '<button type="button" class="action-row" data-action="view-json"><span class="ar-icon">' + I('code', 13) + '</span><span class="ar-copy"><b>Ver JSON actual</b><span>Inspeccionar la fuente del documento</span></span><span class="ar-arrow">' + I('chevron', 13) + '</span></button>' +
        '<button type="button" class="action-row" data-action="print"><span class="ar-icon">' + I('list', 13) + '</span><span class="ar-copy"><b>Imprimir esta vista</b><span>Vista rápida para revisión</span></span><span class="ar-arrow">' + I('chevron', 13) + '</span></button>' +
        '<button type="button" class="action-row" data-action="reset-data"><span class="ar-icon">' + I('rotate', 13) + '</span><span class="ar-copy"><b>Restaurar datos del repositorio</b><span>Descarta cambios locales</span></span><span class="ar-arrow">' + I('chevron', 13) + '</span></button>' +
      '</div></div>';
    const delivery = '<div class="delivery-list">' + S.checks.map(function (c) {
      return '<div class="delivery-item"><span class="ck">' + I(c.ok ? 'check' : 'x', 9) + '</span><span class="dl-copy"><b>' + E(c.label) + '</b><span>' + E(c.detail) + '</span></span>' +
        '<span style="margin-left:auto">' + (c.ok ? TI.pill('Cumple') : TI.pill('Pendiente')) + '</span></div>';
    }).join('') + '</div>';
    const deploy = '<div class="mini-list">' +
      '<div class="mini-list-item"><span class="bullet green"></span><span><b style="color:var(--text-2)">Sistema de gestión:</b> sitio estático local-first; publicación prevista en Cloudflare Pages.</span></div>' +
      '<div class="mini-list-item"><span class="bullet green"></span><span><b style="color:var(--text-2)">Aplicación del caso:</b> Portal SOC-13 en web-13 con Nginx, Gunicorn, Flask y MariaDB en bd-13.</span></div>' +
      '<div class="mini-list-item"><span class="bullet"></span><span><b style="color:var(--text-2)">Repositorio:</b> <span class="code">' + E(meta.urlRepositorio) + '</span></span></div>' +
      '<div class="mini-list-item"><span class="bullet"></span><span><b style="color:var(--text-2)">URL pública:</b> <span class="code">' + E(meta.urlSistema) + '</span></span></div>' +
    '</div>';

    return head(TI.sectionById('documento'), btn('Exportar JSON', 'export-json', { icon: 'download' }) + btn('Generar PDF', 'generate-pdf', { kind: 'primary', icon: 'doc' })) +
      '<div class="doc-grid"><div class="stack"><section class="card" style="padding:20px 20px 24px"><div class="card-head"><div><h2>' + I('doc', 16) + 'Vista previa del documento</h2><div class="hint">La portada se actualiza con los metadatos. El PDF completo se genera por secciones.</div></div></div><div class="card-body">' + paper + '</div></section>' +
        '<div class="callout acid">' + I('info', 15) + '<span>El PDF no contiene texto fijo: cada tabla, cifra y evidencia proviene del estado actual. Si cambias un dato, regenera el documento.</span></div></div>' +
        '<div class="stack">' + actions + card('Estado de la entrega', delivery, { icon: 'checkCircle', hint: 'Requisitos verificados automáticamente contra los datos.' }) +
        card('Publicación y alcance', deploy, { icon: 'globe' }) +
        card('Política de datos', '<div class="note-banner">' + I('lock', 14) + '<span>No se incluyen llaves privadas, contraseñas en claro, secretos TOTP/MFA, códigos QR ni códigos de emergencia. La IP pública se presenta parcialmente enmascarada.</span></div>' +
          '<div class="mini-list" style="margin-top:10px"><div class="mini-list-item"><span class="bullet green"></span><span>Los datos se guardan en localStorage y se exportan como JSON.</span></div><div class="mini-list-item"><span class="bullet"></span><span>El PDF se genera en el navegador con jsPDF local, sin enviar datos a terceros.</span></div></div>', { icon: 'shield' }) +
        '</div></div>' +
        card('Índice y volumen de datos', tocHTML, { icon: 'list' });
  };

  /* ------------------------------- router ------------------------------- */
  V.render = function () {
    const view = document.getElementById('view');
    if (!view) return;
    if (!TI.stats) TI.stats = TI.computeStats();
    let html = '';
    switch (TI.ui.section) {
      case 'planificacion': html = V.renderPlanificacion(); break;
      case 'problematica': html = V.renderProblematica(); break;
      case 'cloud': html = V.renderCloud(); break;
      case 'nist': html = V.renderNist(); break;
      case 'infraestructura': html = V.renderInfra(); break;
      case 'bitacora': html = V.renderBitacora(); break;
      case 'validacion': html = V.renderValidacion(); break;
      case 'gobierno': html = V.renderGobierno(); break;
      case 'documento': html = V.renderDocumento(); break;
      default: html = V.renderResumen(); break;
    }
    view.innerHTML = '<div class="page">' + html + '</div>';
  };
})();
