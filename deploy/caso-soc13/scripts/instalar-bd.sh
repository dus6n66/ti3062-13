#!/usr/bin/env bash
# Ejecutar en bd-13 (10.13.2.180) como root o con sudo.
# Crea la base ti3062_13, las tablas y el usuario app13 restringido a web-13.
set -euo pipefail

if [[ "${EUID}" -ne 0 ]]; then
  echo "Ejecuta este script con sudo." >&2
  exit 1
fi

DB_NAME="ti3062_13"
DB_USER="app13"
WEB_IP="10.13.1.30"
SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

if ! command -v mysql >/dev/null 2>&1; then
  echo "MariaDB/MySQL no está instalado. Instálalo antes de continuar." >&2
  exit 1
fi

echo "Este script creará ${DB_NAME}, las tablas activos/incidentes y el usuario ${DB_USER}."
echo "El usuario ${DB_USER} solo podrá conectarse desde ${WEB_IP}."
echo
read -rsp "Contraseña nueva para ${DB_USER} (mín. 16, letras/números/._-): " DB_PASS
echo
read -rsp "Repite la contraseña: " DB_PASS2
echo
if [[ "${DB_PASS}" != "${DB_PASS2}" ]]; then
  echo "Las contraseñas no coinciden." >&2
  exit 1
fi
if ! [[ "${DB_PASS}" =~ ^[A-Za-z0-9._-]{16,64}$ ]]; then
  echo "Usa entre 16 y 64 caracteres: letras, números, punto, guion o guion bajo." >&2
  exit 1
fi

term() { stty echo 2>/dev/null || true; }
trap term EXIT

echo "[1/4] Iniciando MariaDB..."
systemctl enable --now mariadb

echo "[2/4] Fijando escucha solo en la IP privada 10.13.2.180..."
mkdir -p /etc/mysql/mariadb.conf.d
cat > /etc/mysql/mariadb.conf.d/99-soc13.cnf <<'EOF'
[mysqld]
bind-address = 10.13.2.180
skip-name-resolve
EOF
systemctl restart mariadb
systemctl is-active --quiet mariadb

echo "[3/4] Creando base y tablas..."
mysql < "${SRC}/schema.sql"

echo "[4/4] Creando usuario restringido..."
mysql <<SQL
CREATE USER IF NOT EXISTS '${DB_USER}'@'${WEB_IP}' IDENTIFIED BY '${DB_PASS}';
ALTER USER '${DB_USER}'@'${WEB_IP}' IDENTIFIED BY '${DB_PASS}';
GRANT SELECT, INSERT, UPDATE ON ${DB_NAME}.* TO '${DB_USER}'@'${WEB_IP}';
FLUSH PRIVILEGES;
SQL

echo
echo "Listo. Verificación:"
mysql -e "SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA='${DB_NAME}';"
mysql -e "SHOW GRANTS FOR '${DB_USER}'@'${WEB_IP}';"
ss -lntp | grep -E ':3306' || true
echo
echo "Usa exactamente la misma contraseña en web-13 al ejecutar instalar-web.sh."
