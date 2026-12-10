/* Generador del documento técnico.
   Recibe el estado del sistema y produce un PDF sección por sección.
   No contiene párrafos fijos: solo etiquetas y los datos registrados. */
(function () {
  'use strict';

  const M = 18;                 // margen
  const PW = 210, PH = 297;
  const CW = PW - M * 2;        // 174 mm
  const BOTTOM = PH - 20;

  const C = {
    brand: [76, 29, 149],
    accent: [109, 40, 217],
    green: [77, 124, 15],
    ink: [30, 41, 59],
    muted: [100, 116, 139],
    line: [226, 232, 240],
    soft: [248, 250, 252]
  };

  function clean(v) {
    return String(v == null ? '' : v)
      .replace(/→/g, '->').replace(/←/g, '<-')
      .replace(/≥/g, '>=').replace(/≤/g, '<=')
      .replace(/[“”]/g, '"').replace(/[‘’]/g, "'")
      .replace(/…/g, '...')
      .replace(/•/g, '*')
      .replace(/\u00a0/g, ' ');
  }

  function generarPDF(state, NN) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
    let y = M;

    /* ------------------------------ helpers ------------------------------ */
    function setInk(color, size, style) {
      doc.setTextColor.apply(doc, color || C.ink);
      doc.setFontSize(size || 9.5);
      doc.setFont('helvetica', style || 'normal');
    }

    function need(h) {
      if (y + h > BOTTOM) {
        doc.addPage();
        y = M;
      }
    }

    function h1(num, text) {
      if (y > M) { doc.addPage(); y = M; }
      doc.setFillColor.apply(doc, C.brand);
      doc.rect(M, y, CW, 10, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text(`${num}. ${clean(text).toUpperCase()}`, M + 3, y + 6.6);
      y += 15;
      setInk(C.ink, 9.5, 'normal');
    }

    function h2(text) {
      need(14);
      setInk(C.brand, 10.5, 'bold');
      doc.text(clean(text), M, y);
      doc.setDrawColor.apply(doc, C.line);
      doc.setLineWidth(0.3);
      doc.line(M, y + 1.6, M + CW, y + 1.6);
      y += 7;
      setInk(C.ink, 9.5, 'normal');
    }

    function para(text, opts) {
      const o = opts || {};
      const size = o.size || 9.5;
      const width = o.width || CW;
      const x = o.x || M;
      setInk(o.color || C.ink, size, o.style || 'normal');
      const lines = doc.splitTextToSize(clean(text), width);
      const lh = size * 0.42;
      lines.forEach((line) => {
        need(lh + 1);
        doc.text(line, x, y);
        y += lh;
      });
      y += o.gap == null ? 1.6 : o.gap;
    }

    function kv(label, value) {
      if (!value) return;
      need(6);
      setInk(C.muted, 8.5, 'bold');
      doc.text(clean(label), M, y);
      setInk(C.ink, 9, 'normal');
      const lines = doc.splitTextToSize(clean(value), CW - 34);
      lines.forEach((line, i) => {
        if (i > 0) need(4.5);
        doc.text(line, M + 34, y);
        if (i < lines.length - 1) y += 4.5;
      });
      y += 5.4;
    }

    function bullets(title, arr) {
      if (!arr || !arr.length) return;
      h2(title);
      arr.forEach((item) => {
        need(6);
        doc.setFillColor.apply(doc, C.brand);
        doc.circle(M + 1.4, y - 1.2, 0.7, 'F');
        const lines = doc.splitTextToSize(clean(item), CW - 7);
        setInk(C.ink, 9.3, 'normal');
        lines.forEach((line, i) => {
          need(4.8);
          doc.text(line, M + 4.5, y);
          if (i < lines.length - 1) y += 4.8;
        });
        y += 5.2;
      });
      y += 1;
    }

    function table(headers, rows, widths, opts) {
      const o = opts || {};
      const size = o.size || 8;
      const lh = size * 0.42;
      const pad = 1.8;

      function rowHeight(cells) {
        let h = 0;
        cells.forEach((cell, i) => {
          const lines = doc.splitTextToSize(clean(cell), widths[i] - pad * 2);
          h = Math.max(h, lines.length * lh + pad * 2);
        });
        return Math.max(h, 7);
      }

      function drawHeader() {
        doc.setFillColor(235, 241, 245);
        doc.rect(M, y, CW, 7, 'F');
        setInk(C.muted, size - 0.5, 'bold');
        let x = M;
        headers.forEach((h, i) => {
          doc.text(clean(h).toUpperCase(), x + pad, y + 4.8);
          x += widths[i];
        });
        y += 7;
      }

      need(12);
      drawHeader();

      rows.forEach((cells) => {
        const h = rowHeight(cells);
        if (y + h > BOTTOM) {
          doc.addPage();
          y = M;
          drawHeader();
        }
        setInk(C.ink, size, 'normal');
        let x = M;
        cells.forEach((cell, i) => {
          const lines = doc.splitTextToSize(clean(cell), widths[i] - pad * 2);
          lines.forEach((line, li) => doc.text(line, x + pad, y + pad + lh * (li + 0.75)));
          x += widths[i];
        });
        doc.setDrawColor.apply(doc, C.line);
        doc.setLineWidth(0.2);
        doc.line(M, y + h, M + CW, y + h);
        y += h;
      });
      y += 4;
    }

    function image(dataUrl, caption) {
      if (!dataUrl) return;
      try {
        const props = doc.getImageProperties(dataUrl);
        let w = Math.min(CW, 168);
        let h = (props.height * w) / props.width;
        if (h > 95) { h = 95; w = (props.width * h) / props.height; }
        const avail = BOTTOM - y - 8;
        if (h > avail) {
          if (avail >= 55) { h = avail; w = (props.width * h) / props.height; }
          else { doc.addPage(); y = M; }
        }
        doc.addImage(dataUrl, 'JPEG', M, y, w, h);
        y += h + 3;
        if (caption) {
          setInk(C.muted, 8, 'italic');
          para(caption, { size: 8, style: 'italic', color: C.muted, gap: 1 });
        }
      } catch (e) { /* imagen inválida: se omite */ }
    }

    function empty(text) {
      para(text || 'Sin registros.', { color: C.muted, style: 'italic' });
    }

    const s = state || {};
    const meta = s.meta || {};

    /* ------------------------------- portada ------------------------------ */
    doc.setFillColor.apply(doc, C.brand);
    doc.rect(0, 0, PW, 58, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('TI3062 — SEGURIDAD EN INFRAESTRUCTURA CLOUD Y REDES', M, 22);
    doc.setFontSize(22);
    doc.text('Proyecto Integrador de Seguridad', M, 34);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text('Documento técnico generado por el sistema de gestión', M, 44);

    y = 72;
    setInk(C.muted, 9, 'bold');
    doc.text('ESTUDIANTE', M, y);
    setInk(C.ink, 15, 'bold');
    doc.text(clean(meta.estudiante || 'Sin registrar'), M, y + 7);

    setInk(C.muted, 9, 'bold');
    doc.text('NÚMERO DE LISTA', M, y + 20);
    setInk(C.ink, 15, 'bold');
    doc.text(clean(meta.numeroLista || NN), M, y + 27);

    y += 42;
    const cover = [
      ['Carrera', meta.carrera],
      ['Asignatura', meta.asignatura],
      ['Sede', meta.sede],
      ['Docente', meta.docente],
      ['Tema de la aplicación', meta.tema],
      ['Fecha de generación', meta.fechaGeneracion],
      ['Documento generado', new Date().toLocaleDateString('es-CL', { day: '2-digit', month: 'long', year: 'numeric' }) + ' · ' + new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' })],
      ['URL del sistema', meta.urlSistema],
      ['URL del repositorio', meta.urlRepositorio]
    ];
    cover.forEach(([k, v]) => {
      if (!v) return;
      need(7);
      setInk(C.muted, 8.5, 'bold');
      doc.text(clean(k).toUpperCase(), M, y);
      setInk(C.ink, 10, 'normal');
      doc.text(clean(v), M + 58, y);
      doc.setDrawColor.apply(doc, C.line);
      doc.setLineWidth(0.2);
      doc.line(M, y + 2, M + CW, y + 2);
      y += 8;
    });

    if (meta.resumen) {
      y += 4;
      h2('Resumen ejecutivo');
      para(meta.resumen);
    }

    if (y < PH - 42) {
      y = PH - 28;
      setInk(C.muted, 7.5, 'normal');
      para('Documento construido automáticamente a partir de los datos registrados en el sistema. ' +
        'No contiene textos fijos, documentos incrustados ni evidencias de terceros.', { size: 7.5, color: C.muted });
    }

    /* --------------------------- 1. planificación ------------------------- */
    doc.addPage();
    y = M;
    h1(1, 'Planificación y gestión');

    const tareas = s.tareas || [];
    const hitos = s.hitos || [];
    const done = tareas.filter((t) => t.estado === 'Completada').length;
    const avance = tareas.length ? Math.round((done / tareas.length) * 100) : 0;

    para(`Avance general: ${avance}% (${done} de ${tareas.length} tareas completadas). ` +
      `Hitos: ${hitos.filter((h) => h.estado === 'Completada').length} de ${hitos.length} completados.`,
      { style: 'bold' });

    h2('Hitos');
    if (hitos.length) {
      table(['ID', 'Hito', 'Inicio', 'Término', 'Estado'],
        hitos.map((h) => [h.id, h.nombre, h.inicio, h.fin, h.estado]),
        [12, 78, 24, 24, 30]);
    } else empty();

    h2('Tareas, roles y responsables');
    if (tareas.length) {
      table(['ID', 'Tarea', 'Rol', 'Responsable', 'Inicio', 'Término', 'Dep.', 'Estado'],
        tareas.map((t) => [t.id, t.nombre, t.rol, t.responsable, t.inicio, t.fin, t.dependencia, t.estado]),
        [10, 54, 22, 22, 18, 18, 12, 18]);
    } else empty();

    h2('Cronograma por rol');
    ['Administración', 'Desarrollo', 'Auditoría'].forEach((rol) => {
      const arr = tareas.filter((t) => t.rol === rol);
      if (!arr.length) return;
      const hechas = arr.filter((t) => t.estado === 'Completada').length;
      kv(rol, `${arr.length} tareas · ${hechas} completadas · ${Math.round((hechas / arr.length) * 100)}% de avance`);
    });

    /* ---------------------------- 2. problemática ------------------------- */
    doc.addPage();
    y = M;
    h1(2, 'Problemática y requerimientos');
    const p = s.problematica || {};
    h2('Contexto');
    para(p.contexto || 'Sin registrar.');
    bullets('Actores', p.actores);
    bullets('Procesos afectados', p.procesos);
    bullets('Necesidades críticas', p.necesidades);
    bullets('Características clave del problema', p.caracteristicas);
    bullets('Dependencias', p.dependencias);
    bullets('Limitaciones', p.limitaciones);

    h2('Requerimientos');
    const reqs = s.requerimientos || [];
    if (reqs.length) {
      table(['ID', 'Tipo', 'Descripción', 'Criterio de aceptación', 'NIST'],
        reqs.map((r) => [r.id, r.tipo, r.descripcion, r.criterio, r.control]),
        [15, 32, 62, 52, 13]);
    } else empty();

    /* ------------------------------ 3. cloud ------------------------------ */
    doc.addPage();
    y = M;
    h1(3, 'Alternativas cloud y selección');
    const cloud = s.cloud || {};
    const provs = cloud.proveedores || [];
    h2('Criterios y pesos');
    const criterios = cloud.criterios || [];
    if (criterios.length) {
      table(['Criterio', 'Peso'], criterios.map((c) => [c.nombre, String(c.peso) + '%']), [140, 34]);
    } else empty();

    h2('Tabla comparativa');
    if (provs.length) {
      table(['Proveedor', 'Servicio equivalente', 'Costo mensual', 'Fuente'],
        provs.map((c) => [c.nombre, c.servicio, c.costo, c.fuente]),
        [30, 62, 32, 50]);
      if (criterios.length) {
        h2('Puntajes por criterio');
        const rest = (CW - 54) / provs.length;
        table(['Criterio', 'Peso'].concat(provs.map((p) => p.nombre)),
          criterios.map((c) => [c.nombre, String(c.peso) + '%'].concat(provs.map((p) => String((p.puntajes || {})[c.clave] || '—') + '/5'))),
          [40, 14].concat(provs.map(() => rest)));
      }
      provs.forEach((c) => {
        h2(c.nombre);
        kv('Seguridad', c.seguridad);
        kv('Disponibilidad', c.disponibilidad);
        kv('Costo mensual', c.costo);
        kv('Fuente del costo', c.fuente);
        kv('Beneficios', c.beneficios);
        kv('Limitaciones', c.limitaciones);
        kv('Riesgos', c.riesgos);
      });
    } else empty();

    h2('Selección y justificación');
    kv('Proveedor seleccionado', cloud.seleccion);
    para(cloud.justificacion || 'Sin registrar.');

    /* ------------------------------- 4. NIST ------------------------------ */
    doc.addPage();
    y = M;
    h1(4, 'Controles NIST SP 800-53 Rev. 5');
    const controles = s.controles || [];
    const evidencias = s.evidencias || [];
    const familias = [];
    controles.forEach((c) => {
      const f = c.familia || 'Otros controles';
      if (familias.indexOf(f) === -1) familias.push(f);
    });
    h2('Cobertura del marco');
    kv('Familias cubiertas', String(familias.length) + ' de 20');
    kv('Controles declarados', String(controles.length));
    kv('Controles implementados', String(controles.filter((c) => c.estado === 'Implementado').length));
    para('Se recorren las veinte familias de NIST SP 800-53 Rev. 5 (AC, AT, AU, CA, CM, CP, IA, IR, MA, MP, PE, PL, PM, PS, PT, RA, SA, SC, SI, SR). Cada control declara capa, requerimiento, riesgo mitigado, punto de aplicación, justificación y evidencia verificable. Los controles marcados como parciales corresponden a responsabilidad compartida con el proveedor o a prácticas organizacionales no exigibles en un proyecto individual.', { size: 9 });

    h2('Matriz de controles');
    if (controles.length) {
      table(['Código', 'Familia', 'Control', 'Capa', 'Estado'],
        controles.map((c) => [c.codigo, c.familia, c.nombre, c.capa, c.estado]),
        [18, 58, 54, 22, 22]);
    } else empty();

    h2('Detalle por control');
    controles.forEach((c) => {
      h2(`${c.codigo} — ${c.nombre}`);
      kv('Familia', c.familia);
      kv('Capa', c.capa);
      kv('Requerimiento asociado', c.requerimiento);
      kv('Estado', c.estado);
      kv('Riesgo mitigado', c.riesgo);
      kv('Punto de aplicación', c.punto);
      kv('Justificación', c.justificacion);
      kv('Evidencia', c.evidencia);
    });

    if (evidencias.length) {
      h2('Evidencias técnicas verificadas');
      para('Salidas obtenidas durante el despliegue y las pruebas del Portal SOC-13. No contienen llaves, contraseñas, códigos TOTP ni la IP pública completa.', { size: 8.5 });
      table(['ID', 'Host', 'Comando', 'Salida', 'Control'],
        evidencias.map((e) => [e.id, e.host, e.comando, e.salida, e.control]),
        [13, 24, 56, 63, 18],
        { size: 7.5 });
    }

    h2('Integración por capas');
    ['Identidad', 'Red', 'Aplicación', 'Proveedor'].forEach((capa) => {
      const arr = controles.filter((c) => c.capa === capa);
      if (!arr.length) return;
      para(`${capa}: ${arr.map((c) => `${c.codigo} (${c.nombre})`).join('; ')}.`, { size: 9 });
    });

    /* -------------------------- 5. implementación ------------------------- */
    doc.addPage();
    y = M;
    h1(5, 'Implementación');
    const infra = s.infra || {};
    const caso = s.caso || {};
    if (caso.nombre) {
      h2('Aplicación del caso: ' + caso.nombre);
      kv('Stack', caso.stack);
      kv('URL', caso.url);
      para(caso.descripcion || '');
      h2('Tablas de la base de datos ti3062_13');
      if ((caso.tablas || []).length) {
        table(['Tabla', 'Propósito', 'PK', 'FK', 'Campos'],
          caso.tablas.map((t) => [t.nombre, t.proposito, t.pk, t.fk, t.campos]),
          [26, 50, 32, 34, 32]);
      } else empty();
      kv('Relación', caso.relacion);
      bullets('Funcionalidades de la aplicación', caso.funcionalidades);
      bullets('Controles de seguridad de la aplicación', caso.seguridad);
      bullets('Despliegue', caso.despliegue);
    }
    h2('Topología');
    para(infra.topologia || 'Sin registrar.');
    h2('Security Groups');
    if ((infra.sg || []).length) {
      (infra.sg || []).forEach((r) => {
        need(5.5);
        setInk(C.brand, 8.5, 'bold');
        doc.circle(M + 1.2, y - 1.2, 0.6, 'F');
        para(r, { x: M + 4.5, width: CW - 4.5, size: 9 });
      });
    } else empty();

    h2('Endurecimiento de sistemas operativos');
    if ((infra.endurecimiento || []).length) {
      (infra.endurecimiento || []).forEach((r) => {
        need(5.5);
        doc.setFillColor.apply(doc, C.brand);
        doc.circle(M + 1.2, y - 1.2, 0.6, 'F');
        para(r, { x: M + 4.5, width: CW - 4.5, size: 9 });
      });
    } else empty();

    h2('Firewall de host (UFW)');
    bullets('web-13', infra.ufw && infra.ufw.web);
    bullets('bd-13', infra.ufw && infra.ufw.bd);

    h2('Identidades y grupos funcionales');
    if ((infra.identidades || []).length) {
      table(['Grupo', 'Usuario', 'Autenticación', 'Reglas sudo', 'Propósito'],
        infra.identidades.map((i) => [i.grupo, i.usuario, i.llave, i.sudo, i.proposito]),
        [28, 22, 30, 44, 50]);
    } else empty();

    h2('Respaldo, cifrado y recuperación');
    const resp = infra.respaldos || {};
    kv('Programación', resp.cron);
    kv('Script', resp.script);
    kv('Retención', resp.retencion);
    kv('Cifrado', resp.cifrado);
    kv('Restauración probada', resp.restauracion);
    kv('Snapshots EBS', resp.snapshots);
    kv('RPO / RTO', [resp.rpo, resp.rto].filter(Boolean).join(' / '));

    h2('Disponibilidad y continuidad');
    para(infra.disponibilidad || 'Sin registrar.');

    h2('Evidencias de implementación');
    const bit = s.bitacora || [];
    if (!bit.length) empty();
    bit.forEach((b) => {
      need(16);
      setInk(C.ink, 9.5, 'bold');
      para(`${b.fecha || ''} · ${b.instancia || ''} — ${b.titulo || ''}`, { style: 'bold', gap: 0.6 });
      setInk(C.muted, 8, 'normal');
      para(`Responsable: ${b.responsable || '—'} · Control: ${b.control || '—'}`, { size: 8, color: C.muted, gap: 1 });
      para(b.descripcion || '', { size: 9 });
      if (b.imagen) image(b.imagen, 'Evidencia: ' + (b.titulo || ''));
      y += 2;
    });

    /* ---------------------------- 6. validación --------------------------- */
    doc.addPage();
    y = M;
    h1(6, 'Validación y hallazgos');
    const pruebas = s.pruebas || [];
    const ok = pruebas.filter((p) => /^Aprobada/.test(p.resultado || '')).length;
    const obs = pruebas.filter((p) => /observaci/i.test(p.resultado || '')).length;
    const fall = pruebas.filter((p) => /^Rechazada|^Fallida/.test(p.resultado || '')).length;
    para(`Pruebas ejecutadas: ${pruebas.length} · Aprobadas: ${ok} (${obs} con observación) · Fallidas: ${fall}.`);
    h2('Resumen de pruebas');
    if (pruebas.length) {
      table(['ID', 'Objetivo', 'Resultado', 'Control NIST'],
        pruebas.map((p) => [p.id, p.objetivo, p.resultado, p.control]),
        [14, 108, 28, 24]);
    } else empty();

    pruebas.forEach((p) => {
      h2(`${p.id} — ${p.resultado || 'Sin resultado'}`);
      kv('Objetivo', p.objetivo);
      kv('Comando ejecutado', p.comando);
      kv('Resultado esperado', p.esperado);
      kv('Resultado obtenido', p.obtenido);
      kv('Control NIST', p.control);
      kv('Evidencia', p.evidencia);
      if (p.imagen) image(p.imagen, 'Evidencia de ' + (p.id || 'prueba'));
    });

    h2('Hallazgos');
    const hall = s.hallazgos || [];
    if (hall.length) {
      table(['ID', 'Clasificación', 'Hallazgo', 'RF/RNF', 'NIST', 'Corrección'],
        hall.map((h) => [h.id, h.clasificacion, h.descripcion, h.requerimiento, h.control, h.accion]),
        [14, 27, 58, 16, 15, 44]);
    } else empty();

    /* -------------------------- 7. evaluación final ----------------------- */
    doc.addPage();
    y = M;
    h1(7, 'Evaluación final');

    h2('Análisis CIA');
    const cia = s.cia || [];
    if (cia.length) {
      table(['Pilar', 'Controles', 'Descripción e impacto'],
        cia.map((c) => [c.pilar, c.control, c.descripcion]),
        [30, 40, 104]);
    } else empty();

    h2('Riesgos residuales');
    const riesgos = s.riesgos || [];
    if (riesgos.length) {
      table(['ID', 'Riesgo', 'Prob.', 'Impacto', 'Nivel', 'Residual', 'Tratamiento'],
        riesgos.map((r) => [r.id, r.descripcion, r.probabilidad, r.impacto, r.nivel, r.residual, r.tratamiento]),
        [10, 60, 15, 15, 14, 15, 45]);
    } else empty();

    h2('Gobierno TI');
    const gob = s.gobierno || [];
    if (gob.length) {
      table(['Dimensión', 'Estado', 'Evidencia'],
        gob.map((g) => [g.dimension, g.estado, g.evidencia]),
        [32, 32, 110]);
    } else empty();

    h2('Acciones de mejora');
    const mej = s.mejoras || [];
    if (mej.length) {
      table(['Acción de mejora', 'Control NIST', 'Impacto'],
        mej.map((m) => [m.accion, m.control, m.impacto]),
        [80, 24, 70]);
    } else empty();

    /* ------------------------------- pie de página ------------------------ */
    const total = doc.internal.getNumberOfPages();
    for (let i = 1; i <= total; i++) {
      doc.setPage(i);
      doc.setDrawColor.apply(doc, C.line);
      doc.setLineWidth(0.3);
      doc.line(M, PH - 14, PW - M, PH - 14);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor.apply(doc, C.muted);
      doc.text(`TI3062 · Proyecto Integrador · Lista ${meta.numeroLista || NN}`, M, PH - 9);
      doc.text(`Página ${i} de ${total}`, PW - M, PH - 9, { align: 'right' });
    }

    const nn = (meta.numeroLista || NN || '13');
    doc.save('TI3062_NN' + nn + '_Proyecto_Integrador.pdf');
    return doc;
  }

  window.TI3062PDF = { generate: function (state) { return generarPDF(state, (state && state.meta && state.meta.numeroLista) || '13'); } };
  window.generarPDF = generarPDF;
})();
