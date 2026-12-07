"""
Portal SOC-13 — Incidentes y Activos TI
Aplicación web dinámica del caso. Se ejecuta en web-13 (Nginx + Gunicorn)
y usa MariaDB en bd-13 (ti3062_13). No contiene credenciales.
"""
import hmac
import os
import re
import secrets
from datetime import datetime

import pymysql
from flask import Flask, abort, flash, redirect, render_template, request, session, url_for
from pymysql.cursors import DictCursor
from werkzeug.middleware.proxy_fix import ProxyFix

app = Flask(__name__)
app.wsgi_app = ProxyFix(app.wsgi_app, x_for=1, x_proto=1, x_host=1)

app.config.update(
    SECRET_KEY=os.getenv("SECRET_KEY") or secrets.token_hex(32),
    SESSION_COOKIE_HTTPONLY=True,
    SESSION_COOKIE_SAMESITE="Lax",
    SESSION_COOKIE_SECURE=os.getenv("COOKIE_SECURE", "0") == "1",
    MAX_CONTENT_LENGTH=1024 * 1024,
    DB_HOST=os.getenv("DB_HOST", "10.13.2.180"),
    DB_PORT=int(os.getenv("DB_PORT", "3306")),
    DB_NAME=os.getenv("DB_NAME", "ti3062_13"),
    DB_USER=os.getenv("DB_USER", "app13"),
    DB_PASSWORD=os.getenv("DB_PASSWORD", ""),
)

TIPOS = ("Servidor", "Estación", "Servicio", "Red", "Aplicación", "Otro")
CRITICIDADES = ("Baja", "Media", "Alta", "Crítica")
SEVERIDADES = ("Baja", "Media", "Alta", "Crítica")
ESTADOS = ("Abierto", "En análisis", "Contenido", "Cerrado")
CODIGO_RE = re.compile(r"^[A-Za-z0-9_-]{3,24}$")


def db():
    return pymysql.connect(
        host=app.config["DB_HOST"],
        port=app.config["DB_PORT"],
        user=app.config["DB_USER"],
        password=app.config["DB_PASSWORD"],
        database=app.config["DB_NAME"],
        charset="utf8mb4",
        cursorclass=DictCursor,
        autocommit=False,
        connect_timeout=5,
    )


def valid_csrf():
    token = request.form.get("_csrf", "")
    return bool(token) and hmac.compare_digest(token, session.get("_csrf", ""))


def csrf_token():
    if "_csrf" not in session:
        session["_csrf"] = secrets.token_urlsafe(32)
    return session["_csrf"]


app.jinja_env.globals["csrf_token"] = csrf_token


def clean_text(value, limit):
    return str(value or "").strip()[:limit]


@app.after_request
def security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "same-origin"
    response.headers["Permissions-Policy"] = "geolocation=(), microphone=(), camera=()"
    response.headers["Content-Security-Policy"] = (
        "default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self'; img-src 'self' data:; "
        "form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'"
    )
    return response


@app.route("/")
def index():
    estado = request.args.get("estado", "")
    severidad = request.args.get("severidad", "")
    q = clean_text(request.args.get("q", ""), 80)
    if estado not in ESTADOS:
        estado = ""
    if severidad not in SEVERIDADES:
        severidad = ""
    where = []
    params = []
    if estado:
        where.append("i.estado = %s")
        params.append(estado)
    if severidad:
        where.append("i.severidad = %s")
        params.append(severidad)
    if q:
        like = "%" + q + "%"
        where.append("(i.titulo LIKE %s OR i.descripcion LIKE %s OR a.codigo LIKE %s OR a.nombre LIKE %s)")
        params.extend([like, like, like, like])
    sql_where = (" WHERE " + " AND ".join(where)) if where else ""
    incidentes = []
    activos = []
    stats = {"total": 0, "abiertos": 0, "severidad": [], "estado": []}
    db_error = None
    try:
        conn = db()
        try:
            with conn.cursor() as cur:
                cur.execute(
                    "SELECT i.id_incidente, i.titulo, i.descripcion, i.severidad, i.estado, "
                    "i.reportado_por, i.creado_en, a.codigo, a.nombre AS activo_nombre "
                    "FROM incidentes i JOIN activos a ON a.id_activo = i.id_activo" + sql_where +
                    " ORDER BY i.id_incidente DESC LIMIT 200",
                    params,
                )
                incidentes = cur.fetchall()
                cur.execute("SELECT id_activo, codigo, nombre, criticidad FROM activos ORDER BY nombre")
                activos = cur.fetchall()
                cur.execute("SELECT COUNT(*) AS n FROM incidentes")
                stats["total"] = cur.fetchone()["n"]
                cur.execute("SELECT COUNT(*) AS n FROM incidentes WHERE estado <> 'Cerrado'")
                stats["abiertos"] = cur.fetchone()["n"]
                cur.execute("SELECT severidad, COUNT(*) AS n FROM incidentes GROUP BY severidad")
                stats["severidad"] = cur.fetchall()
                cur.execute("SELECT estado, COUNT(*) AS n FROM incidentes GROUP BY estado")
                stats["estado"] = cur.fetchall()
        finally:
            conn.close()
    except pymysql.MySQLError as exc:
        app.logger.exception("Error de base de datos")
        db_error = "No fue posible consultar la base de datos. Verifica MariaDB y /etc/soc13/app.env."
        if not app.debug:
            app.logger.error("DB error: %s", exc)
    return render_template(
        "index.html",
        incidentes=incidentes,
        activos=activos,
        stats=stats,
        estado=estado,
        severidad=severidad,
        q=q,
        tipos=TIPOS,
        criticidades=CRITICIDADES,
        severidades=SEVERIDADES,
        estados=ESTADOS,
        db_error=db_error,
    )


