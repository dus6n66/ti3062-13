# TI3062 · Proyecto Integrador — NN 13

**Sistema de gestión del Proyecto Integrador de Seguridad Cloud y Redes**  
Autor: **Dusan Ocaranza** · Número de lista: **13** · Sede: **La Serena**  
Asignatura: **TI3062 — Seguridad en Infraestructura Cloud y Redes**  
Docente: **Daniel Ruz Moreno**

- **Sitio publicado:** <https://ti3062-13.pages.dev>
- **Repositorio:** <https://github.com/dus6n66/ti3062-13>
- **Aplicación del caso:** Portal SOC-13 en `web-13` (ver [`deploy/caso-soc13`](deploy/caso-soc13/README.md))

---

## 1. Descripción

Aplicación web estática, *local-first* y sin dependencias externas de ejecución, que administra todo el proyecto integrador:

- Panel dinámico con avance, tareas, controles, pruebas, riesgos y preparación de la entrega.
- Planificación con hitos, tareas, roles, responsables, fechas, dependencias, estados y cronograma.
- Problemática, actores, procesos, necesidades, características y requerimientos RF/RNF.
- Comparación multicloud con costos, fuentes oficiales, seguridad, disponibilidad, riesgos y decisión.
- Controles **NIST SP 800-53 Rev. 5** para las **20 familias** del marco (32 controles), con capa, riesgo mitigado, punto de aplicación, justificación y evidencia verificable.
- Infraestructura AWS: topología VPC-13, Security Groups, UFW, SSH, TOTP, auditd, LUKS y respaldos.
- Bitácora cronológica con responsables, tareas, controles y evidencias, más una tabla de **evidencias técnicas verificadas** (E13–E24) con el comando ejecutado y su salida real.
- Validación: pruebas P1–P8, hallazgos, análisis CIA, matriz de riesgos y riesgos residuales.
- Gobierno TI en cinco dimensiones y acciones de mejora.
- Documento técnico PDF generado **desde los datos actuales**, no desde texto fijo.

El proyecto se separa en dos piezas, tal como exige la pauta:

| Pieza | Dónde vive | Tecnología |
|---|---|---|
| Sistema de gestión | Cloudflare Pages / navegador | HTML, CSS y JavaScript estático |
| Aplicación del caso | `web-13` + `bd-13` | Nginx, Gunicorn, Flask y MariaDB |

---

## 2. Uso local

No requiere instalación ni compilación.

```bash
# Opción recomendada: servidor local
python -m http.server 8080

# Abrir http://localhost:8080
```

También funciona abriendo `index.html` directamente: si el navegador bloquea `fetch`, el sistema usa `assets/js/seed.js` como respaldo embebido.

### Persistencia

1. El sistema intenta cargar desde `localStorage`.
2. Si no existe, carga `data/proyecto-13.json`.
3. Si no hay red o se abre con `file://`, usa `assets/js/seed.js`.

Los cambios se guardan automáticamente en el navegador. Usa **Exportar JSON** para descargar el estado y **Importar JSON** para restaurarlo. Para publicar cambios en el repositorio, reemplaza `data/proyecto-13.json` con el archivo exportado y ejecuta:

```bash
python scripts/build_seed.py
```

### PDF

El botón **Generar PDF** crea un documento A4 con portada, secciones 0–7, tablas, pruebas, hallazgos, CIA, riesgos, gobierno y evidencias. Se genera localmente con `assets/js/jspdf.umd.min.js`; los datos no se envían a terceros.

Si editas cualquier registro, vuelve a generar el PDF. El documento no guarda texto fijo de tablas ni cifras: todo se calcula en el momento.

---

## 3. Estructura

```text
ti3062-13/
├── index.html
├── 404.html
├── _headers
├── robots.txt
├── README.md
├── .gitignore
├── assets/
│   ├── favicon.svg
│   ├── css/
│   │   ├── styles.css
│   │   └── sections.css
│   └── js/
│       ├── app.js
│       ├── core.js
│       ├── ui.js
│       ├── views.js
│       ├── pdf.js
│       ├── seed.js
│       └── jspdf.umd.min.js
├── data/
│   └── proyecto-13.json
├── scripts/
│   └── build_seed.py
└── deploy/
    └── caso-soc13/
        ├── app.py
        ├── schema.sql
        ├── requirements.txt
        ├── templates/
        ├── static/
        ├── systemd/
        ├── nginx/
        └── scripts/
```

---

## 4. Datos del proyecto

| Elemento | Valor |
|---|---|
| NN | 13 |
| VPC | `VPC-13` · `10.13.0.0/16` |
| Subred pública | `10.13.1.0/24` |
| Subred privada | `10.13.2.0/24` |
| web-13 | `10.13.1.30` · Nginx · Portal SOC-13 |
| bd-13 | `10.13.2.180` · MariaDB · sin IP pública |
| Security Groups | `sg-web-13` y `sgbd-13` |
| Usuarios | `admin13` (habilitado en sshd), `ubuntu` (AMI, login bloqueado), `app13` (base de datos) |
| Cuentas por rol | `dev13` y `audit13` previstas en el diseño, no habilitadas en `AllowUsers` (ver HL-08) |
| Base de datos | `ti3062_13` |
| Usuario de aplicación | `app13` |
| Respaldo | `/respaldos` LUKS · cron diario · RPO 24 h · RTO 4 h |

La IP pública de web-13 se muestra parcialmente enmascarada (`3.94.•••.•••`) en los datos, la interfaz y el texto del PDF; las capturas de terminal reproducen la IP del laboratorio tal como la devolvió el sistema.

---

## 5. Publicación en Cloudflare Pages

### 5.1 Subir a GitHub

