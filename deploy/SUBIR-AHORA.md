# Subir ahora — guía corta

Todo está empaquetado. Sustituye `<IP_WEB>` por la IP pública de **web-13** (no la escribas en el repositorio ni en capturas) y usa la llave `eva4.pem` que ya tienes en `Downloads`.

```powershell
cd "C:\Users\dus6n66\Documents\Proyecto predeterminado\ti3062-13"
python scripts\empaquetar.py
```

Genera `dist\sitio\` (para Cloudflare), `dist\ti3062-13-sitio.zip`, `dist\caso-soc13.zip` y `dist\caso-soc13.tar.gz`.

---

## 1. GitHub (5 minutos)

1. Abre <https://github.com/new>.
2. Owner `dus6n66`, nombre **`ti3062-13`**, visibilidad **Public**. No marques README, .gitignore ni licencia.
3. Create repository.

En PowerShell:

```powershell
git remote add origin https://github.com/dus6n66/ti3062-13.git
git push -u origin main
```

El repositorio ya tiene **9 commits** locales. La pauta pide 15 en al menos 3 días: agrega los que faltan en los próximos días (cada edición real del proyecto sirve).

---

## 2. Cloudflare Pages (3 minutos)

1. <https://dash.cloudflare.com> → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Nombre del proyecto: **`ti3062-13`** (así queda `https://ti3062-13.pages.dev`).
3. Arrastra la carpeta `dist\sitio` completa → **Deploy site**.

No hay build command ni variables de entorno: el sitio es estático. Verifica `/#planificacion`, `/#documento` y el botón **Generar PDF**.

---

## 3. bd-13 — primero la base de datos

En una PowerShell local:

```powershell
scp -i "$env:USERPROFILE\Downloads\eva4.pem" -o ProxyJump=admin13@<IP_WEB> .\dist\caso-soc13.tar.gz admin13@10.13.2.180:/tmp/
```

Pide la verificación TOTP dos veces: una para web-13 y otra para bd-13. Escribe el código en la terminal; no lo guardes en archivos.

Si `ProxyJump` no funciona, desde la sesión que ya tienes abierta en **web-13**:

```bash
# ¿está la llave en web-13?
ls -l ~/eva4.pem
# si está:
scp -i ~/eva4.pem /tmp/caso-soc13.tar.gz admin13@10.13.2.180:/tmp/
# si no está:
tar czf - -C /tmp caso-soc13 | ssh admin13@10.13.2.180 'tar xzf - -C /tmp'
```

En la sesión de **bd-13**:

```bash
cd /tmp
rm -rf caso-soc13
tar xzf caso-soc13.tar.gz
chmod +x caso-soc13/scripts/*.sh
sudo bash caso-soc13/scripts/instalar-bd.sh
```

El script pide una contraseña nueva para `app13` (mínimo 16 caracteres: letras, números, `.`, `_`, `-`). Anótala solo para el paso siguiente. Al final muestra las tablas y los `GRANT` del usuario.

> Si no tienes el `.tar.gz` a mano, usa `dist\caso-soc13.zip` con `unzip`; el `tar.gz` evita depender de `unzip` en bd-13, que en el estado final no debe tener salida a Internet.

---

## 4. web-13 — publicar el Portal SOC-13

Opción A, desde la sesión abierta de web-13 (necesita el repositorio ya publicado):

```bash
curl -L -o /tmp/repo.tar.gz https://github.com/dus6n66/ti3062-13/archive/refs/heads/main.tar.gz
tar xzf /tmp/repo.tar.gz -C /tmp
sudo bash /tmp/ti3062-13-main/deploy/caso-soc13/scripts/instalar-web.sh
```

Opción B, si prefieres copiar el paquete desde tu equipo:

```powershell
scp -i "$env:USERPROFILE\Downloads\eva4.pem" .\dist\caso-soc13.tar.gz admin13@<IP_WEB>:/tmp/
```

y en web-13:

```bash
cd /tmp && rm -rf caso-soc13 && tar xzf caso-soc13.tar.gz
sudo bash caso-soc13/scripts/instalar-web.sh
```

Usa **la misma contraseña** de `app13` que definiste en bd-13. El script crea `/etc/soc13/app.env` con permisos `600`, instala Gunicorn, systemd y Nginx, y termina con `curl http://127.0.0.1/health`.

Debe responder:

```json
{"status": "ok", "database": "ok", ...}
```

Si responde `503`, revisa en este orden: `sudo systemctl status mariadb` en bd-13, `nc -vz 10.13.2.180 3306` desde web-13, Security Group `sgbd-13` con origen `sg-web-13`, UFW de bd-13 y la contraseña de `/etc/soc13/app.env`.

Abre en el navegador:

```text
http://<IP_WEB>/
```

Registra un activo, luego un incidente asociado y comprueba el listado. Para la evidencia, captura solo la parte necesaria y mantén la IP enmascarada.

---

## 5. Verificación final

| Comprobación | Comando o acción |
|---|---|
| Sitio publicado | abrir `https://ti3062-13.pages.dev` |
| PDF dinámico | editar una tarea → **Generar PDF** → 18 páginas |
| JSON | **Exportar JSON**, editar y **Importar JSON** |
| Portal SOC-13 | `curl -s http://<IP_WEB>/health` |
| Base privada | `nc -vz 10.13.2.180 3306` solo responde desde web-13 |
| Permisos app13 | `SHOW GRANTS FOR 'app13'@'10.13.1.30';` |
| Respaldo | `sudo ls -l /respaldos` y `sudo cryptsetup status respaldos` |
| Repositorio | `git log --oneline` y `git status` limpio |

---

## 6. Si algo falla

Copia el mensaje exacto de la terminal (sin mostrar la IP completa ni códigos TOTP) y pégalo en el chat. Los puntos más habituales:

- `Permission denied (publickey)` → la llave no es la del par de web-13; revisa `ssh -i ... admin13@<IP_WEB>`.
- `Permission denied (keyboard-interactive)` → falta el código TOTP; escríbelo cuando lo pida.
- `502 Bad Gateway` → `sudo systemctl restart soc13` y `sudo journalctl -u soc13 -n 80`.
- `503` en `/health` → MariaDB, contraseña o Security Group de bd-13.
- `apt-get` sin red en bd-13 → no ejecutes instalaciones ahí; solo el script de base de datos.
