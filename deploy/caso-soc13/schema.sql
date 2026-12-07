-- TI3062 · NN 13 · Portal SOC-13
-- Base de datos del caso. No contiene credenciales ni datos personales reales.
CREATE DATABASE IF NOT EXISTS ti3062_13
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE ti3062_13;

CREATE TABLE IF NOT EXISTS activos (
  id_activo INT UNSIGNED NOT NULL AUTO_INCREMENT,
  codigo VARCHAR(24) NOT NULL,
  nombre VARCHAR(120) NOT NULL,
  tipo ENUM('Servidor','Estación','Servicio','Red','Aplicación','Otro') NOT NULL,
  criticidad ENUM('Baja','Media','Alta','Crítica') NOT NULL DEFAULT 'Media',
  responsable VARCHAR(120) NOT NULL DEFAULT 'Sin asignar',
  creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_activo),
  UNIQUE KEY uq_activos_codigo (codigo),
  KEY idx_activos_criticidad (criticidad)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS incidentes (
  id_incidente INT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_activo INT UNSIGNED NOT NULL,
  titulo VARCHAR(160) NOT NULL,
  descripcion TEXT NULL,
  severidad ENUM('Baja','Media','Alta','Crítica') NOT NULL DEFAULT 'Media',
  estado ENUM('Abierto','En análisis','Contenido','Cerrado') NOT NULL DEFAULT 'Abierto',
  reportado_por VARCHAR(120) NOT NULL DEFAULT 'Sin asignar',
  creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id_incidente),
  KEY idx_incidentes_activo (id_activo),
  KEY idx_incidentes_estado (estado),
  KEY idx_incidentes_severidad (severidad),
  CONSTRAINT fk_incidentes_activo FOREIGN KEY (id_activo)
    REFERENCES activos (id_activo) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- Verificación de la relación 1:N
-- SELECT a.codigo, a.nombre, COUNT(i.id_incidente) AS incidentes
-- FROM activos a LEFT JOIN incidentes i ON i.id_activo = a.id_activo
-- GROUP BY a.id_activo ORDER BY a.codigo;