```bash
git init
git add .
git commit -m "Proyecto TI3062 NN 13: sistema de gestión y Portal SOC-13"
git branch -M main
git remote add origin https://github.com/dus6n66/ti3062-13.git
git push -u origin main
```

### 5.2 Crear el proyecto en Cloudflare Pages

1. Entra a **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Selecciona el repositorio `ti3062-13`.
3. Configuración:
   - Framework preset: **None**.
   - Build command: **vacío**.
   - Build output directory: `/` (o `.`).
4. Publica. La URL esperada es <https://ti3062-13.pages.dev>.

No hay variables de entorno ni secretos. El sitio es completamente estático.

### 5.3 Commits

La pauta pide **15 o más commits en al menos 3 días distintos**. Haz commits reales a medida que avanzas; no se recomienda falsificar fechas. Sugerencia de granularidad:

```bash
git add index.html assets/css
git commit -m "Interfaz Liquid Glass EVA-01 y navegación"
git add assets/js/core.js assets/js/ui.js
git commit -m "Persistencia, editores y buscador global"
git add assets/js/views.js
git commit -m "Vistas de planificación, NIST, validación y gobierno"
git add assets/js/pdf.js
git commit -m "PDF dinámico desde el estado del proyecto"
git add data/proyecto-13.json
git commit -m "Datos completos del proyecto NN 13"
git add deploy/caso-soc13
git commit -m "Portal SOC-13: Flask, MariaDB, Nginx y systemd"
```

---

## 6. Publicación de la aplicación del caso

La guía completa está en [`deploy/caso-soc13/README.md`](deploy/caso-soc13/README.md).

Resumen:

```powershell
# En tu PowerShell local (la IP pública real no se escribe en el repositorio)
scp -i "$env:USERPROFILE\Downloads\eva4.pem" -r .\deploy\caso-soc13 admin13@<IP_PUBLICA_WEB>:/tmp/
ssh -i "$env:USERPROFILE\Downloads\eva4.pem" admin13@<IP_PUBLICA_WEB>
```

En **web-13**:

```bash
sudo bash /tmp/caso-soc13/scripts/instalar-web.sh
```

Para **bd-13**, copia la misma carpeta desde web-13 (la subred privada no acepta SSH desde Internet) y ejecuta:

```bash
sudo bash /tmp/caso-soc13/scripts/instalar-bd.sh
```

El instalador de bd-13 pide la contraseña de `app13`; usa exactamente la misma en web-13. La contraseña no se guarda en el repositorio. Se almacena en `/etc/soc13/app.env` con permisos `600` en web-13.

Si prefieres no usar `scp`, también puedes pegar el contenido de la carpeta en `/tmp/caso-soc13` desde la sesión SSH que ya tienes abierta.

---

## 7. Seguridad y evidencias

- No se versionan llaves privadas, `.pem`, contraseñas, secretos TOTP/MFA, códigos QR ni códigos de emergencia.
- La IP pública se enmascara en la interfaz, el JSON y el PDF.
- Las capturas de evidencia son opcionales; si se adjuntan, se comprimen en el navegador y deben estar enmascaradas.
- El PDF se genera localmente y no envía datos a servidores externos.
- `_headers` aplica CSP, `X-Frame-Options`, `nosniff`, `Referrer-Policy` y caché diferenciada.
- La aplicación del caso usa consultas parametrizadas, CSRF, validación, cabeceras de seguridad y un usuario de base de datos con permisos mínimos.

---

## 8. Correspondencia con la pauta

| Requisito | Dónde se cumple |
|---|---|
| Panel de resumen dinámico | Resumen |
| 3+ hitos y 10+ tareas con todos los campos | Planificación |
| Problemática, actores, procesos, necesidades | Problemática |
| 3–5 características clave | Problemática |
| 4+ RF y 4+ RNF con IDs | Problemática |
| 2+ proveedores cloud con servicio, seguridad, disponibilidad, costo, fuente, beneficios, limitaciones, riesgos y selección | Análisis cloud |
| 3+ controles NIST por código, riesgo, punto, capa y requerimiento | Controles NIST |
| Bitácora con fecha, responsable y evidencia | Bitácora |
| Pruebas, hallazgos, CIA, riesgos residuales, gobierno TI, mejoras | Validación y Gobierno TI |
| PDF generado desde los datos | Documento |
| Persistencia y exportación/importación JSON | Documento y barra superior |
| Datos en `/data/proyecto-13.json` | `data/proyecto-13.json` |
| App del caso separada con 2 tablas y formulario/listado | `deploy/caso-soc13` |
| Repositorio público y URL viva | GitHub y Cloudflare Pages |

---

## 9. Solución de problemas

| Síntoma | Causa probable | Solución |
|---|---|---|
| La página abre sin datos | `fetch` bloqueado por `file://` | Usa `python -m http.server 8080` o revisa `seed.js` |
| El PDF no se genera | jsPDF no cargó | Verifica `assets/js/jspdf.umd.min.js` y la consola |
| Los cambios no aparecen en el PDF | PDF generado antes de guardar | Guarda y vuelve a generar |
| `data/proyecto-13.json` no se actualiza | El navegador guarda en `localStorage` | Exporta el JSON y reemplaza el archivo del repositorio |
| `/health` del Portal SOC-13 devuelve 503 | MariaDB no accesible | Revisa UFW, Security Group, contraseña y `systemctl status mariadb` |
| Nginx devuelve 502 | Gunicorn no está activo | `sudo systemctl restart soc13` y revisa `journalctl -u soc13` |

---

## 10. Licencia y uso académico

Proyecto académico de **Dusan Ocaranza** para TI3062. Los datos de infraestructura son de un laboratorio AWS Academy y se presentan con la IP pública parcialmente enmascarada. No incluye secretos reales.
