/* ============================================================
   TI3062 · Núcleo de la aplicación
   Estado, utilidades, indicadores, navegación y eventos.
   ============================================================ */
(function () {
  'use strict';

  const TI = window.TI3062 = window.TI3062 || {};
  TI.NN = '13';
  TI.STORAGE_KEY = 'ti3062-proyecto-13';
  TI.DATA_FILE = 'data/proyecto-13.json';
  TI.state = null;
  TI.stats = null;
  TI.source = 'seed';
  TI.views = TI.views || {};

  /* ---------- Iconos (SVG inline, sin dependencias) ---------- */
  const ICONS = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>',
    alert: '<path d="M10.3 3.9 2.5 17.4A2 2 0 0 0 4.2 20h15.6a2 2 0 0 0 1.7-2.6L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
    cloud: '<path d="M17.5 19H7a5 5 0 0 1-.9-9.9A6 6 0 0 1 17.7 8a5.5 5.5 0 0 1-.2 11Z"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8 7.5 9.5 4.3-1.5 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m9 12 2 2 4-4"/>',
    server: '<rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 7h.01M7 17h.01M11 7h6M11 17h6"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    doc: '<path d="M14 3v5h5"/><path d="M6 3h8l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M8 13h8M8 17h5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.2 4.2"/>',
    download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M5 17v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2"/>',
    upload: '<path d="M12 16V4m0 0L8 8m4-4 4 4"/><path d="M5 17v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    edit: '<path d="M4 20h4L19 9a2.1 2.1 0 0 0-3-3L5 17l-1 3Z"/><path d="m14.5 7.5 2 2"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13"/><path d="M10 11v5M14 11v5"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    arrowRight: '<path d="M4 12h15m0 0-5-5m5 5-5 5"/>',
    external: '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8M16 7l2 2M14 9l2 2"/>',
    database: '<ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5"/><path d="M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
    network: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M5 16v-2h14v2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5.2a3.5 3.5 0 0 1 0 6.6M17.5 14.4A6.5 6.5 0 0 1 21.5 20"/>',
    refresh: '<path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M6.1 8A7 7 0 0 1 19 7l1 5M5 12l1 5a7 7 0 0 0 12.9-1"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    sparkles: '<path d="m12 3 1.4 4.1L17.5 8.5l-4.1 1.4L12 14l-1.4-4.1L6.5 8.5l4.1-1.4L12 3Z"/><path d="m19 14 .7 2.3L22 17l-2.3.7L19 20l-.7-2.3L16 17l2.3-.7L19 14ZM5 15l.6 1.9L7.5 17.5l-1.9.6L5 20l-.6-1.9L2.5 17.5l1.9-.6L5 15Z"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/>',
    eye: '<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.7"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
    xCircle: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
    alertTriangle: '<path d="M10.3 3.9 2.5 17.4A2 2 0 0 0 4.2 20h15.6a2 2 0 0 0 1.7-2.6L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    fingerprint: '<path d="M12 11a3 3 0 0 0-3 3c0 2.5 1 4.5 2 6"/><path d="M15 14c0 2.2-.4 4.4-1.2 6.5"/><path d="M8 8a6 6 0 0 1 10 4.5c0 2.6-.4 5-1.2 7"/><path d="M5 12a7 7 0 0 1 7-7c1.7 0 3.3.6 4.6 1.7"/><path d="M5 16c.8 2.2 1.7 4 2.7 5.5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
    hardDrive: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 15h.01M11 15h6"/><path d="M7 9h10"/>',
    activity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    filter: '<path d="M4 5h16l-6 7v6l-4 2v-8L4 5Z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    save: '<path d="M5 3h11l4 4v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M8 3v6h8V3M8 21v-7h8v7"/>',
    rotate: '<path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M6.1 8A7 7 0 0 1 19 7l1 5M5 12l1 5a7 7 0 0 0 12.9-1"/>',
    git: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M6 8.5v3A3.5 3.5 0 0 0 9.5 15h2.5M18 8.5v3a3.5 3.5 0 0 1-3.5 3.5H12"/>',
    play: '<path d="m8 5 11 7-11 7V5Z"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
    zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.2 1.2"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.2-1.2"/>'
  };
  TI.icon = function (name, size) {
    const p = ICONS[name] || ICONS.info;
    return '<svg viewBox="0 0 24 24" width="' + (size || 16) + '" height="' + (size || 16) + '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  };

  /* ---------- Navegación ---------- */
  TI.SECTIONS = [
    { id: 'resumen', label: 'Resumen', kicker: 'Panel de control', title: 'Resumen ejecutivo', icon: 'grid', subtitle: 'Indicadores calculados en tiempo real desde los datos del proyecto.' },
    { id: 'planificacion', label: 'Planificación', kicker: 'Gestión del proyecto', title: 'Planificación y ejecución', icon: 'calendar', subtitle: 'Hitos, tareas, responsables, dependencias y avance del proyecto.' },
    { id: 'problematica', label: 'Problemática', kicker: 'Análisis del caso', title: 'Problemática y requerimientos', icon: 'alert', subtitle: 'Contexto, actores, procesos, necesidades, características y requerimientos RF/RNF.' },
    { id: 'cloud', label: 'Análisis cloud', kicker: 'Decisión de arquitectura', title: 'Alternativas cloud y multicloud', icon: 'cloud', subtitle: 'Comparación de proveedores, costos, seguridad, disponibilidad y justificación.' },
    { id: 'nist', label: 'Controles NIST', kicker: 'Marco de seguridad', title: 'Controles NIST SP 800-53 Rev. 5', icon: 'shield', subtitle: 'Las 20 familias del marco, con capa, requerimiento, riesgo mitigado, justificación y evidencia verificable.' },
    { id: 'infraestructura', label: 'Infraestructura', kicker: 'Implementación AWS', title: 'Infraestructura y endurecimiento', icon: 'server', subtitle: 'Topología VPC-13, Security Groups, identidades, UFW, auditd, LUKS y respaldos.' },
    { id: 'bitacora', label: 'Bitácora', kicker: 'Evidencias', title: 'Bitácora de implementación', icon: 'book', subtitle: 'Registro cronológico de configuraciones, responsables, controles y evidencias.' },
    { id: 'validacion', label: 'Validación', kicker: 'Pruebas y cierre', title: 'Validación y cierre', icon: 'target', subtitle: 'Pruebas P1–P8, hallazgos, análisis CIA y riesgos residuales.' },
    { id: 'gobierno', label: 'Gobierno TI', kicker: 'Evaluación final', title: 'Gobierno TI y mejoras', icon: 'fingerprint', subtitle: 'Coherencia en identidad, acceso, monitoreo, continuidad y respaldo.' },
    { id: 'documento', label: 'Documento', kicker: 'Entregable', title: 'Documento técnico', icon: 'doc', subtitle: 'Vista previa, generación de PDF y respaldo del proyecto en JSON.' }
  ];
  TI.FILTERS = {
    taskQ: '', taskRol: '', taskEstado: '', taskHito: '',
    logQ: '', logInstancia: '',
    testQ: '', testResult: '',
    reqFilter: 'todos'
  };
  TI.sectionById = function (id) {
    return TI.SECTIONS.find(function (s) { return s.id === id; }) || TI.SECTIONS[0];
  };

  /* ---------- Utilidades ---------- */
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  TI.esc = function (v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return ESC[c]; });
  };
  TI.clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  TI.getPath = function (obj, path) {
    if (!path) return obj;
    return path.split('.').reduce(function (acc, k) { return acc == null ? acc : acc[k]; }, obj);
  };
  TI.setPath = function (obj, path, value) {
    if (!path) return value;
    const parts = path.split('.');
    const last = parts.pop();
    let cur = obj;
    parts.forEach(function (k) {
      if (cur[k] == null || typeof cur[k] !== 'object') cur[k] = {};
      cur = cur[k];
    });
    cur[last] = value;
    return obj;
  };
  TI.norm = function (s) {
    return String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  };
  TI.dateObj = function (d) {
    if (!d) return null;
    const x = new Date(String(d).length === 10 ? d + 'T12:00:00' : d);
    return isNaN(x.getTime()) ? null : x;
  };
  TI.fmtDate = function (d, style) {
    const x = TI.dateObj(d);
    if (!x) return d || '—';
    if (style === 'long') return x.toLocaleDateString('es-CL', { day: '2-digit', month: 'long', year: 'numeric' });
    if (style === 'month') return x.toLocaleDateString('es-CL', { month: 'short' }).replace('.', '').toUpperCase();
    if (style === 'day') return x.toLocaleDateString('es-CL', { day: '2-digit' });
    if (style === 'full') return x.toLocaleDateString('es-CL', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
    return x.toLocaleDateString('es-CL', { day: '2-digit', month: 'short' }).replace('.', '');
  };
  TI.todayISO = function () {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  TI.nowLong = function () {
    return new Date().toLocaleDateString('es-CL', { day: '2-digit', month: 'long', year: 'numeric' }) + ' · ' +
      new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' });
  };
  TI.pct = function (v, total) { return total ? Math.round((v / total) * 100) : 0; };
  TI.clamp = function (n, a, b) { return Math.max(a, Math.min(b, n)); };
  TI.daysBetween = function (a, b) {
    const x = TI.dateObj(a), y = TI.dateObj(b);
    if (!x || !y) return 0;
    return Math.round((y - x) / 86400000);
  };
  TI.addDays = function (d, n) {
    const x = TI.dateObj(d) || new Date();
    x.setDate(x.getDate() + n);
    return x.toISOString().slice(0, 10);
  };
  TI.bytes = function (n) {
    if (n == null) return '—';
    if (n < 1024) return n + ' B';
    if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
    return (n / 1048576).toFixed(2) + ' MB';
  };
  TI.tone = function (v) {
    const s = TI.norm(v);
    if (/^(completada|aprobada|implementado|cumple|bajo|activo|si|sí|ok|verde)$/.test(s)) return 'ok';
    if (/^(en curso|parcial|cumple parcialmente|medio|planificado|desviacion|observacion|en analisis|contenido)$/.test(s)) return 'warn';
    if (/^(fallida|falla|bloqueada|alto|no cumple|critico|critica|abierto|rojo)$/.test(s)) return 'bad';
    if (/^(pendiente|sin ip|no aplica|—)$/.test(s)) return 'mute';
    return 'info';
  };
  TI.pill = function (v, extra) {
    if (v == null || v === '') return '';
    const t = typeof extra === 'string' ? extra : TI.tone(v);
    return '<span class="pill ' + t + '">' + TI.esc(v) + '</span>';
  };
  TI.roleClass = function (role) {
    const n = TI.norm(role);
    if (n.indexOf('admin') === 0) return 'role-administracion';
    if (n.indexOf('desarrollo') === 0) return 'role-desarrollo';
    if (n.indexOf('auditor') === 0) return 'role-auditoria';
    return 'role-administracion';
  };
  TI.roleColor = function (role) {
    const n = TI.norm(role);
    if (n.indexOf('admin') === 0) return '#b69cff';
    if (n.indexOf('desarrollo') === 0) return '#b8ff6a';
    if (n.indexOf('auditor') === 0) return '#ffc857';
    return '#8b5cf6';
  };
  TI.statusIcon = function (ok) {
    return TI.icon(ok ? 'check' : 'x', 10);
  };
  TI.safeText = function (v) {
    return String(v == null ? '' : v)
      .replace(/-----BEGIN [^-]+-----[\s\S]*?-----END [^-]+-----/g, '[llave privada omitida]')
      .replace(/\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/g, '[credencial omitida]');
  };

  /* ---------- Indicadores ---------- */
  TI.computeStats = function () {
    const s = TI.state || {};
    const tasks = Array.isArray(s.tareas) ? s.tareas : [];
    const hitos = Array.isArray(s.hitos) ? s.hitos : [];
    const reqs = Array.isArray(s.requerimientos) ? s.requerimientos : [];
    const controls = Array.isArray(s.controles) ? s.controles : [];
    const tests = Array.isArray(s.pruebas) ? s.pruebas : [];
    const risks = Array.isArray(s.riesgos) ? s.riesgos : [];
    const logs = Array.isArray(s.bitacora) ? s.bitacora : [];
    const findings = Array.isArray(s.hallazgos) ? s.hallazgos : [];
    const cia = Array.isArray(s.cia) ? s.cia : [];
    const gov = Array.isArray(s.gobierno) ? s.gobierno : [];
    const improvements = Array.isArray(s.mejoras) ? s.mejoras : [];
    const providers = (s.cloud && Array.isArray(s.cloud.proveedores)) ? s.cloud.proveedores : [];
    const chars = (s.problematica && Array.isArray(s.problematica.caracteristicas)) ? s.problematica.caracteristicas : [];

    const statuses = ['Completada', 'En curso', 'Pendiente', 'Bloqueada'];
    const byStatus = {};
    statuses.forEach(function (st) { byStatus[st] = tasks.filter(function (t) { return t.estado === st; }).length; });
    const done = byStatus['Completada'];
    const progress = TI.pct(done, tasks.length);

    const milestoneStats = hitos.map(function (h) {
      const ts = tasks.filter(function (t) { return t.hito === h.id; });
      const d = ts.filter(function (t) { return t.estado === 'Completada'; }).length;
      return Object.assign({}, h, { total: ts.length, done: d, progress: TI.pct(d, ts.length) });
    });

    const layers = ['Identidad', 'Red', 'Aplicación', 'Proveedor'];
    const layerStats = layers.map(function (layer) {
      const cs = controls.filter(function (c) { return c.capa === layer; });
      const impl = cs.filter(function (c) { return c.estado === 'Implementado'; }).length;
      return { layer: layer, total: cs.length, implemented: impl, controls: cs };
    });

    const roles = ['Administración', 'Desarrollo', 'Auditoría'];
    const roleStats = roles.map(function (role) {
      const ts = tasks.filter(function (t) { return t.rol === role; });
      const d = ts.filter(function (t) { return t.estado === 'Completada'; }).length;
      return { role: role, total: ts.length, done: d, progress: TI.pct(d, ts.length) };
    });

    const rf = reqs.filter(function (r) { return r.tipo === 'Funcional'; });
    const rnf = reqs.filter(function (r) { return String(r.tipo || '').indexOf('No funcional') === 0; });
    const controlsImpl = controls.filter(function (c) { return c.estado === 'Implementado'; }).length;

    const testResults = { Aprobada: 0, Fallida: 0, Pendiente: 0 };
    tests.forEach(function (t) {
      if (testResults[t.resultado] == null) testResults[t.resultado] = 0;
      testResults[t.resultado] += 1;
    });
    const testsApproved = tests.filter(function (t) { return /^Aprobada/.test(t.resultado || ''); }).length;
    const testsFailed = testResults['Fallida'] || 0;
    const testsPending = testResults['Pendiente'] || 0;
    const requiredTests = ['P1', 'P2', 'P3', 'P4'];
    const hasRequiredTests = requiredTests.every(function (id) { return tests.some(function (t) { return t.id === id; }); });

    const residual = { Bajo: 0, Medio: 0, Alto: 0 };
    risks.forEach(function (r) {
      const key = r.residual || r.nivel || 'Medio';
      if (residual[key] == null) residual[key] = 0;
      residual[key] += 1;
    });

    const govScore = gov.length ? Math.round(gov.reduce(function (acc, g) {
      if (g.estado === 'Cumple') return acc + 100;
      if (g.estado === 'Cumple parcialmente') return acc + 50;
      return acc;
    }, 0) / gov.length) : 0;

    const evidenceCount = logs.filter(function (l) { return l.evidencia; }).length + tests.filter(function (t) { return t.evidencia; }).length;

    const requiredMeta = ['estudiante', 'numeroLista', 'tema', 'urlSistema', 'urlRepositorio'];
    const meta = s.meta || {};
    const metaOk = requiredMeta.every(function (k) { return String(meta[k] || '').trim().length > 0; });

    const checks = [
      { label: '3 o más hitos definidos', ok: hitos.length >= 3, detail: hitos.length + ' hitos', section: 'planificacion' },
      { label: '10 o más tareas con rol, hito y fechas', ok: tasks.length >= 10 && tasks.every(function (t) { return t.rol && t.hito && t.inicio && t.fin && t.dependencia && t.estado; }), detail: tasks.length + ' tareas completas', section: 'planificacion' },
      { label: 'Mínimo 4 RF y 4 RNF', ok: rf.length >= 4 && rnf.length >= 4, detail: rf.length + ' RF · ' + rnf.length + ' RNF', section: 'problematica' },
      { label: 'Entre 3 y 5 características clave', ok: chars.length >= 3 && chars.length <= 5, detail: chars.length + ' características', section: 'problematica' },
      { label: '2 o más proveedores cloud comparados', ok: providers.length >= 2, detail: providers.length + ' proveedores', section: 'cloud' },
      { label: '3 o más controles NIST justificados', ok: controls.length >= 3 && controls.every(function (c) { return c.codigo && c.riesgo && c.punto && c.capa && c.requerimiento; }), detail: controls.length + ' controles', section: 'nist' },
      { label: 'Pruebas obligatorias P1–P4 registradas', ok: hasRequiredTests, detail: hasRequiredTests ? 'P1–P4 presentes' : 'Faltan pruebas obligatorias', section: 'validacion' },
      { label: '4 o más pruebas de validación', ok: tests.length >= 4, detail: tests.length + ' pruebas', section: 'validacion' },
      { label: 'Hallazgos clasificados y vinculados', ok: findings.length >= 1 && findings.every(function (f) { return f.clasificacion && f.requerimiento && f.control; }), detail: findings.length + ' hallazgos', section: 'validacion' },
      { label: 'Análisis CIA completo', ok: ['Confidencialidad', 'Integridad', 'Disponibilidad'].every(function (p) { return cia.some(function (c) { return c.pilar === p; }); }), detail: cia.length + ' pilares', section: 'validacion' },
      { label: '3 o más riesgos residuales', ok: risks.length >= 3 && risks.every(function (r) { return r.residual && r.control; }), detail: risks.length + ' riesgos', section: 'validacion' },
      { label: 'Gobierno TI en 5 dimensiones', ok: gov.length >= 5, detail: gov.length + ' dimensiones', section: 'gobierno' },
      { label: '3 o más acciones de mejora con NIST', ok: improvements.length >= 3 && improvements.every(function (m) { return m.accion && m.control && m.impacto; }), detail: improvements.length + ' mejoras', section: 'gobierno' },
      { label: 'Bitácora con evidencia por registro', ok: logs.length > 0 && logs.every(function (l) { return l.evidencia; }), detail: logs.length + ' registros', section: 'bitacora' },
      { label: 'Metadatos y URLs completos', ok: metaOk, detail: metaOk ? 'Portada lista' : 'Completa los metadatos', section: 'documento' },
      { label: 'Generador PDF disponible sin conexión', ok: !!(window.jspdf && window.jspdf.jsPDF), detail: window.jspdf ? 'jsPDF local' : 'No disponible', section: 'documento' }
    ];
    const readiness = TI.pct(checks.filter(function (c) { return c.ok; }).length, checks.length);

    const sortedLogs = logs.slice().sort(function (a, b) { return String(b.fecha).localeCompare(String(a.fecha)); });
    const openTasks = tasks.filter(function (t) { return t.estado !== 'Completada'; }).sort(function (a, b) { return String(a.inicio).localeCompare(String(b.inicio)); });

    let jsonSize = 0;
    try { jsonSize = new Blob([JSON.stringify(s)], { type: 'application/json' }).size; } catch (e) { jsonSize = 0; }

    return {
      tasks: tasks, hitos: hitos, milestoneStats: milestoneStats, byStatus: byStatus, done: done,
      progress: progress, roles: roleStats, controls: controls, controlsImpl: controlsImpl,
      layers: layerStats, reqs: reqs, rf: rf, rnf: rnf, tests: tests, testResults: testResults,
      testsApproved: testsApproved, testsFailed: testsFailed, testsPending: testsPending,
      risks: risks, residual: residual, findings: findings, cia: cia, gov: gov, govScore: govScore,
      improvements: improvements, providers: providers, logs: logs, sortedLogs: sortedLogs,
      evidenceCount: evidenceCount, checks: checks, readiness: readiness,
      openTasks: openTasks, nextTask: openTasks[0] || null,
      lastLog: sortedLogs[0] || null, jsonSize: jsonSize,
      meta: meta, caso: s.caso || {}, infra: s.infra || {}, cloud: s.cloud || {},
      problematica: s.problematica || {}
    };
  };

  /* ---------- Persistencia ---------- */
  const EMPTY = {
    meta: { estudiante: '', numeroLista: '13', carrera: '', asignatura: 'TI3062', sede: 'La Serena', docente: '', tema: '', fechaGeneracion: '', urlSistema: '', urlRepositorio: '', resumen: '' },
    hitos: [], tareas: [], problematica: { contexto: '', actores: [], procesos: [], necesidades: [], caracteristicas: [], dependencias: [], limitaciones: [] },
    caso: { nombre: '', descripcion: '', stack: '', url: '', tablas: [], relacion: '', funcionalidades: [], seguridad: [], despliegue: [] },
    requerimientos: [], cloud: { criterios: [], proveedores: [], seleccion: '', justificacion: '' },
    infra: { topologia: '', zona: '', justificacionZona: '', sg: [], ufw: { web: [], bd: [] }, endurecimiento: [], identidades: [], respaldos: {}, disponibilidad: '', evidencias: [] },
    controles: [], evidencias: [], bitacora: [], pruebas: [], hallazgos: [], cia: [], riesgos: [], gobierno: [], mejoras: []
  };

  TI.normalize = function (raw) {
    if (!raw || typeof raw !== 'object') throw new Error('El archivo no contiene un objeto de proyecto válido.');
    const out = TI.clone(EMPTY);
    Object.keys(raw).forEach(function (k) {
      if (k === 'meta' || k === 'problematica' || k === 'caso' || k === 'cloud' || k === 'infra') {
        out[k] = Object.assign({}, out[k], raw[k] || {});
      } else if (Array.isArray(raw[k])) {
        out[k] = raw[k];
      } else {
        out[k] = raw[k];
      }
    });
    out.meta = Object.assign({}, EMPTY.meta, out.meta || {});
    out.problematica = Object.assign({}, EMPTY.problematica, out.problematica || {});
    out.caso = Object.assign({}, EMPTY.caso, out.caso || {});
    out.cloud = Object.assign({}, EMPTY.cloud, out.cloud || {});
    out.infra = Object.assign({}, EMPTY.infra, out.infra || {});
    out.infra.ufw = Object.assign({ web: [], bd: [] }, out.infra.ufw || {});
    out.infra.respaldos = Object.assign({}, out.infra.respaldos || {});
    out.tareas = (out.tareas || []).map(function (t, i) {
      return Object.assign({ hito: (out.hitos && out.hitos[0] ? out.hitos[0].id : 'H1'), rol: 'Administración', dependencia: '—', estado: 'Pendiente', id: 'T' + String(i + 1).padStart(2, '0') }, t);
    });
    out.hitos = out.hitos || [];
    out.requerimientos = out.requerimientos || [];
    out.controles = out.controles || [];
    out.evidencias = out.evidencias || [];
    out.bitacora = out.bitacora || [];
    out.pruebas = out.pruebas || [];
    out.hallazgos = out.hallazgos || [];
    out.cia = out.cia || [];
    out.riesgos = out.riesgos || [];
    out.gobierno = out.gobierno || [];
    out.mejoras = out.mejoras || [];
    if (String(out.meta.numeroLista) !== '13') {
      throw new Error('El archivo corresponde al NN ' + out.meta.numeroLista + '. Este proyecto usa NN 13.');
    }
    return out;
  };

  TI.loadState = async function () {
    let data = null;
    let source = 'seed';
    try {
      const raw = localStorage.getItem(TI.STORAGE_KEY);
      if (raw) { data = JSON.parse(raw); source = 'local'; }
    } catch (e) { data = null; }
    if (!data) {
      try {
        const res = await fetch(TI.DATA_FILE, { cache: 'no-store' });
        if (res.ok) { data = await res.json(); source = 'repo'; }
      } catch (e) { /* file:// o sin red */ }
    }
    if (!data && window.SEED_DATA) { data = TI.clone(window.SEED_DATA); source = 'seed'; }
    if (!data) throw new Error('No se encontró data/proyecto-13.json ni datos embebidos.');
    TI.state = TI.normalize(data);
    TI.source = source;
    if (source !== 'local') {
      try { localStorage.setItem(TI.STORAGE_KEY, JSON.stringify(TI.state)); } catch (e) { /* cuota */ }
    }
  };

  TI.save = function (message) {
    try {
      localStorage.setItem(TI.STORAGE_KEY, JSON.stringify(TI.state));
      localStorage.setItem(TI.STORAGE_KEY + '-saved', new Date().toISOString());
      TI.setSaveStatus('Guardado');
      if (message) TI.toast(message);
    } catch (e) {
      TI.setSaveStatus('Sin guardar');
      TI.toast('No se pudo guardar localmente. Exporta el JSON para no perder cambios.', 'error');
    }
    TI.stats = TI.computeStats();
    if (TI.views && TI.views.renderChrome) TI.views.renderChrome();
  };

  TI.setSaveStatus = function (text) {
    const el = document.getElementById('save-status');
    if (el) el.innerHTML = '<i></i> ' + TI.esc(text);
  };

  TI.exportJSON = function () {
    const blob = new Blob([JSON.stringify(TI.state, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'proyecto-13.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    TI.toast('JSON exportado. Guárdalo en /data/proyecto-13.json del repositorio.');
  };

  TI.importJSON = function (file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function () {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        TI.state = TI.normalize(parsed);
        TI.save('Proyecto importado y restaurado.');
        if (TI.views && TI.views.render) TI.views.render();
      } catch (e) {
        TI.toast('JSON inválido: ' + e.message, 'error');
      }
    };
    reader.onerror = function () { TI.toast('No se pudo leer el archivo.', 'error'); };
    reader.readAsText(file, 'utf-8');
  };

  TI.resetToRepo = async function () {
    try { localStorage.removeItem(TI.STORAGE_KEY); } catch (e) { /* noop */ }
    try {
      const res = await fetch(TI.DATA_FILE, { cache: 'no-store' });
      if (res.ok) {
        TI.state = TI.normalize(await res.json());
        TI.source = 'repo';
      } else if (window.SEED_DATA) {
        TI.state = TI.normalize(TI.clone(window.SEED_DATA));
        TI.source = 'seed';
      } else {
        throw new Error('No hay datos disponibles.');
      }
      TI.save('Datos restaurados desde el repositorio.');
      if (TI.views && TI.views.render) TI.views.render();
    } catch (e) {
      TI.toast('No se pudo restaurar: ' + e.message, 'error');
    }
  };

  TI.nextId = function (prefix, arr, pad) {
    let max = 0;
    (arr || []).forEach(function (item) {
      const v = String((item && item.id) || '');
      const m = v.match(/(\d+)$/);
      if (m) max = Math.max(max, parseInt(m[1], 10));
    });
    return prefix + String(max + 1).padStart(pad == null ? 2 : pad, '0');
  };

  /* ---------- Navegación / render ---------- */
  TI.navigate = function (id, opts) {
    opts = opts || {};
    const target = TI.sectionById(id).id;
    TI.ui.section = target;
    const hash = '#' + target;
    if (location.hash !== hash) {
      try { history.pushState(null, '', hash); } catch (e) { location.hash = target; }
    }
    document.body.classList.remove('menu-open');
    TI.renderAll();
    if (!opts.keepScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  TI.renderAll = function () {
    TI.stats = TI.computeStats();
    if (TI.views && TI.views.renderChrome) TI.views.renderChrome();
    if (TI.views && TI.views.render) TI.views.render();
  };

  TI.refreshChrome = function () {
    TI.stats = TI.computeStats();
    if (TI.views && TI.views.renderChrome) TI.views.renderChrome();
  };

  /* ---------- Eventos ---------- */
  TI.bind = function () {
    document.addEventListener('click', function (e) {
      const nav = e.target.closest('[data-nav]');
      if (nav) {
        e.preventDefault();
        TI.navigate(nav.getAttribute('data-nav'));
        return;
      }
      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;
      const action = actionEl.getAttribute('data-action');
      TI.handleAction(action, actionEl, e);
    });

    document.addEventListener('input', function (e) {
      const el = e.target.closest('[data-filter]');
      if (!el) return;
      const key = el.getAttribute('data-filter');
      TI.FILTERS[key] = el.value;
      if (key.indexOf('task') === 0 && TI.views.updateTasks) TI.views.updateTasks();
      else if (key.indexOf('log') === 0 && TI.views.updateLogs) TI.views.updateLogs();
      else if (key.indexOf('test') === 0 && TI.views.updateTests) TI.views.updateTests();
    });
    document.addEventListener('change', function (e) {
      const el = e.target.closest('[data-filter]');
      if (!el) return;
      const key = el.getAttribute('data-filter');
      TI.FILTERS[key] = el.value;
      if (key.indexOf('task') === 0 && TI.views.updateTasks) TI.views.updateTasks();
      else if (key.indexOf('log') === 0 && TI.views.updateLogs) TI.views.updateLogs();
      else if (key.indexOf('test') === 0 && TI.views.updateTests) TI.views.updateTests();
    });

    const importInput = document.getElementById('import-file');
    if (importInput) {
      importInput.addEventListener('change', function () {
        TI.importJSON(importInput.files && importInput.files[0]);
        importInput.value = '';
      });
    }

    document.addEventListener('keydown', function (e) {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        TI.openSearch();
        return;
      }
      if (e.key === '/' && !/input|textarea|select/i.test((document.activeElement || {}).tagName || '')) {
        e.preventDefault();
        TI.openSearch();
        return;
      }
      if (e.key === 'Escape') {
        if (TI.isSearchOpen && TI.isSearchOpen()) { TI.closeSearch(); return; }
        if (TI.isModalOpen && TI.isModalOpen()) { TI.closeModal(); return; }
        document.body.classList.remove('menu-open');
      }
      if (TI.isSearchOpen && TI.isSearchOpen()) TI.searchKey(e);
    });

    window.addEventListener('hashchange', function () {
      const id = (location.hash || '#resumen').slice(1);
      if (id !== TI.ui.section) {
        TI.ui.section = TI.sectionById(id).id;
        TI.renderAll();
      }
    });
  };

  TI.handleAction = function (action, el, e) {
    const col = el.getAttribute('data-col');
    const idx = el.getAttribute('data-idx');
    switch (action) {
      case 'open-menu': document.body.classList.add('menu-open'); break;
      case 'close-menu': document.body.classList.remove('menu-open'); break;
      case 'open-search': TI.openSearch(); break;
      case 'close-search': TI.closeSearch(); break;
      case 'close-modal': TI.closeModal(); break;
      case 'generate-pdf': TI.generatePDF(); break;
      case 'export-json': TI.exportJSON(); break;
      case 'import-json': { const f = document.getElementById('import-file'); if (f) f.click(); break; }
      case 'view-json': TI.openJSON(); break;
      case 'reset-data': TI.confirmReset(); break;
      case 'edit-meta': TI.openMetaEditor(); break;
      case 'edit-problem': TI.openProblemEditor(); break;
      case 'edit-cloud': TI.openCloudEditor(); break;
      case 'edit-infra': TI.openInfraEditor(); break;
      case 'edit-caso': TI.openCasoEditor(); break;
      case 'edit-respaldos': TI.openRespaldosEditor(); break;
      case 'add': if (col) TI.openCollectionEditor(col, null); break;
      case 'edit': if (col && idx != null) TI.openCollectionEditor(col, parseInt(idx, 10)); break;
      case 'delete': if (col && idx != null) TI.confirmDelete(col, parseInt(idx, 10)); break;
      case 'copy': TI.copy(el.getAttribute('data-copy') || ''); break;
      case 'filter-req': TI.FILTERS.reqFilter = el.getAttribute('data-value') || 'todos'; if (TI.views.updateReqTable) TI.views.updateReqTable(); break;
      case 'search-go': {
        const section = el.getAttribute('data-section');
        const query = el.getAttribute('data-query') || '';
        if (section === 'planificacion') TI.FILTERS.taskQ = query;
        else if (section === 'bitacora') TI.FILTERS.logQ = query;
        else if (section === 'validacion') TI.FILTERS.testQ = query;
        TI.closeSearch();
        TI.navigate(section);
        break;
      }
      case 'print': window.print(); break;
      default: break;
    }
  };

  /* ---------- Toast / copiar ---------- */
  TI.toast = function (message, type) {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const el = document.createElement('div');
    el.className = 'toast' + (type === 'error' ? ' error' : '');
    el.innerHTML = TI.icon(type === 'error' ? 'alertTriangle' : 'checkCircle', 15) + '<span>' + TI.esc(message) + '</span>';
    root.appendChild(el);
    setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity .2s, transform .2s';
      setTimeout(function () { el.remove(); }, 220);
    }, type === 'error' ? 5600 : 3800);
  };
  TI.copy = function (text) {
    const done = function () { TI.toast('Copiado al portapapeles.'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text, done); });
    } else fallbackCopy(text, done);
  };
  function fallbackCopy(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { TI.toast('No se pudo copiar.', 'error'); }
    ta.remove();
  }

  /* ---------- PDF ---------- */
  TI.generatePDF = function () {
    if (!window.TI3062PDF || !window.TI3062PDF.generate) {
      TI.toast('El generador PDF no está disponible.', 'error');
      return;
    }
    try {
      TI.toast('Generando documento desde los datos actuales…');
      setTimeout(function () {
        try {
          window.TI3062PDF.generate(TI.state);
          TI.toast('PDF generado. Revisa tu carpeta de descargas.');
        } catch (err) {
          console.error(err);
          TI.toast('Error al generar el PDF: ' + err.message, 'error');
        }
      }, 120);
    } catch (e) {
      TI.toast('Error al generar el PDF: ' + e.message, 'error');
    }
  };

  /* ---------- Arranque ---------- */
  TI.boot = async function () {
    try {
      await TI.loadState();
      const initial = (location.hash || '#resumen').slice(1);
      TI.ui = { section: TI.sectionById(initial).id };
      TI.bind();
      if (TI.views && TI.views.renderChrome) TI.views.renderChrome();
      if (TI.views && TI.views.render) TI.views.render();
      TI.setSaveStatus(TI.source === 'local' ? 'Guardado local' : 'Sincronizado');
      if (TI.source === 'seed') TI.toast('Datos cargados desde el respaldo embebido.');
    } catch (e) {
      console.error(e);
      const view = document.getElementById('view');
      if (view) {
        view.innerHTML = '<div class="page"><div class="card"><div class="card-body"><div class="empty-state">' +
          TI.icon('alertTriangle', 30) + '<b>No se pudo cargar el proyecto</b><span>' + TI.esc(e.message) +
          '</span><span>Verifica que exista <code class="code">data/proyecto-13.json</code> y recarga la página.</span></div></div></div></div>';
      }
    }
  };
})();
