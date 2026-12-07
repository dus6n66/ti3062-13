#!/usr/bin/env bash
# Ejecutar en web-13 (10.13.1.30) como root o con sudo.
# Instala el Portal SOC-13 en /opt/soc13, Gunicorn, systemd y Nginx.
set -euo pipefail

if [[ "${EUID}" -ne 0 ]]; then
  echo "Ejecuta este script con sudo." >&2
  exit 1
fi

APP_DIR="/opt/soc13"
ENV_DIR="/etc/soc13"
SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DB_HOST="10.13.2.180"
DB_NAME="ti3062_13"
DB_USER="app13"

echo "Este script instalará el Portal SOC-13 en ${APP_DIR}."
echo "La base de datos debe existir en ${DB_HOST} y el usuario ${DB_USER} debe estar creado."
echo
read -rsp "Contraseña de ${DB_USER} (la misma que usaste en bd-13): " DB_PASS
echo
if ! [[ "${DB_PASS}" =~ ^[A-Za-z0-9._-]{16,64}$ ]]; then
  echo "La contraseña no tiene el formato esperado." >&2
  exit 1
fi

echo "[1/7] Verificando paquetes..."
if ! command -v nginx >/dev/null 2>&1; then
  apt-get update
  apt-get install -y nginx
fi
if ! command -v python3 >/dev/null 2>&1; then
  apt-get update
  apt-get install -y python3
fi
if ! python3 -m venv --help >/dev/null 2>&1 || ! python3 -c "import ensurepip" >/dev/null 2>&1; then
  if command -v apt-get >/dev/null 2>&1; then
    apt-get update
    DEBIAN_FRONTEND=noninteractive apt-get install -y python3-venv python3-pip
  elif command -v dnf >/dev/null 2>&1; then
    dnf install -y python3-pip
  fi
fi

echo "[2/7] Copiando aplicación..."
install -d -m 755 -o www-data -g www-data "${APP_DIR}"
install -m 644 "${SRC}/app.py" "${APP_DIR}/app.py"
install -m 644 "${SRC}/requirements.txt" "${APP_DIR}/requirements.txt"
rm -rf "${APP_DIR}/templates" "${APP_DIR}/static"
cp -a "${SRC}/templates" "${APP_DIR}/templates"
cp -a "${SRC}/static" "${APP_DIR}/static"
chown -R www-data:www-data "${APP_DIR}"

echo "[3/7] Creando entorno virtual e instalando dependencias..."
rm -rf "${APP_DIR}/venv"
python3 -m venv "${APP_DIR}/venv"
if [[ ! -x "${APP_DIR}/venv/bin/python" ]]; then
  echo "No se pudo crear el entorno virtual en ${APP_DIR}/venv." >&2
  exit 1
fi
if ! "${APP_DIR}/venv/bin/python" -m pip --version >/dev/null 2>&1; then
  "${APP_DIR}/venv/bin/python" -m ensurepip --upgrade >/dev/null 2>&1 || true
fi
if ! "${APP_DIR}/venv/bin/python" -m pip --version >/dev/null 2>&1; then
  echo "El entorno virtual no tiene pip. Instala python3-venv y reintenta." >&2
  exit 1
fi
"${APP_DIR}/venv/bin/python" -m pip install --quiet --upgrade pip
"${APP_DIR}/venv/bin/python" -m pip install --quiet -r "${APP_DIR}/requirements.txt"
chown -R www-data:www-data "${APP_DIR}"

echo "[4/7] Escribiendo variables de entorno protegidas..."
SECRET_KEY="$(openssl rand -hex 48 2>/dev/null || head -c 48 /dev/urandom | od -An -tx1 | tr -d ' \n')"
install -d -m 750 -o root -g root "${ENV_DIR}"
cat > "${ENV_DIR}/app.env" <<EOF
DB_HOST=${DB_HOST}
DB_PORT=3306
DB_NAME=${DB_NAME}
DB_USER=${DB_USER}
DB_PASSWORD=${DB_PASS}
SECRET_KEY=${SECRET_KEY}
COOKIE_SECURE=0
EOF
chown root:root "${ENV_DIR}/app.env"
chmod 600 "${ENV_DIR}/app.env"

echo "[5/7] Instalando servicio systemd..."
install -m 644 "${SRC}/systemd/soc13.service" /etc/systemd/system/soc13.service
systemctl daemon-reload
systemctl enable soc13
systemctl restart soc13

echo "[6/7] Configurando Nginx..."
install -m 644 "${SRC}/nginx/soc13.conf" /etc/nginx/sites-available/soc13
ln -sf /etc/nginx/sites-available/soc13 /etc/nginx/sites-enabled/soc13
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl enable nginx
systemctl reload nginx

echo "[7/7] Firewall y verificación..."
if command -v ufw >/dev/null 2>&1 && ufw status | grep -q "Status: active"; then
  ufw allow 80/tcp
  ufw allow 443/tcp
fi

sleep 2
echo
systemctl --no-pager --full status soc13 | sed -n '1,12p' || true
echo
echo "Prueba local:"
curl -sS -o /dev/null -w "HTTP %{http_code}\n" http://127.0.0.1/ || true
curl -sS http://127.0.0.1/health || true
echo
echo "Si /health responde 503, revisa MariaDB en bd-13, la contraseña y el Security Group/UWF."
echo "El firewall de host ya debe permitir 80/443; el Security Group sg-web-13 también."