@app.post("/activos")
def crear_activo():
    if not valid_csrf():
        abort(400)
    codigo = clean_text(request.form.get("codigo"), 24)
    nombre = clean_text(request.form.get("nombre"), 120)
    tipo = request.form.get("tipo", "")
    criticidad = request.form.get("criticidad", "")
    responsable = clean_text(request.form.get("responsable"), 120)
    if not CODIGO_RE.match(codigo) or len(nombre) < 3 or tipo not in TIPOS or criticidad not in CRITICIDADES:
        flash("Revisa los datos del activo: código, nombre, tipo y criticidad son obligatorios.", "error")
        return redirect(url_for("index") + "#activos")
    try:
        conn = db()
        try:
            with conn.cursor() as cur:
                cur.execute(
                    "INSERT INTO activos (codigo, nombre, tipo, criticidad, responsable) VALUES (%s, %s, %s, %s, %s)",
                    (codigo.upper(), nombre, tipo, criticidad, responsable or "Sin asignar"),
                )
            conn.commit()
        finally:
            conn.close()
        flash("Activo registrado correctamente.", "ok")
    except pymysql.err.IntegrityError:
        flash("El código de activo ya existe. Usa un código único.", "error")
    except pymysql.MySQLError:
        app.logger.exception("No se pudo crear el activo")
        flash("No se pudo guardar el activo. Revisa la conexión a MariaDB.", "error")
    return redirect(url_for("index") + "#activos")


@app.post("/incidentes")
def crear_incidente():
    if not valid_csrf():
        abort(400)
    titulo = clean_text(request.form.get("titulo"), 160)
    descripcion = clean_text(request.form.get("descripcion"), 2000)
    severidad = request.form.get("severidad", "")
    estado = request.form.get("estado", "")
    reportado_por = clean_text(request.form.get("reportado_por"), 120)
    try:
        id_activo = int(request.form.get("id_activo", "0"))
    except ValueError:
        id_activo = 0
    if len(titulo) < 5 or id_activo <= 0 or severidad not in SEVERIDADES or estado not in ESTADOS:
        flash("Revisa los datos del incidente: título, activo, severidad y estado son obligatorios.", "error")
        return redirect(url_for("index") + "#incidentes")
    try:
        conn = db()
        try:
            with conn.cursor() as cur:
                cur.execute("SELECT id_activo FROM activos WHERE id_activo = %s", (id_activo,))
                if not cur.fetchone():
                    flash("El activo seleccionado no existe.", "error")
                    return redirect(url_for("index") + "#incidentes")
                cur.execute(
                    "INSERT INTO incidentes (id_activo, titulo, descripcion, severidad, estado, reportado_por) "
                    "VALUES (%s, %s, %s, %s, %s, %s)",
                    (id_activo, titulo, descripcion, severidad, estado, reportado_por or "Sin asignar"),
                )
            conn.commit()
        finally:
            conn.close()
        flash("Incidente registrado y asociado al activo.", "ok")
    except pymysql.MySQLError:
        app.logger.exception("No se pudo crear el incidente")
        flash("No se pudo guardar el incidente. Revisa la conexión a MariaDB.", "error")
    return redirect(url_for("index") + "#incidentes")


@app.post("/incidentes/<int:id_incidente>/estado")
def cambiar_estado(id_incidente):
    if not valid_csrf():
        abort(400)
    estado = request.form.get("estado", "")
    if estado not in ESTADOS:
        abort(400)
    try:
        conn = db()
        try:
            with conn.cursor() as cur:
                cur.execute(
                    "UPDATE incidentes SET estado = %s WHERE id_incidente = %s",
                    (estado, id_incidente),
                )
                if cur.rowcount == 0:
                    flash("El incidente no existe o ya tenía ese estado.", "error")
                else:
                    flash("Estado del incidente actualizado.", "ok")
            conn.commit()
        finally:
            conn.close()
    except pymysql.MySQLError:
        app.logger.exception("No se pudo actualizar el incidente")
        flash("No se pudo actualizar el incidente.", "error")
    return redirect(url_for("index") + "#incidentes")


@app.get("/health")
def health():
    try:
        conn = db()
        try:
            with conn.cursor() as cur:
                cur.execute("SELECT 1 AS ok")
                cur.fetchone()
        finally:
            conn.close()
        return {"status": "ok", "database": "ok", "time": datetime.utcnow().isoformat() + "Z"}
    except pymysql.MySQLError:
        return {"status": "degraded", "database": "error"}, 503


@app.errorhandler(400)
def bad_request(_error):
    return render_template("error.html", codigo=400, mensaje="Solicitud inválida o token de seguridad vencido."), 400


@app.errorhandler(404)
def not_found(_error):
    return render_template("error.html", codigo=404, mensaje="La página solicitada no existe."), 404


@app.errorhandler(500)
def server_error(_error):
    return render_template("error.html", codigo=500, mensaje="Ocurrió un error interno. El detalle queda en el registro del servicio."), 500


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=8000, debug=False)
