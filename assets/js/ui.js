/* ============================================================
   TI3062 · Interfaz: modales, formularios, búsqueda y editores
   ============================================================ */
(function () {
  'use strict';
  const TI = window.TI3062;
  if (!TI) return;

  /* ============================================================
     Modal base
     ============================================================ */
  TI._modalSubmit = null;

  TI.isModalOpen = function () {
    const r = document.getElementById('modal-root');
    return !!(r && r.children.length);
  };

  TI.openModal = function (opts) {
    const root = document.getElementById('modal-root');
    if (!root) return;
    opts = opts || {};
    const footer = opts.footer || (
      '<button type="button" class="btn ghost" data-action="close-modal">Cancelar</button>' +
      '<button type="submit" class="btn primary">' + TI.icon('save') + (opts.submitLabel || 'Guardar cambios') + '</button>'
    );
    root.innerHTML =
      '<div class="modal-backdrop" data-modal-backdrop>' +
        '<div class="modal ' + (opts.wide ? 'wide' : '') + '" role="dialog" aria-modal="true" aria-label="' + TI.esc(opts.title || 'Editor') + '">' +
          '<form id="modal-form" novalidate>' +
            '<div class="modal-head">' +
              '<div><div class="eyebrow">' + TI.esc(opts.eyebrow || 'Editor de datos') + '</div>' +
              '<h2>' + TI.esc(opts.title || 'Editar') + '</h2>' +
              (opts.subtitle ? '<p>' + TI.esc(opts.subtitle) + '</p>' : '') + '</div>' +
              '<button type="button" class="modal-close" data-action="close-modal" aria-label="Cerrar">' + TI.icon('x', 14) + '</button>' +
            '</div>' +
            '<div class="modal-body">' + (opts.body || '') + '</div>' +
            '<div class="modal-foot" style="padding:14px 21px 18px;border-top:1px solid var(--line)"><div class="form-actions" style="margin:0">' + footer + '</div></div>' +
          '</form>' +
        '</div>' +
      '</div>';

    const backdrop = root.querySelector('[data-modal-backdrop]');
    if (backdrop) {
      backdrop.addEventListener('mousedown', function (e) {
        if (e.target === backdrop) TI.closeModal();
      });
    }
    const form = document.getElementById('modal-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (typeof TI._modalSubmit === 'function') {
          try { TI._modalSubmit(new FormData(form), form); } catch (err) {
            console.error(err);
            TI.toast(err.message || 'No se pudo guardar.', 'error');
          }
        }
      });
    }
    setTimeout(function () {
      const first = root.querySelector('input:not([type=hidden]):not([readonly]), textarea, select');
      if (first) first.focus({ preventScroll: true });
      TI.bindImageInputs(root);
    }, 40);
  };

  TI.closeModal = function () {
    const root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
    TI._modalSubmit = null;
  };

  TI.confirm = function (opts) {
    opts = opts || {};
    TI.openModal({
      title: opts.title || 'Confirmar acción',
      eyebrow: opts.eyebrow || 'Confirmación',
      subtitle: opts.subtitle || '',
      body: '<div class="confirm-copy">' + (opts.text || '') + '</div>' +
        (opts.warning ? '<div class="confirm-warning">' + TI.icon('alertTriangle', 14) + '<span>' + opts.warning + '</span></div>' : ''),
      footer: '<button type="button" class="btn ghost" data-action="close-modal">Cancelar</button>' +
        '<button type="submit" class="btn ' + (opts.danger ? 'danger' : 'primary') + '">' + TI.esc(opts.confirmLabel || 'Confirmar') + '</button>'
    });
    TI._modalSubmit = function () {
      if (typeof opts.onConfirm === 'function') opts.onConfirm();
      TI.closeModal();
    };
  };

  /* ============================================================
     Imágenes de evidencia
     ============================================================ */
  function compressImage(file) {
    return new Promise(function (resolve, reject) {
      if (!file || !/^image\//.test(file.type)) { reject(new Error('Selecciona un archivo de imagen.')); return; }
      if (file.size > 6 * 1024 * 1024) { reject(new Error('La imagen supera 6 MB. Comprímela antes de adjuntarla.')); return; }
      const reader = new FileReader();
      reader.onerror = function () { reject(new Error('No se pudo leer la imagen.')); };
      reader.onload = function () {
        const img = new Image();
        img.onerror = function () { reject(new Error('Formato de imagen no soportado.')); };
        img.onload = function () {
          const max = 1200;
          let w = img.width, h = img.height;
          if (w > max || h > max) {
            if (w >= h) { h = Math.round(h * max / w); w = max; }
            else { w = Math.round(w * max / h); h = max; }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w; canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#0b0615'; ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          try { resolve(canvas.toDataURL('image/jpeg', 0.82)); }
          catch (e) { reject(new Error('No se pudo procesar la imagen.')); }
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  TI.bindImageInputs = function (root) {
    (root || document).querySelectorAll('[data-image-input]').forEach(function (input) {
      input.addEventListener('change', function () {
        const file = input.files && input.files[0];
        if (!file) return;
        compressImage(file).then(function (dataUrl) {
          const field = input.closest('.field');
          const hidden = field.querySelector('[data-image-hidden]');
          const preview = field.querySelector('[data-image-preview]');
          if (hidden) hidden.value = dataUrl;
          if (preview) { preview.src = dataUrl; preview.hidden = false; }
          TI.toast('Evidencia adjuntada y comprimida.');
        }).catch(function (err) { TI.toast(err.message, 'error'); input.value = ''; });
      });
    });
    (root || document).querySelectorAll('[data-image-remove]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const field = btn.closest('.field');
        const hidden = field.querySelector('[data-image-hidden]');
        const preview = field.querySelector('[data-image-preview]');
        const input = field.querySelector('[data-image-input]');
        if (hidden) hidden.value = '';
        if (preview) { preview.src = ''; preview.hidden = true; }
        if (input) input.value = '';
      });
    });
  };

  /* ============================================================
     Configuración de colecciones editables
     ============================================================ */
  const ESTADOS_TAREA = ['Pendiente', 'En curso', 'Completada', 'Bloqueada'];
  const ESTADOS_HITO = ['Pendiente', 'En curso', 'Completada'];
  const ROLES = ['Administración', 'Desarrollo', 'Auditoría'];
  const RESULTADOS = ['Aprobada', 'Fallida', 'Pendiente'];
  const CAPAS = ['Identidad', 'Red', 'Aplicación', 'Proveedor'];
  const CLASIFICACIONES = ['Falla', 'Desviación', 'Comportamiento esperado', 'Riesgo'];
  const PILARES = ['Confidencialidad', 'Integridad', 'Disponibilidad'];
  const NIVELES = ['Bajo', 'Medio', 'Alto'];
  const DIMENSIONES = ['Identidad', 'Acceso', 'Monitoreo', 'Continuidad', 'Respaldo'];
  const ESTADOS_CONTROL = ['Implementado', 'Parcial', 'Planificado'];
  const CUMPLE = ['Cumple', 'Cumple parcialmente', 'No cumple'];
  const TIPOS_REQ = ['Funcional', 'No funcional — Seguridad', 'No funcional — Disponibilidad', 'No funcional — Rendimiento'];
  const SI_NO = ['Sí', 'No'];

  function hitoOptions() {
    return (TI.state.hitos || []).map(function (h) { return h.id + ' · ' + h.nombre; }).map(function (x) { return x.split(' · ')[0]; });
  }

  TI.COLLECTIONS = {
    hitos: {
      label: 'hitos', singular: 'hito', path: 'hitos', idPrefix: 'H', pad: 1,
      fields: [
        { k: 'id', l: 'ID', type: 'text', required: true, readonly: true },
        { k: 'estado', l: 'Estado', type: 'select', options: ESTADOS_HITO, def: 'Pendiente' },
        { k: 'nombre', l: 'Nombre del hito', type: 'text', required: true, wide: true },
        { k: 'inicio', l: 'Fecha de inicio', type: 'date', def: TI.todayISO() },
        { k: 'fin', l: 'Fecha de término', type: 'date', def: TI.todayISO() },
        { k: 'descripcion', l: 'Descripción', type: 'textarea', wide: true }
      ]
    },
    tareas: {
      label: 'tareas', singular: 'tarea', path: 'tareas', idPrefix: 'T', pad: 2,
      fields: [
        { k: 'id', l: 'ID', type: 'text', required: true, readonly: true },
        { k: 'estado', l: 'Estado', type: 'select', options: ESTADOS_TAREA, def: 'Pendiente' },
        { k: 'nombre', l: 'Tarea', type: 'text', required: true, wide: true },
        { k: 'hito', l: 'Hito', type: 'select', options: hitoOptions, def: 'H1' },
        { k: 'rol', l: 'Rol responsable', type: 'select', options: ROLES, def: 'Administración' },
        { k: 'responsable', l: 'Responsable', type: 'text', def: 'admin13' },
        { k: 'dependencia', l: 'Dependencia', type: 'text', def: '—' },
        { k: 'inicio', l: 'Fecha de inicio', type: 'date', def: TI.todayISO() },
        { k: 'fin', l: 'Fecha de término', type: 'date', def: TI.todayISO() }
      ]
    },
    requerimientos: {
      label: 'requerimientos', singular: 'requerimiento', path: 'requerimientos', idPrefix: 'RF-', pad: 2,
      fields: [
        { k: 'id', l: 'ID', type: 'text', required: true },
        { k: 'control', l: 'Control NIST', type: 'text', def: 'SC-7' },
        { k: 'tipo', l: 'Tipo', type: 'select', options: TIPOS_REQ, def: 'Funcional', wide: true },
        { k: 'descripcion', l: 'Descripción', type: 'textarea', required: true, wide: true },
        { k: 'criterio', l: 'Criterio de aceptación', type: 'textarea', wide: true }
      ]
    },
    proveedores: {
      label: 'proveedores', singular: 'proveedor', path: 'cloud.proveedores',
      fields: [
        { k: 'nombre', l: 'Proveedor', type: 'text', required: true },
        { k: 'seleccionado', l: '¿Seleccionado?', type: 'select', options: SI_NO, def: 'No' },
        { k: 'servicio', l: 'Servicio equivalente', type: 'textarea', wide: true },
        { k: 'seguridad', l: 'Seguridad', type: 'textarea', wide: true },
        { k: 'disponibilidad', l: 'Disponibilidad', type: 'textarea', wide: true },
        { k: 'costo', l: 'Costo mensual', type: 'text' },
        { k: 'fuente', l: 'Fuente del costo', type: 'text' },
        { k: 'beneficios', l: 'Beneficios', type: 'textarea', wide: true },
        { k: 'limitaciones', l: 'Limitaciones', type: 'textarea', wide: true },
        { k: 'riesgos', l: 'Riesgos', type: 'textarea', wide: true },
        { path: 'puntajes.seguridad', l: 'Puntaje seguridad (1-5)', type: 'number', def: 3 },
        { path: 'puntajes.disponibilidad', l: 'Puntaje disponibilidad (1-5)', type: 'number', def: 3 },
        { path: 'puntajes.costo', l: 'Puntaje costo (1-5)', type: 'number', def: 3 },
        { path: 'puntajes.operacion', l: 'Puntaje operación (1-5)', type: 'number', def: 3 },
        { path: 'puntajes.alineacion', l: 'Puntaje alineación (1-5)', type: 'number', def: 3 }
      ]
    },
    controles: {
      label: 'controles', singular: 'control', path: 'controles',
      fields: [
        { k: 'codigo', l: 'Código NIST', type: 'text', required: true, def: 'SC-7' },
        { k: 'estado', l: 'Estado', type: 'select', options: ESTADOS_CONTROL, def: 'Implementado' },
        { k: 'nombre', l: 'Nombre del control', type: 'text', required: true, wide: true },
        { k: 'capa', l: 'Capa', type: 'select', options: CAPAS, def: 'Red' },
        { k: 'requerimiento', l: 'Requerimiento asociado', type: 'text', def: 'RNF-01' },
        { k: 'riesgo', l: 'Riesgo mitigado', type: 'textarea', wide: true },
        { k: 'punto', l: 'Punto de aplicación', type: 'textarea', wide: true },
        { k: 'justificacion', l: 'Justificación', type: 'textarea', wide: true }
      ]
    },
    bitacora: {
      label: 'registros', singular: 'registro', path: 'bitacora',
      fields: [
        { k: 'fecha', l: 'Fecha', type: 'date', required: true, def: TI.todayISO() },
        { k: 'instancia', l: 'Instancia / componente', type: 'text', def: 'web-13' },
        { k: 'titulo', l: 'Configuración realizada', type: 'text', required: true, wide: true },
        { k: 'responsable', l: 'Responsable', type: 'text', def: 'admin13' },
        { k: 'tarea', l: 'Tarea asociada', type: 'text', def: 'T19' },
        { k: 'control', l: 'Control NIST', type: 'text', def: 'CM-6' },
        { k: 'descripcion', l: 'Descripción técnica', type: 'textarea', wide: true },
        { k: 'evidencia', l: 'Evidencia (título y descripción)', type: 'textarea', wide: true },
        { k: 'imagen', l: 'Captura de evidencia', type: 'image', wide: true }
      ]
    },
    pruebas: {
      label: 'pruebas', singular: 'prueba', path: 'pruebas', idPrefix: 'P', pad: 1,
      fields: [
        { k: 'id', l: 'ID', type: 'text', required: true },
        { k: 'fecha', l: 'Fecha', type: 'date', def: TI.todayISO() },
        { k: 'resultado', l: 'Resultado', type: 'select', options: RESULTADOS, def: 'Pendiente' },
        { k: 'control', l: 'Control NIST', type: 'text', def: 'SC-7' },
        { k: 'objetivo', l: 'Objetivo', type: 'textarea', required: true, wide: true },
        { k: 'comando', l: 'Comando ejecutado', type: 'textarea', wide: true },
        { k: 'esperado', l: 'Resultado esperado', type: 'textarea', wide: true },
        { k: 'obtenido', l: 'Resultado obtenido', type: 'textarea', wide: true },
        { k: 'evidencia', l: 'Evidencia', type: 'textarea', wide: true },
        { k: 'imagen', l: 'Captura de evidencia', type: 'image', wide: true }
      ]
    },
    hallazgos: {
      label: 'hallazgos', singular: 'hallazgo', path: 'hallazgos', idPrefix: 'HL-', pad: 2,
      fields: [
        { k: 'id', l: 'ID', type: 'text', required: true },
        { k: 'clasificacion', l: 'Clasificación', type: 'select', options: CLASIFICACIONES, def: 'Desviación' },
        { k: 'requerimiento', l: 'RF / RNF', type: 'text', def: 'RNF-02' },
        { k: 'control', l: 'Control NIST', type: 'text', def: 'IA-2(1)' },
        { k: 'descripcion', l: 'Descripción del hallazgo', type: 'textarea', required: true, wide: true },
        { k: 'accion', l: 'Corrección o mejora', type: 'textarea', wide: true }
      ]
    },
    cia: {
      label: 'pilares', singular: 'pilar', path: 'cia',
      fields: [
        { k: 'pilar', l: 'Pilar', type: 'select', options: PILARES, def: 'Confidencialidad' },
        { k: 'control', l: 'Controles asociados', type: 'text', def: 'SC-7 / SC-28' },
        { k: 'descripcion', l: 'Descripción e impacto operativo', type: 'textarea', required: true, wide: true }
      ]
    },
    riesgos: {
      label: 'riesgos', singular: 'riesgo', path: 'riesgos', idPrefix: 'R-', pad: 2,
      fields: [
        { k: 'id', l: 'ID', type: 'text', required: true },
        { k: 'control', l: 'Control NIST', type: 'text', def: 'CP-10' },
        { k: 'descripcion', l: 'Descripción del riesgo', type: 'textarea', required: true, wide: true },
        { k: 'probabilidad', l: 'Probabilidad', type: 'select', options: NIVELES, def: 'Media' },
        { k: 'impacto', l: 'Impacto', type: 'select', options: NIVELES, def: 'Medio' },
        { k: 'nivel', l: 'Nivel inherente', type: 'select', options: NIVELES, def: 'Medio' },
        { k: 'residual', l: 'Nivel residual', type: 'select', options: NIVELES, def: 'Bajo' },
        { k: 'tratamiento', l: 'Tratamiento', type: 'textarea', wide: true }
      ]
    },
    gobierno: {
      label: 'dimensiones', singular: 'dimensión', path: 'gobierno',
      fields: [
        { k: 'dimension', l: 'Dimensión', type: 'select', options: DIMENSIONES, def: 'Identidad' },
        { k: 'estado', l: 'Estado', type: 'select', options: CUMPLE, def: 'Cumple' },
        { k: 'evidencia', l: 'Evidencia', type: 'textarea', required: true, wide: true }
      ]
    },
    mejoras: {
      label: 'mejoras', singular: 'mejora', path: 'mejoras',
      fields: [
        { k: 'accion', l: 'Acción de mejora', type: 'textarea', required: true, wide: true },
        { k: 'control', l: 'Control NIST', type: 'text', def: 'CP-10' },
        { k: 'impacto', l: 'Impacto esperado', type: 'textarea', wide: true }
      ]
    },
    identidades: {
      label: 'identidades', singular: 'identidad', path: 'infra.identidades',
      fields: [
        { k: 'grupo', l: 'Grupo funcional', type: 'text', required: true },
        { k: 'usuario', l: 'Usuario', type: 'text', required: true },
        { k: 'llave', l: 'Autenticación', type: 'text', def: 'ED25519' },
        { k: 'sudo', l: 'Reglas sudoers', type: 'textarea', wide: true },
        { k: 'proposito', l: 'Propósito', type: 'textarea', wide: true }
      ]
    }
  };

  /* ============================================================
     Campos de formulario
     ============================================================ */
  function fieldName(f) {
    return f.path ? 'p_' + f.path.replace(/\./g, '_') : 'f_' + f.k;
  }
  function valueOf(item, f) {
    let v = f.path ? TI.getPath(item, f.path) : item[f.k];
    if (v == null) v = f.def != null ? f.def : '';
    return v;
  }
  function optionsOf(f) {
    return typeof f.options === 'function' ? f.options() : (f.options || []);
  }
  function fieldHTML(f, item) {
    const name = fieldName(f);
    const value = valueOf(item, f);
    const id = 'fld_' + name;
    let control = '';
    if (f.type === 'textarea') {
      control = '<textarea id="' + id + '" name="' + name + '"' + (f.required ? ' required' : '') + '>' + TI.esc(value) + '</textarea>';
    } else if (f.type === 'select') {
      const opts = optionsOf(f);
      control = '<select id="' + id + '" name="' + name + '">' + opts.map(function (o) {
        return '<option value="' + TI.esc(o) + '"' + (String(o) === String(value) ? ' selected' : '') + '>' + TI.esc(o) + '</option>';
      }).join('') + '</select>';
    } else if (f.type === 'date') {
      control = '<input id="' + id + '" type="date" name="' + name + '" value="' + TI.esc(String(value).slice(0, 10)) + '">';
    } else if (f.type === 'number') {
      control = '<input id="' + id + '" type="number" min="1" max="5" step="1" name="' + name + '" value="' + TI.esc(value) + '">';
    } else if (f.type === 'list') {
      const txt = Array.isArray(value) ? value.join('\n') : String(value || '');
      control = '<textarea id="' + id + '" name="' + name + '" style="min-height:110px">' + TI.esc(txt) + '</textarea>';
    } else if (f.type === 'image') {
      const has = !!value;
      control =
        '<div class="file-box">' +
          '<img data-image-preview src="' + (has ? TI.esc(value) : '') + '" alt="Vista previa de evidencia"' + (has ? '' : ' hidden') + '>' +
          '<input type="file" accept="image/png,image/jpeg,image/webp" data-image-input aria-label="Adjuntar captura">' +
        '</div>' +
        '<input type="hidden" name="' + name + '" value="' + (has ? TI.esc(value) : '') + '" data-image-hidden>' +
        '<div class="help">Máximo 6 MB. Se comprime a JPEG 1200 px. No adjuntes llaves, contraseñas, secretos TOTP, QR ni códigos de emergencia.</div>' +
        '<div style="margin-top:5px"><button type="button" class="btn sm ghost" data-image-remove>' + TI.icon('trash', 12) + 'Quitar captura</button></div>';
    } else {
      control = '<input id="' + id + '" type="text" name="' + name + '" value="' + TI.esc(value) + '"' +
        (f.required ? ' required' : '') + (f.readonly ? ' readonly' : '') + (f.placeholder ? ' placeholder="' + TI.esc(f.placeholder) + '"' : '') + '>';
    }
    return '<div class="field' + (f.wide ? ' wide' : '') + '">' +
      '<label for="' + id + '">' + TI.esc(f.l) + (f.required ? ' <span class="req">*</span>' : '') + '</label>' +
      control + (f.help && f.type !== 'image' ? '<div class="help">' + TI.esc(f.help) + '</div>' : '') + '</div>';
  }
  function formHTML(fields, item) {
    return '<div class="form-grid">' + fields.map(function (f) { return fieldHTML(f, item); }).join('') + '</div>';
  }
  function readFields(fields, item, fd) {
    const updated = TI.clone(item);
    const missing = [];
    fields.forEach(function (f) {
      const name = fieldName(f);
      let val = fd.get(name);
      if (f.type === 'number') val = val === null || val === '' ? 0 : Number(val);
      else if (f.type === 'list') val = String(val == null ? '' : val).split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
      else if (f.type === 'image') val = String(val || '');
      else val = String(val == null ? '' : val).trim();
      if (f.required && (val === '' || val == null)) missing.push(f.l);
      if (f.path) TI.setPath(updated, f.path, val);
      else updated[f.k] = val;
    });
    if (missing.length) {
      const err = new Error('Completa los campos obligatorios: ' + missing.join(', '));
      err.fields = missing;
      throw err;
    }
    return updated;
  }

  function evidenceNote() {
    return '<div class="form-note">' + TI.icon('alertTriangle', 13) +
      '<span><b>Regla de evidencias:</b> nunca adjuntes llaves privadas (.pem), contraseñas en claro, secretos MFA/TOTP, códigos QR ni códigos de emergencia. Enmascara la IP pública si aparece en una captura.</span></div>';
  }

  /* ============================================================
     Editor de colecciones
     ============================================================ */
  TI.openCollectionEditor = function (colKey, idx) {
    const def = TI.COLLECTIONS[colKey];
    if (!def) return;
    const arr = TI.getPath(TI.state, def.path);
    if (!Array.isArray(arr)) return;
    const isNew = idx == null;
    let item = isNew ? {} : TI.clone(arr[idx]);
    if (isNew) {
      def.fields.forEach(function (f) {
        const v = f.def != null ? f.def : (f.type === 'list' ? [] : '');
        if (f.path) TI.setPath(item, f.path, v);
        else item[f.k] = v;
      });
      if (def.idPrefix) item.id = TI.nextId(def.idPrefix, arr, def.pad);
      if (colKey === 'identidades') { item.grupo = 'administracion'; item.usuario = 'admin13'; }
    }
    const body = (colKey === 'bitacora' || colKey === 'pruebas' ? evidenceNote() : '') +
      formHTML(def.fields, item);
    TI.openModal({
      title: (isNew ? 'Nuevo ' : 'Editar ') + def.singular,
      eyebrow: isNew ? 'Agregar registro' : 'Editar registro',
      subtitle: 'Los cambios se guardan en localStorage y se reflejan en los indicadores y en el PDF.',
      body: body,
      wide: true,
      submitLabel: isNew ? 'Crear ' + def.singular : 'Guardar cambios'
    });
    TI._modalSubmit = function (fd) {
      const updated = readFields(def.fields, item, fd);
      if (isNew) arr.push(updated); else arr[idx] = updated;
      TI.save((isNew ? 'Registro creado' : 'Registro actualizado') + ' correctamente.');
      TI.closeModal();
      if (TI.views && TI.views.render) TI.views.render();
    };
  };

  TI.confirmDelete = function (colKey, idx) {
    const def = TI.COLLECTIONS[colKey];
    if (!def) return;
    const arr = TI.getPath(TI.state, def.path);
    const item = arr[idx];
    if (!item) return;
    const label = item.nombre || item.titulo || item.codigo || item.descripcion || item.accion || item.pilar || item.dimension || item.usuario || item.id || ('#' + (idx + 1));
    const short = String(label).length > 90 ? String(label).slice(0, 90) + '…' : label;
    TI.confirm({
      title: 'Eliminar ' + def.singular,
      eyebrow: 'Acción irreversible',
      text: 'Vas a eliminar <b>' + TI.esc(short) + '</b>. Esta acción no se puede deshacer.',
      warning: 'El PDF y los indicadores se recalcularán sin este registro.',
      confirmLabel: 'Eliminar',
      danger: true,
      onConfirm: function () {
        arr.splice(idx, 1);
        TI.save('Registro eliminado.');
        if (TI.views && TI.views.render) TI.views.render();
      }
    });
  };

  /* ============================================================
     Editores de objetos especiales
     ============================================================ */
  TI.openObjectEditor = function (opts) {
    const obj = opts.path ? TI.getPath(TI.state, opts.path) : TI.state.meta;
    const body = (opts.note || '') + formHTML(opts.fields, obj || {});
    TI.openModal({
      title: opts.title,
      eyebrow: opts.eyebrow || 'Editar información',
      subtitle: opts.subtitle || 'Los cambios se guardan en el navegador y se usan para regenerar el documento.',
      body: body,
      wide: true,
      submitLabel: 'Guardar cambios'
    });
    TI._modalSubmit = function (fd) {
      const updated = readFields(opts.fields, TI.clone(obj || {}), fd);
      if (opts.path) TI.setPath(TI.state, opts.path, updated);
      else TI.state.meta = updated;
      TI.save('Información actualizada.');
      TI.closeModal();
      if (TI.views && TI.views.render) TI.views.render();
    };
  };

  TI.openMetaEditor = function () {
    TI.openObjectEditor({
      title: 'Metadatos del proyecto',
      eyebrow: 'Portada y publicación',
      subtitle: 'Estos datos aparecen en la portada del PDF y en los enlaces del sistema.',
      fields: [
        { k: 'estudiante', l: 'Estudiante', type: 'text', required: true },
        { k: 'numeroLista', l: 'Número de lista (NN)', type: 'text', readonly: true },
        { k: 'carrera', l: 'Carrera', type: 'text' },
        { k: 'asignatura', l: 'Asignatura', type: 'text' },
        { k: 'sede', l: 'Sede', type: 'text' },
        { k: 'docente', l: 'Docente', type: 'text' },
        { k: 'fechaGeneracion', l: 'Fecha de generación', type: 'date' },
        { k: 'urlSistema', l: 'URL del sistema', type: 'text' },
        { k: 'urlRepositorio', l: 'URL del repositorio', type: 'text' },
        { k: 'tema', l: 'Tema del proyecto', type: 'text', wide: true },
        { k: 'resumen', l: 'Resumen ejecutivo', type: 'textarea', wide: true }
      ]
    });
  };

  TI.openProblemEditor = function () {
    TI.openObjectEditor({
      title: 'Problemática y análisis del caso',
      eyebrow: 'Contexto y requerimientos',
      path: 'problematica',
      subtitle: 'Cada línea de las listas se convierte en un elemento independiente.',
      fields: [
        { k: 'contexto', l: 'Contexto del caso', type: 'textarea', wide: true },
        { k: 'actores', l: 'Actores (una línea por actor)', type: 'list', wide: true },
        { k: 'procesos', l: 'Procesos afectados (una línea por proceso)', type: 'list', wide: true },
        { k: 'necesidades', l: 'Necesidades críticas (una línea por necesidad)', type: 'list', wide: true },
        { k: 'caracteristicas', l: 'Características clave (3 a 5, una por línea)', type: 'list', wide: true },
        { k: 'dependencias', l: 'Dependencias (una por línea)', type: 'list', wide: true },
        { k: 'limitaciones', l: 'Limitaciones (una por línea)', type: 'list', wide: true }
      ]
    });
  };

  TI.openCloudEditor = function () {
    TI.openObjectEditor({
      title: 'Decisión cloud',
      eyebrow: 'Selección y justificación',
      path: 'cloud',
      subtitle: 'Edita la selección y su justificación. Los proveedores se administran desde sus tarjetas.',
      fields: [
        { k: 'seleccion', l: 'Proveedor seleccionado', type: 'text', wide: true },
        { k: 'justificacion', l: 'Justificación contra RF/RNF', type: 'textarea', wide: true }
      ]
    });
  };

  TI.openInfraEditor = function () {
    TI.openObjectEditor({
      title: 'Infraestructura y endurecimiento',
      eyebrow: 'Implementación AWS',
      path: 'infra',
      subtitle: 'Las líneas se convierten en elementos de la topología, Security Groups y hardening.',
      fields: [
        { k: 'topologia', l: 'Descripción de la topología', type: 'textarea', wide: true },
        { k: 'zona', l: 'Zona de disponibilidad', type: 'text' },
        { k: 'justificacionZona', l: 'Justificación de la zona', type: 'textarea', wide: true },
        { k: 'disponibilidad', l: 'Disponibilidad y continuidad', type: 'textarea', wide: true },
        { k: 'sg', l: 'Security Groups (una regla por línea)', type: 'list', wide: true },
        { path: 'ufw.web', l: 'UFW web-13 (una regla por línea)', type: 'list', wide: true },
        { path: 'ufw.bd', l: 'UFW bd-13 (una regla por línea)', type: 'list', wide: true },
        { k: 'endurecimiento', l: 'Endurecimiento del SO (una medida por línea)', type: 'list', wide: true },
        { k: 'evidencias', l: 'Evidencias de infraestructura (una por línea)', type: 'list', wide: true }
      ]
    });
  };

  TI.openRespaldosEditor = function () {
    TI.openObjectEditor({
      title: 'Política de respaldos',
      eyebrow: 'LUKS · cron · restauración',
      path: 'infra.respaldos',
      fields: [
        { k: 'cron', l: 'Programación cron', type: 'text' },
        { k: 'retencion', l: 'Retención', type: 'text' },
        { k: 'rpo', l: 'RPO', type: 'text' },
        { k: 'rto', l: 'RTO', type: 'text' },
        { k: 'script', l: 'Script de respaldo', type: 'textarea', wide: true },
        { k: 'cifrado', l: 'Cifrado', type: 'textarea', wide: true },
        { k: 'restauracion', l: 'Restauración probada', type: 'textarea', wide: true },
        { k: 'snapshots', l: 'Snapshots EBS', type: 'textarea', wide: true }
      ]
    });
  };

  TI.openCasoEditor = function () {
    TI.openObjectEditor({
      title: 'Aplicación del caso',
      eyebrow: 'Portal SOC-13',
      path: 'caso',
      subtitle: 'El esquema de las dos tablas se muestra en la sección Problemática y en el PDF.',
      fields: [
        { k: 'nombre', l: 'Nombre de la aplicación', type: 'text', wide: true },
        { k: 'descripcion', l: 'Descripción', type: 'textarea', wide: true },
        { k: 'stack', l: 'Stack tecnológico', type: 'text', wide: true },
        { k: 'url', l: 'URL pública (enmascarada)', type: 'text' },
        { k: 'relacion', l: 'Relación entre tablas', type: 'textarea', wide: true },
        { k: 'funcionalidades', l: 'Funcionalidades (una por línea)', type: 'list', wide: true },
        { k: 'seguridad', l: 'Controles de seguridad (uno por línea)', type: 'list', wide: true },
        { k: 'despliegue', l: 'Despliegue (una línea por paso)', type: 'list', wide: true }
      ]
    });
  };

  TI.confirmReset = function () {
    TI.confirm({
      title: 'Restaurar datos del repositorio',
      eyebrow: 'Descartar cambios locales',
      text: 'Se descartarán todos los cambios guardados en este navegador y se recargará <code class="code">data/proyecto-13.json</code>. Exporta un JSON antes si quieres conservar tu versión.',
      warning: 'Esta acción no se puede deshacer.',
      confirmLabel: 'Restaurar datos',
      danger: true,
      onConfirm: function () { TI.resetToRepo(); }
    });
  };

  /* ============================================================
     Visor JSON
     ============================================================ */
  TI.openJSON = function () {
    const json = TI.esc(JSON.stringify(TI.state, null, 2));
    TI.openModal({
      title: 'Datos completos del proyecto',
      eyebrow: 'JSON portable',
      subtitle: 'Este es el contenido que se exporta e importa. El PDF se genera exclusivamente desde estos datos.',
      wide: true,
      body: '<div class="json-box">' + json + '</div>',
      footer: '<button type="button" class="btn ghost" data-action="close-modal">Cerrar</button>' +
        '<button type="button" class="btn soft" data-action="copy" data-copy="' + TI.esc(JSON.stringify(TI.state, null, 2)) + '">' + TI.icon('copy') + 'Copiar JSON</button>' +
        '<button type="button" class="btn primary" data-action="export-json">' + TI.icon('download') + 'Descargar JSON</button>'
    });
  };

  /* ============================================================
     Buscador global
     ============================================================ */
  TI._searchSel = 0;
  TI._searchResults = [];
  TI.isSearchOpen = function () {
    const r = document.getElementById('search-root');
    return !!(r && r.children.length);
  };

  TI.buildSearchIndex = function () {
    const s = TI.state || {};
    const entries = [];
    TI.SECTIONS.forEach(function (sec) {
      entries.push({ kind: 'section', section: sec.id, sectionLabel: sec.label, title: sec.title, meta: sec.subtitle, icon: sec.icon, query: '' });
    });
    function add(kind, section, title, meta, icon, query) {
      entries.push({ kind: kind, section: section, sectionLabel: TI.sectionById(section).label, title: title, meta: meta || '', icon: icon || 'doc', query: query || '' });
    }
    (s.tareas || []).forEach(function (t) { add('task', 'planificacion', t.id + ' · ' + t.nombre, (t.hito || '') + ' · ' + t.rol + ' · ' + t.estado, 'calendar', t.id); });
    (s.requerimientos || []).forEach(function (r) { add('req', 'problematica', r.id + ' · ' + r.descripcion, r.tipo + ' · ' + r.control, 'alert', r.id); });
    ((s.cloud && s.cloud.proveedores) || []).forEach(function (p) { add('cloud', 'cloud', p.nombre, p.costo + ' · ' + (p.seleccionado ? 'seleccionado' : 'alternativa'), 'cloud', p.nombre); });
    (s.controles || []).forEach(function (c) { add('nist', 'nist', c.codigo + ' · ' + c.nombre, c.capa + ' · ' + c.estado + ' · ' + c.requerimiento, 'shield', c.codigo); });
    (s.bitacora || []).forEach(function (l) { add('log', 'bitacora', TI.fmtDate(l.fecha) + ' · ' + l.titulo, l.instancia + ' · ' + l.responsable + ' · ' + l.control, 'book', l.titulo); });
    (s.pruebas || []).forEach(function (t) { add('test', 'validacion', t.id + ' · ' + t.objetivo, t.resultado + ' · ' + t.control, 'target', t.id); });
    (s.hallazgos || []).forEach(function (h) { add('finding', 'validacion', h.id + ' · ' + h.clasificacion, h.requerimiento + ' · ' + h.control, 'alertTriangle', h.id); });
    (s.riesgos || []).forEach(function (r) { add('risk', 'validacion', r.id + ' · ' + r.descripcion, 'Residual ' + r.residual + ' · ' + r.control, 'activity', r.id); });
    (s.gobierno || []).forEach(function (g) { add('gov', 'gobierno', g.dimension, g.estado, 'fingerprint', g.dimension); });
    (s.mejoras || []).forEach(function (m) { add('improvement', 'gobierno', m.accion, m.control, 'zap', ''); });
    return entries;
  };

  TI.openSearch = function () {
    const root = document.getElementById('search-root');
    if (!root) return;
    root.innerHTML =
      '<div class="search-backdrop" data-search-backdrop>' +
        '<div class="search-panel" role="dialog" aria-modal="true" aria-label="Buscar en el proyecto">' +
          '<div class="search-input-wrap">' + TI.icon('search', 18) +
            '<input id="global-search" type="search" placeholder="Buscar tareas, controles, pruebas, riesgos, evidencias…" autocomplete="off" spellcheck="false">' +
            '<span class="esc">ESC</span>' +
          '</div>' +
          '<div class="search-results" id="search-results"></div>' +
          '<div class="search-foot"><span>↑ ↓ navegar</span><span>Enter abrir</span><span>Ctrl K abrir / cerrar</span></div>' +
        '</div>' +
      '</div>';
    const backdrop = root.querySelector('[data-search-backdrop]');
    backdrop.addEventListener('mousedown', function (e) { if (e.target === backdrop) TI.closeSearch(); });
    const input = document.getElementById('global-search');
    input.addEventListener('input', function () { TI.renderSearch(input.value); });
    TI._searchIndex = TI.buildSearchIndex();
    TI._searchSel = 0;
    TI.renderSearch('');
    setTimeout(function () { input.focus(); }, 30);
  };

  TI.closeSearch = function () {
    const root = document.getElementById('search-root');
    if (root) root.innerHTML = '';
    TI._searchResults = [];
  };

  TI.renderSearch = function (q) {
    const box = document.getElementById('search-results');
    if (!box) return;
    const nq = TI.norm(q);
    const all = TI._searchIndex || [];
    let results;
    if (!nq) {
      results = all.filter(function (e) { return e.kind === 'section'; });
      const recent = all.filter(function (e) { return e.kind === 'log'; }).slice(0, 3);
      results = results.concat(recent);
    } else {
      results = all.filter(function (e) {
        return TI.norm(e.title + ' ' + e.meta + ' ' + e.sectionLabel).indexOf(nq) !== -1;
      }).slice(0, 30);
    }
    TI._searchResults = results;
    TI._searchSel = 0;
    if (!results.length) {
      box.innerHTML = '<div class="search-empty">' + TI.icon('search', 26) + '<div>No se encontraron resultados para “' + TI.esc(q) + '”.</div></div>';
      return;
    }
    let lastSection = '';
    box.innerHTML = results.map(function (r, i) {
      let label = '';
      if (r.sectionLabel !== lastSection) { lastSection = r.sectionLabel; label = '<div class="search-group-label">' + TI.esc(r.sectionLabel) + '</div>'; }
      return label +
        '<button type="button" class="search-result' + (i === 0 ? ' is-selected' : '') + '" data-action="search-go" data-section="' + TI.esc(r.section) + '" data-query="' + TI.esc(r.query || '') + '" data-index="' + i + '">' +
          '<span class="sr-icon">' + TI.icon(r.icon, 14) + '</span>' +
          '<span class="sr-copy"><b>' + TI.esc(r.title) + '</b><span>' + TI.esc(r.meta) + '</span></span>' +
          '<span class="sr-section">' + TI.esc(r.sectionLabel) + '</span>' +
        '</button>';
    }).join('');
  };

  TI.searchKey = function (e) {
    if (!TI.isSearchOpen()) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const items = Array.prototype.slice.call(document.querySelectorAll('#search-results .search-result'));
      if (!items.length) return;
      TI._searchSel = TI.clamp(TI._searchSel + (e.key === 'ArrowDown' ? 1 : -1), 0, items.length - 1);
      items.forEach(function (el, i) { el.classList.toggle('is-selected', i === TI._searchSel); });
      items[TI._searchSel].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      const items = document.querySelectorAll('#search-results .search-result');
      if (items.length) {
        e.preventDefault();
        items[TI._searchSel] ? items[TI._searchSel].click() : items[0].click();
      }
    }
  };
})();
