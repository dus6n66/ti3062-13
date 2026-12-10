#!/bin/bash
# Verificaciones de seguridad del Proyecto Integrador NN 13.
# Pensado para ejecutarse como root en web-13: sudo bash verificar.sh
# Solo lee configuracion; el unico cambio es intentar borrar un registro de prueba
# (primero con app13, que debe fallar por privilegios, y luego en bd-13 si hay acceso).
set +e
sep() { echo; echo "===== $* ====="; }

sep "IDENTIDAD Y HOST"
hostname; id; date -u

sep "SSH: PARAMETROS EFECTIVOS"
sshd -T 2>/dev/null | grep -Ei '^(port|permitrootlogin|passwordauthentication|kbdinteractiveauthentication|authenticationmethods|allowusers|pubkeyauthentication) '

sep "SSH: CONFIGURACION"
grep -REs '^(Port|PermitRootLogin|PasswordAuthentication|KbdInteractiveAuthentication|AuthenticationMethods|AllowUsers|PubkeyAuthentication)' /etc/ssh/sshd_config /etc/ssh/sshd_config.d/ 2>/dev/null

sep "SUDOERS"
ls -l /etc/sudoers.d/ 2>/dev/null
head -12 /etc/sudoers.d/* 2>/dev/null

sep "PUERTOS EN ESCUCHA"
ss -tulpn 2>/dev/null | grep -E ':(22|80|443|3306)\b'

sep "FIREWALL UFW"
ufw status verbose 2>/dev/null

sep "AUDITD: EVENTOS DE SUDO"
ausearch -k sudo_uso -i 2>/dev/null | tail -14

sep "LUKS: VOLUMEN DE RESPALDOS"
cryptsetup status respaldos13 2>&1
file -s /dev/nvme1n1 2>&1
lsblk -f 2>/dev/null

sep "MARIADB: USUARIO DE APLICACION (app13)"
set -a; . /etc/soc13/app.env; set +a
mysql -h "$DB_HOST" -P "${DB_PORT:-3306}" -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" \
  -e "SELECT COUNT(*) AS total_incidentes FROM incidentes; SELECT id_incidente,id_activo,titulo,estado FROM incidentes ORDER BY id_incidente;" 2>&1

sep "MARIADB: app13 INTENTA BORRAR (debe fallar por privilegios)"
mysql -h "$DB_HOST" -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" \
  -e "DELETE FROM incidentes WHERE id_incidente=2;" 2>&1

sep "ACCESO A bd-13 POR SSH"
ls -l /root/.ssh /home/admin13/.ssh 2>&1
for u in admin13 ubuntu; do
  echo "-- usuario $u"
  ssh -o BatchMode=yes -o ConnectTimeout=6 -o StrictHostKeyChecking=no "$u"@10.13.2.180 \
    'hostname; id; ip route; ping -c 2 8.8.8.8; curl -m 5 -sS https://example.com' 2>&1 | head -20
done

sep "BORRADO EN bd-13 (si hay acceso root sin clave)"
ssh -o BatchMode=yes -o ConnectTimeout=6 -o StrictHostKeyChecking=no admin13@10.13.2.180 \
  "sudo -n mysql -e \"DELETE FROM ti3062_13.incidentes WHERE id_incidente=2; SELECT COUNT(*) AS total FROM ti3062_13.incidentes;\"" 2>&1

sep "FIN"
