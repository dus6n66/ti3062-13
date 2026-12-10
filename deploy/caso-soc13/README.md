# Portal SOC-13 — aplicación del caso

Aplicación web dinámica del Proyecto Integrador TI3062, NN 13. Es **independiente** del sistema de gestión estático: se ejecuta en **web-13** (Nginx + Gunicorn + Flask) y usa **MariaDB en bd-13** (`ti3062_13`).

## Qué demuestra

- Formulario para registrar **activos** (tabla `activos`).
- Formulario para registrar **incidentes** asociados a un activo (tabla `incidentes`).
- Relación **1:N** con clave foránea `incidentes.id_activo → activos.id_activo`.
- Listado leído desde MariaDB, filtros por estado/severidad y búsqueda.
- Actualización de estado del incidente.
- Panel de conteos por severidad y estado.
- Consultas parametrizadas, token CSRF, validación de entrada, cabeceras de seguridad y errores sin trazas.
- Usuario de base de datos `app13` con solo `SELECT`, `INSERT`, `UPDATE` desde `10.13.1.30`.

## Requisitos

- web-13: Ubuntu, Nginx, Python 3, acceso a `bd-13:3306`.
- bd-13: MariaDB instalada, IP privada `10.13.2.180`, sin IP pública; la salida a Internet de la subred privada quedó pendiente de cerrar (P4 fallida, HL-10).
- Security Group `sgbd-13`: 3306 solo desde `sg-web-13`.
- UFW de bd-13: 3306 solo desde `10.13.1.30`.

## Instalación en bd-13

Copia la carpeta `deploy/caso-soc13` a bd-13 (por ejemplo `/tmp/caso-soc13`) y ejecuta:

```bash
cd /tmp/caso-soc13
chmod +x scripts/*.sh
sudo ./scripts/instalar-bd.sh
```

El script:

1. Inicia MariaDB.
2. Fija `bind-address = 10.13.2.180` en `/etc/mysql/mariadb.conf.d/99-soc13.cnf`.
3. Crea `ti3062_13` y las tablas.
4. Crea `app13@10.13.1.30` y le concede solo `SELECT, INSERT, UPDATE`.
5. Pide una contraseña de al menos 16 caracteres (letras, números, `.`, `_`, `-`).

No guarda la contraseña en el repositorio. Anótala solo para usarla en web-13.

## Instalación en web-13

Copia la misma carpeta a web-13 (por ejemplo `/tmp/caso-soc13`) y ejecuta:

```bash
cd /tmp/caso-soc13
chmod +x scripts/*.sh
sudo ./scripts/instalar-web.sh
```

El script:

1. Copia la app a `/opt/soc13`.
2. Crea el venv e instala `requirements.txt`.
3. Genera `SECRET_KEY` aleatoria y escribe `/etc/soc13/app.env` con permisos `600`.
4. Instala y arranca `soc13.service` (Gunicorn en `127.0.0.1:8000`).
5. Publica Nginx en 80/443 y elimina el sitio `default`.
6. Abre 80/443 en UFW si está activo.
7. Verifica `http://127.0.0.1/health`.

Comprueba desde tu equipo:

```text
http://<IP_PUBLICA_DE_WEB>/ 
```

La IP pública está enmascarada en el sistema de gestión. No la publiques completa en capturas.

## Operación

```bash
sudo systemctl status soc13
sudo journalctl -u soc13 -n 80 --no-pager
sudo nginx -t
curl -s http://127.0.0.1/health
```

Si `/health` devuelve 503:

- Verifica que bd-13 esté encendida y MariaDB activa.
- Prueba desde web-13: `nc -vz 10.13.2.180 3306`.
- Revisa `sudo grep -E 'DB_HOST|DB_USER|DB_NAME' /etc/soc13/app.env`.
- Revisa el Security Group `sgbd-13` (origen `sg-web-13`) y UFW de bd-13.

## Seguridad

- No se versionan `.env`, llaves `.pem`, contraseñas, secretos TOTP ni códigos de emergencia.
- La base no está expuesta a Internet: solo acepta conexiones desde `10.13.1.30`.
- La aplicación escucha en `127.0.0.1:8000`; Nginx es el único punto de entrada.
- Los errores no muestran trazas al usuario.
- `SECRET_KEY` y `DB_PASSWORD` se generan o capturan en el servidor y se guardan con permisos restringidos.

## Estructura

```text
caso-soc13/
├── app.py
├── requirements.txt
├── schema.sql
├── .env.example
├── templates/
│   ├── base.html
│   ├── index.html
│   └── error.html
├── static/
│   └── style.css
├── nginx/
│   └── soc13.conf
├── systemd/
│   └── soc13.service
└── scripts/
    ├── instalar-bd.sh
    └── instalar-web.sh
```
