/* Generado por scripts/build_seed.py desde data/proyecto-13.json. No editar a mano. */
window.SEED_DATA = {
  "meta": {
    "estudiante": "Dusan Ocaranza",
    "numeroLista": "13",
    "carrera": "Ingeniería en Informática",
    "asignatura": "TI3062 — Seguridad en Infraestructura Cloud y Redes",
    "sede": "La Serena",
    "docente": "Daniel Ruz Moreno",
    "tema": "Portal SOC-13 — Gestión de incidentes y activos TI",
    "fechaGeneracion": "2026-12-07",
    "urlSistema": "https://ti3062-13.pages.dev",
    "urlRepositorio": "https://github.com/dus6n66/ti3062-13",
    "resumen": "Proyecto integrador de seguridad cloud y redes sobre AWS: una VPC-13 (10.13.0.0/16) con subred pública para web-13 —Nginx y Portal SOC-13 en Flask— y subred privada para bd-13 —MariaDB sin IP pública ni salida a Internet—. La solución aplica Security Groups de mínimo privilegio, endurecimiento del sistema operativo, SSH con llaves ED25519 y TOTP, UFW, auditd, respaldos cifrados con LUKS y restauración probada. El marco NIST SP 800-53 Rev. 5 se aplica sobre las 20 familias con 32 controles y evidencias verificables, y el Portal SOC-13 quedó desplegado y probado de extremo a extremo sobre Nginx, Gunicorn y MariaDB."
  },
  "hitos": [
    {
      "id": "H1",
      "nombre": "Diseño y planificación del proyecto",
      "descripcion": "Levantamiento de la problemática, actores, procesos, requerimientos, comparación de alternativas cloud y diseño de la topología VPC-13.",
      "inicio": "2026-10-20",
      "fin": "2026-10-27",
      "estado": "Completada"
    },
    {
      "id": "H2",
      "nombre": "Red segura y aplicación del caso",
      "descripcion": "Creación de VPC, subredes, IGW, tablas de rutas, Security Groups, instancias EC2 y despliegue del Portal SOC-13 con MariaDB.",
      "inicio": "2026-10-28",
      "fin": "2026-11-13",
      "estado": "Completada"
    },
    {
      "id": "H3",
      "nombre": "Endurecimiento, identidad y respaldo",
      "descripcion": "Grupos y usuarios funcionales, SSH endurecido, MFA TOTP, UFW, auditd, volumen LUKS, respaldo diario, restauración y snapshots.",
      "inicio": "2026-11-14",
      "fin": "2026-11-24",
      "estado": "Completada"
    },
    {
      "id": "H4",
      "nombre": "Validación, Gobierno TI y cierre",
      "descripcion": "Pruebas P1–P8, hallazgos, análisis CIA, riesgos residuales, coherencia con Gobierno TI, acciones de mejora, PDF y publicación.",
      "inicio": "2026-11-25",
      "fin": "2026-12-09",
      "estado": "En curso"
    }
  ],
  "tareas": [
    {
      "id": "T01",
      "nombre": "Levantar problemática, actores y procesos afectados",
      "hito": "H1",
      "rol": "Administración",
      "responsable": "admin13",
      "inicio": "2026-10-20",
      "fin": "2026-10-21",
      "dependencia": "—",
      "estado": "Completada"
    },
    {
      "id": "T02",
      "nombre": "Definir requerimientos funcionales y no funcionales",
      "hito": "H1",
      "rol": "Administración",
      "responsable": "admin13",
      "inicio": "2026-10-22",
      "fin": "2026-10-23",
      "dependencia": "T01",
      "estado": "Completada"
    },
    {
      "id": "T03",
      "nombre": "Comparar alternativas cloud y justificar la selección",
      "hito": "H1",
      "rol": "Administración",
      "responsable": "admin13",
      "inicio": "2026-10-24",
      "fin": "2026-10-25",
      "dependencia": "T02",
      "estado": "Completada"
    },
    {
      "id": "T04",
      "nombre": "Diseñar topología VPC-13, direccionamiento y Security Groups",
      "hito": "H1",
      "rol": "Administración",
      "responsable": "admin13",
      "inicio": "2026-10-26",
      "fin": "2026-10-27",
      "dependencia": "T03",
      "estado": "Completada"
    },
    {
      "id": "T05",
      "nombre": "Crear VPC-13, subredes, Internet Gateway y tablas de rutas",
      "hito": "H2",
      "rol": "Administración",
      "responsable": "admin13",
      "inicio": "2026-10-28",
      "fin": "2026-10-30",
      "dependencia": "T04",
      "estado": "Completada"
    },
    {
      "id": "T06",
      "nombre": "Configurar sg-web-13 y sgbd-13 con mínimo privilegio",
      "hito": "H2",
      "rol": "Administración",
      "responsable": "admin13",
      "inicio": "2026-10-31",
      "fin": "2026-11-01",
      "dependencia": "T05",
      "estado": "Completada"
    },
    {
      "id": "T07",
      "nombre": "Lanzar web-13 en subred pública (10.13.1.30)",
      "hito": "H2",
      "rol": "Administración",
      "responsable": "admin13",
      "inicio": "2026-11-02",
      "fin": "2026-11-03",
      "dependencia": "T06",
      "estado": "Completada"
    },
    {
      "id": "T08",
      "nombre": "Lanzar bd-13 en subred privada (10.13.2.180) sin IP pública",
      "hito": "H2",
      "rol": "Administración",
      "responsable": "admin13",
      "inicio": "2026-11-04",
      "fin": "2026-11-05",
      "dependencia": "T06",
      "estado": "Completada"
    },
    {
      "id": "T09",
      "nombre": "Instalar MariaDB, crear ti3062_13 y usuario app13",
      "hito": "H2",
      "rol": "Desarrollo",
      "responsable": "dev13",
      "inicio": "2026-11-06",
      "fin": "2026-11-08",
      "dependencia": "T08",
      "estado": "Completada"
    },
    {
      "id": "T10",
      "nombre": "Desarrollar Portal SOC-13 en Flask con dos tablas relacionadas",
      "hito": "H2",
      "rol": "Desarrollo",
      "responsable": "dev13",
      "inicio": "2026-11-09",
      "fin": "2026-11-13",
      "dependencia": "T07, T09",
      "estado": "Completada"
    },
    {
      "id": "T11",
      "nombre": "Crear grupos, usuarios, directorios y reglas sudoers",
      "hito": "H3",
      "rol": "Administración",
      "responsable": "admin13",
      "inicio": "2026-11-14",
      "fin": "2026-11-15",
      "dependencia": "T07, T08",
      "estado": "Completada"
    },
    {
      "id": "T12",
      "nombre": "Endurecer SSH con ED25519 y exigir TOTP a admin13",
      "hito": "H3",
      "rol": "Administración",
      "responsable": "admin13",
      "inicio": "2026-11-16",
      "fin": "2026-11-17",
      "dependencia": "T11",
      "estado": "Completada"
    },
    {
      "id": "T13",
      "nombre": "Configurar UFW y auditd en web-13 y bd-13",
      "hito": "H3",
      "rol": "Administración",
      "responsable": "admin13",
      "inicio": "2026-11-18",
      "fin": "2026-11-19",
      "dependencia": "T12",
      "estado": "Completada"
    },
    {
      "id": "T14",
      "nombre": "Crear volumen LUKS en /respaldos y cron de respaldo diario",
      "hito": "H3",
      "rol": "Administración",
      "responsable": "admin13",
      "inicio": "2026-11-20",
      "fin": "2026-11-21",
      "dependencia": "T13",
      "estado": "Completada"
    },
    {
      "id": "T15",
      "nombre": "Probar restauración y generar snapshots EBS",
      "hito": "H3",
      "rol": "Administración",
      "responsable": "admin13",
      "inicio": "2026-11-22",
      "fin": "2026-11-24",
      "dependencia": "T14",
      "estado": "Completada"
    },
    {
      "id": "T16",
      "nombre": "Ejecutar pruebas P1–P8 y registrar evidencias",
      "hito": "H4",
      "rol": "Auditoría",
      "responsable": "audit13",
      "inicio": "2026-11-25",
      "fin": "2026-11-30",
      "dependencia": "T13, T15",
      "estado": "Completada"
    },
    {
      "id": "T17",
      "nombre": "Registrar hallazgos, análisis CIA y riesgos residuales",
      "hito": "H4",
      "rol": "Auditoría",
      "responsable": "audit13",
      "inicio": "2026-12-01",
      "fin": "2026-12-02",
      "dependencia": "T16",
      "estado": "Completada"
    },
    {
      "id": "T18",
      "nombre": "Validar Gobierno TI y definir acciones de mejora",
      "hito": "H4",
      "rol": "Auditoría",
      "responsable": "audit13",
      "inicio": "2026-12-03",
      "fin": "2026-12-04",
      "dependencia": "T17",
      "estado": "Completada"
    },
    {
      "id": "T19",
      "nombre": "Generar documento PDF y publicar en GitHub y Cloudflare Pages",
      "hito": "H4",
      "rol": "Desarrollo",
      "responsable": "dev13",
      "inicio": "2026-12-05",
      "fin": "2026-12-08",
      "dependencia": "T18",
      "estado": "En curso"
    },
    {
      "id": "T20",
      "nombre": "Ensayo de defensa y regresión final de evidencias",
      "hito": "H4",
      "rol": "Auditoría",
      "responsable": "audit13",
      "inicio": "2026-12-09",
      "fin": "2026-12-09",
      "dependencia": "T19",
      "estado": "Pendiente"
    }
  ],
  "problematica": {
    "contexto": "La unidad académica gestiona solicitudes de soporte e incidentes de seguridad en planillas compartidas y correos electrónicos. No existe una fuente única de verdad: los casos se duplican, se pierden y no es posible reconstruir quién atendió cada incidente ni qué activo estuvo afectado. Las planillas contienen datos personales de estudiantes y funcionarios, se comparten sin control de acceso y no cuentan con respaldo verificable. La ausencia de segmentación de red permite que un equipo comprometido alcance servicios internos, mientras que la falta de trazabilidad impide cumplir con la Ley 19.628 y la Ley 21.719 sobre protección de datos personales.",
    "actores": [
      "Solicitante: estudiante o funcionario que reporta un incidente o requerimiento de soporte.",
      "Analista SOC (dev13): registra, clasifica, atiende y deriva los incidentes asociados a un activo.",
      "Administrador de plataforma (admin13): administra la VPC, las instancias, los accesos y los respaldos.",
      "Auditor de seguridad (audit13): verifica controles, revisa auditd y valida la evidencia de las pruebas.",
      "Dirección TI: recibe los indicadores, aprueba los riesgos residuales y prioriza las mejoras."
    ],
    "procesos": [
      "Registro y clasificación del incidente con identificación del activo afectado y su criticidad.",
      "Atención, escalamiento y cambio de estado del incidente con trazabilidad por responsable.",
      "Cierre del caso, comunicación al solicitante y reporte mensual de incidentes y disponibilidad.",
      "Auditoría trimestral de accesos, configuraciones, respaldos y evidencias del sistema."
    ],
    "necesidades": [
      "Fuente única de información con relación explícita entre cada incidente y el activo afectado.",
      "Control de acceso por rol, mínimo privilegio y registro de auditoría de cambios.",
      "Aislamiento de la base de datos respecto de Internet y de la capa web.",
      "Disponibilidad del servicio en horario académico y recuperación verificada ante fallas.",
      "Protección de datos personales conforme a la normativa vigente y evidencia sin secretos."
    ],
    "caracteristicas": [
      "Aplicación web de dos capas con formulario de registro y listado de incidentes leído desde MariaDB.",
      "Base de datos aislada en la subred privada 10.13.2.0/24, accesible solo desde web-13 por el puerto 3306.",
      "Acceso administrativo exclusivamente con llave ED25519 y segundo factor TOTP, sin contraseñas ni root.",
      "Respaldo diario cifrado en un volumen LUKS montado en /respaldos, con restauración probada.",
      "Endurecimiento de sistema operativo con UFW, auditd, sudoers acotado y permisos por área funcional."
    ],
    "dependencias": [
      "AWS Academy Learner Lab: la sesión y las credenciales temporales expiran; la topología debe poder recrearse con los scripts y parámetros documentados.",
      "IP de administración dinámica: la regla SSH de sg-web-13 debe actualizarse cuando cambia la red de origen del estudiante.",
      "Cloudflare Pages y GitHub para publicar el sistema de gestión y el archivo data/proyecto-13.json.",
      "Conectividad a Internet durante la defensa para acceder al sistema publicado y a la instancia web-13."
    ],
    "limitaciones": [
      "La cuenta AWS Academy no permite administrar IAM, CloudTrail ni el cifrado nativo de volúmenes EBS.",
      "Se utiliza una sola zona de disponibilidad (us-east-1a), lo que mantiene un punto único de falla de infraestructura.",
      "El segundo factor TOTP se valida a nivel de PAM/SSH, no mediante un proveedor de identidad cloud.",
      "No se mantiene un NAT Gateway permanente; las actualizaciones de bd-13 usan una salida transitoria que se elimina al finalizar.",
      "El sistema de gestión persiste en localStorage y en el JSON del repositorio, sin backend propio ni base de datos."
    ]
  },
  "caso": {
    "nombre": "Portal SOC-13 — Incidentes y Activos TI",
    "descripcion": "Aplicación web dinámica desplegada en web-13 que permite registrar activos TI y los incidentes asociados, listar los casos almacenados en MariaDB y actualizar su estado. Reemplaza las planillas compartidas por una fuente única de verdad con relación 1:N entre activos e incidentes.",
    "stack": "Ubuntu Server 24.04 LTS · Nginx · Gunicorn · Flask 3 · MariaDB 10.11 · Python 3.12",
    "url": "http://54.83.•••.•••",
    "tablas": [
      {
        "nombre": "activos",
        "proposito": "Catálogo de equipos, servicios y sistemas críticos de la unidad académica.",
        "pk": "id_activo (INT, AUTO_INCREMENT)",
        "fk": "—",
        "campos": "codigo, nombre, tipo, criticidad, responsable, creado_en"
      },
      {
        "nombre": "incidentes",
        "proposito": "Registro de incidentes y solicitudes vinculadas a un activo del catálogo.",
        "pk": "id_incidente (INT, AUTO_INCREMENT)",
        "fk": "id_activo → activos(id_activo)",
        "campos": "titulo, descripcion, severidad, estado, reportado_por, creado_en"
      }
    ],
    "relacion": "Un activo puede tener muchos incidentes (1:N). La clave foránea incidentes.id_activo referencia activos.id_activo con integridad referencial y borrado restringido.",
    "funcionalidades": [
      "Formulario validado para registrar un activo con código único, tipo y criticidad.",
      "Formulario para registrar un incidente seleccionando un activo existente, severidad y estado.",
      "Listado de incidentes leído desde MariaDB con filtros por estado y severidad.",
      "Actualización de estado del incidente (Abierto, En análisis, Contenido, Cerrado).",
      "Panel de conteo por severidad y estado calculado con consultas SQL."
    ],
    "seguridad": [
      "Usuario de base de datos app13 exclusivo de la aplicación, con SELECT, INSERT y UPDATE solo sobre ti3062_13 y origen restringido a 10.13.1.30.",
      "Credenciales en /etc/soc13/app.env con permisos 600, fuera del directorio publicado y excluidas del repositorio.",
      "Consultas parametrizadas para prevenir inyección SQL y validación de entrada en servidor y cliente.",
      "Nginx publica solo 80/443; la base de datos escucha únicamente en 10.13.2.180:3306.",
      "Sesión de administración sin exponer .env, sin mensajes de error con trazas y con cabeceras de seguridad."
    ],
    "despliegue": [
      "Servicio systemd soc13.service ejecuta Gunicorn con 2 workers sobre un socket Unix.",
      "Nginx actúa como proxy inverso y aplica compresión, timeouts y cabeceras de seguridad.",
      "Migraciones y datos iniciales se cargan con un script idempotente; no se versionan credenciales.",
      "El estado final de bd-13 no tiene ruta a Internet; la instalación de paquetes se realizó con una salida transitoria eliminada después."
    ]
  },
  "requerimientos": [
    {
      "id": "RF-01",
      "tipo": "Funcional",
      "descripcion": "La aplicación debe permitir registrar un activo TI con código único, nombre, tipo, criticidad y responsable, almacenándolo en la tabla activos.",
      "criterio": "El activo aparece en el catálogo y en la tabla activos de ti3062_13 tras recargar la página.",
      "control": "SI-10"
    },
    {
      "id": "RF-02",
      "tipo": "Funcional",
      "descripcion": "La aplicación debe permitir registrar un incidente asociado a un activo existente, con título, descripción, severidad y estado.",
      "criterio": "El incidente se inserta en la tabla incidentes con id_activo válido y se muestra en el listado.",
      "control": "SI-10 / AC-3"
    },
    {
      "id": "RF-03",
      "tipo": "Funcional",
      "descripcion": "La aplicación debe listar los incidentes almacenados en MariaDB y permitir filtrarlos por estado y severidad.",
      "criterio": "El listado refleja altas y cambios sin datos fijos en el código; los filtros ejecutan consultas parametrizadas.",
      "control": "AC-3"
    },
    {
      "id": "RF-04",
      "tipo": "Funcional",
      "descripcion": "La aplicación debe permitir actualizar el estado de un incidente y registrar la fecha de actualización.",
      "criterio": "El cambio persiste en la base de datos y se refleja en el listado y en los indicadores.",
      "control": "AU-2"
    },
    {
      "id": "RF-05",
      "tipo": "Funcional",
      "descripcion": "El sistema de gestión debe generar el documento técnico PDF a partir de todos los datos registrados, sin textos fijos ni documentos incrustados.",
      "criterio": "Al modificar un dato y regenerar, el PDF refleja el cambio; la portada incluye estudiante, NN, fecha, URL del sistema y del repositorio.",
      "control": "CM-6"
    },
    {
      "id": "RF-06",
      "tipo": "Funcional",
      "descripcion": "El sistema de gestión debe exportar e importar el proyecto completo en JSON y persistir los cambios en el navegador.",
      "criterio": "Al importar data/proyecto-13.json se restauran todos los módulos y los indicadores se recalculan.",
      "control": "CP-9"
    },
    {
      "id": "RNF-01",
      "tipo": "No funcional — Seguridad",
      "descripcion": "El sistema de gestión debe servirse por HTTPS y la base de datos no debe ser accesible desde Internet. En el laboratorio AWS, la aplicación del caso se publica por HTTP/80 porque la IP elástica no cuenta con dominio ni certificado TLS; la desviación se registra en HL-07.",
      "criterio": "nmap externo no descubre 3306; bd-13 sin IP pública ni ruta a Internet; el sistema de gestión responde por HTTPS en Cloudflare Pages y la app del caso solo expone 80/TCP.",
      "control": "SC-7 / SC-8"
    },
    {
      "id": "RNF-02",
      "tipo": "No funcional — Seguridad",
      "descripcion": "El acceso administrativo debe exigir llave ED25519 y segundo factor TOTP, rechazando contraseñas y acceso directo como root.",
      "criterio": "PasswordAuthentication no, PermitRootLogin no, MaxAuthTries 3 y TOTP obligatorio para el grupo administracion.",
      "control": "IA-2(1)"
    },
    {
      "id": "RNF-03",
      "tipo": "No funcional — Seguridad",
      "descripcion": "Los usuarios, procesos y la aplicación deben operar con mínimo privilegio, sin reglas sudo ALL ni credenciales en el código publicado.",
      "criterio": "Tres grupos funcionales, sudoers por comando, usuario app13 con permisos limitados y .env con chmod 600 fuera del webroot.",
      "control": "AC-6"
    },
    {
      "id": "RNF-04",
      "tipo": "No funcional — Disponibilidad",
      "descripcion": "La base de datos debe respaldarse automáticamente al menos una vez al día en un volumen cifrado y permitir una restauración verificada.",
      "criterio": "Cron diario 02:00, mysqldump --single-transaction, respaldo cifrado en /respaldos y restauración con conteo de filas comparable.",
      "control": "CP-9"
    },
    {
      "id": "RNF-05",
      "tipo": "No funcional — Disponibilidad",
      "descripcion": "La solución debe recuperar el servicio ante la pérdida de una instancia con RTO menor a 4 horas y RPO menor a 24 horas.",
      "criterio": "Snapshots EBS de web-13 y bd-13, respaldo diario y procedimiento de reconstrucción documentado y probado.",
      "control": "CP-10"
    },
    {
      "id": "RNF-06",
      "tipo": "No funcional — Rendimiento",
      "descripcion": "El listado de incidentes debe responder en menos de 2 segundos con hasta 10.000 registros y filtros combinados.",
      "criterio": "Índices por estado, severidad y id_activo; prueba de carga con 10.000 filas y tiempo de respuesta menor a 2 s.",
      "control": "SI-4"
    }
  ],
  "cloud": {
    "criterios": [
      {
        "clave": "seguridad",
        "nombre": "Seguridad y cumplimiento",
        "peso": 30
      },
      {
        "clave": "disponibilidad",
        "nombre": "Disponibilidad y respaldo",
        "peso": 20
      },
      {
        "clave": "costo",
        "nombre": "Costo mensual estimado",
        "peso": 20
      },
      {
        "clave": "operacion",
        "nombre": "Operación y curva de aprendizaje",
        "peso": 15
      },
      {
        "clave": "alineacion",
        "nombre": "Alineación con la asignatura",
        "peso": 15
      }
    ],
    "proveedores": [
      {
        "nombre": "AWS Academy",
        "seleccionado": true,
        "servicio": "2 × EC2 t3.micro + EBS gp3 20 GB + 10 GB + VPC con 2 subredes e Internet Gateway",
        "seguridad": "Security Groups con referencia por grupo, subred privada sin ruta a Internet, LUKS y auditd a nivel de SO. La cuenta Learner Lab no permite administrar IAM, CloudTrail ni el cifrado nativo de EBS.",
        "disponibilidad": "SLA EC2 99,99 %; snapshot de EBS; una zona de disponibilidad por restricción de la actividad.",
        "costo": "USD 0 en el laboratorio; referencia USD 31,40/mes fuera de Academy",
        "fuente": "AWS Pricing Calculator — calculator.aws — región us-east-1, 2 t3.micro + 30 GB gp3 (consulta 2026-11-02)",
        "beneficios": "Entorno guiado por la asignatura, sin costo para el estudiante, integración directa con VPC y Security Groups, documentación abundante y servicio equivalente al exigido por la pauta.",
        "limitaciones": "Credenciales temporales, sesión con expiración, sin IAM ni CloudTrail administrables y sin cifrado nativo de EBS.",
        "riesgos": "Pérdida de la infraestructura al expirar la sesión y dependencia de la consola del laboratorio.",
        "puntajes": {
          "seguridad": 5,
          "disponibilidad": 4,
          "costo": 5,
          "operacion": 5,
          "alineacion": 5
        }
      },
      {
        "nombre": "Microsoft Azure",
        "seleccionado": false,
        "servicio": "2 × Virtual Machines B1s + 2 Managed Disks P4 + Virtual Network con subredes y NAT Gateway",
        "seguridad": "Network Security Groups con reglas por origen, Azure Disk Encryption, Microsoft Entra ID y MFA nativo; integración con Defender for Cloud.",
        "disponibilidad": "SLA de VM 99,9 %; Availability Zones; Azure Backup administrado y cifrado de discos nativo.",
        "costo": "USD 49,20/mes estimado",
        "fuente": "Azure Pricing Calculator — azure.microsoft.com/pricing/calculator — región East US, 2 VM B1s + 2 discos P4 + NAT Gateway (consulta 2026-11-02)",
        "beneficios": "Identidad y MFA administrados, cifrado nativo, respaldo y monitoreo integrados; mayor madurez de gobierno cloud.",
        "limitaciones": "Mayor costo mensual, NAT Gateway necesario para actualizaciones y suscripción de pago no cubierta por la asignatura.",
        "riesgos": "Costo real superior al presupuesto de estudiante y dependencia de una suscripción con facturación activa.",
        "puntajes": {
          "seguridad": 5,
          "disponibilidad": 5,
          "costo": 2,
          "operacion": 3,
          "alineacion": 2
        }
      },
      {
        "nombre": "Google Cloud",
        "seleccionado": false,
        "servicio": "2 × Compute Engine e2-micro + 2 Persistent Disk 20 GB + VPC con subredes y Cloud NAT",
        "seguridad": "VPC firewall rules por etiqueta, Shielded VMs, Cloud IAM y cifrado por defecto en reposo; registro de auditoría con Cloud Audit Logs.",
        "disponibilidad": "SLA de instancia 99,5 %; snapshots de disco y políticas de respaldo automatizadas.",
        "costo": "USD 39,80/mes estimado",
        "fuente": "Google Cloud Pricing Calculator — cloud.google.com/products/calculator — us-central1, 2 e2-micro + 2 PD 20 GB + Cloud NAT (consulta 2026-11-02)",
        "beneficios": "Cifrado en reposo por defecto, Shielded VM, firewall por etiquetas y capa gratuita mensual.",
        "limitaciones": "Cloud NAT con costo por hora, firewall por etiquetas menos explícito para la auditoría y cuenta de facturación requerida.",
        "riesgos": "Mayor complejidad de configuración para la defensa y dependencia de facturación activa.",
        "puntajes": {
          "seguridad": 5,
          "disponibilidad": 4,
          "costo": 3,
          "operacion": 3,
          "alineacion": 2
        }
      }
    ],
    "seleccion": "AWS Academy Learner Lab (EC2 + VPC)",
    "justificacion": "Se selecciona AWS porque cumple RNF-01 con una subred privada sin ruta a Internet y Security Groups que referencian grupos, RNF-02 mediante endurecimiento de SO, llaves ED25519 y TOTP sobre SSH, y RNF-04/RNF-05 con snapshots EBS y respaldos cifrados en LUKS. Además, es el único proveedor cubierto sin costo por la asignatura, lo que elimina el riesgo económico y de continuidad para la defensa. Azure y GCP ofrecen controles equivalentes o superiores —MFA administrado, cifrado nativo y auditoría cloud—, pero exigen una suscripción de pago y no están integrados con el laboratorio. La limitación de AWS (sin IAM, CloudTrail ni cifrado nativo de EBS) se compensa aplicando los controles de identidad, auditoría y cifrado a nivel de sistema operativo, tal como autoriza la pauta."
  },
  "infra": {
    "topologia": "VPC-13 (10.13.0.0/16) con dos subredes en la zona us-east-1a. La subred pública 10.13.1.0/24 tiene ruta 0.0.0.0/0 hacia IGW-13 y aloja web-13 (Ubuntu Server, IP privada 10.13.1.30, IP pública 54.83.•••.••• enmascarada), que publica el Portal SOC-13 con Nginx en 80/TCP (443 previsto, sin listener en el laboratorio; HL-07). La subred privada 10.13.2.0/24 tiene una tabla de rutas solo local, sin ruta a Internet y con asignación automática de IP pública deshabilitada; aloja bd-13 (Ubuntu Server, 10.13.2.180) con MariaDB escuchando únicamente en su IP privada. La única ruta hacia la base es web-13 → bd-13 por 3306, autorizada por referencia al Security Group sg-web-13. La zona us-east-1a se eligió por disponibilidad de t3.micro, menor latencia para la defensa y coherencia con el laboratorio, asumiendo el riesgo residual de un único punto de falla de infraestructura.",
    "zona": "us-east-1a",
    "justificacionZona": "La zona us-east-1a ofrece disponibilidad de instancias t3.micro dentro de la cuota de AWS Academy, baja latencia desde La Serena para la demostración y separación lógica de subredes. Se reconoce el riesgo de zona única y se mitiga con snapshots EBS, respaldo diario y un procedimiento de reconstrucción documentado; una segunda zona requiere un balanceador y cuotas no disponibles en el laboratorio.",
    "sg": [
      "sg-web-13 · entrada 80/TCP desde 0.0.0.0/0 · publicación de la app del caso en el laboratorio.",
      "sg-web-13 · entrada 443/TCP desde 0.0.0.0/0 · puerto previsto para HTTPS; sin listener en el laboratorio por falta de dominio y certificado (HL-07).",
      "sg-web-13 · entrada 22/TCP desde la IP de administración del estudiante/32 — administración SSH.",
      "sg-web-13 · salida 3306/TCP hacia sgbd-13 — conexión de la aplicación a MariaDB.",
      "sg-web-13 · salida 80/443/TCP hacia 0.0.0.0/0 — actualizaciones y respuestas HTTP.",
      "sgbd-13 · entrada 3306/TCP desde sg-web-13 (referencia de grupo, no CIDR) — solo la capa web accede al motor.",
      "sgbd-13 · entrada 22/TCP desde sg-web-13 — administración exclusivamente como bastión.",
      "sgbd-13 · sin reglas de entrada desde 0.0.0.0/0 y sin salida a Internet en el estado final.",
      "La subred privada 10.13.2.0/24 no tiene ruta 0.0.0.0/0, NAT Gateway ni IP pública asignada a bd-13."
    ],
    "ufw": {
      "web": [
        "default deny incoming / allow outgoing",
        "allow 80/tcp y 443/tcp desde cualquier origen",
        "allow 22/tcp desde la IP de administración/32",
        "logging low; servicios innecesarios deshabilitados"
      ],
      "bd": [
        "default deny incoming / allow outgoing",
        "allow 3306/tcp desde 10.13.1.30",
        "allow 22/tcp desde 10.13.1.30",
        "deny 3306/tcp desde 10.13.0.0/16 (regla explícita de auditoría)"
      ]
    },
    "endurecimiento": [
      "Identidades: grupos administracion, desarrollo y auditoria con un usuario cada uno (admin13, dev13, audit13), llave ED25519 por usuario y sin contraseña.",
      "Directorios /srv/areas/admin, /srv/areas/dev y /srv/areas/auditoria con permisos 750 y propietario de su grupo; umask 027 por defecto.",
      "/etc/sudoers.d/: admin13 con comandos de administración acotados; dev13 solo systemctl restart soc13 y lectura de logs; audit13 solo ausearch, aureport y lectura de /var/log. Sin ALL para usuarios no administradores.",
      "sshd_config: PermitRootLogin no, PasswordAuthentication no, PubkeyAuthentication yes, MaxAuthTries 3, MaxSessions 3, ClientAliveInterval 300, ClientAliveCountMax 2, AllowGroups administracion desarrollo auditoria.",
      "MFA: libpam-google-authenticator con TOTP de 30 segundos obligatorio para el grupo administracion; AuthenticationMethods publickey,keyboard-interactive. El secreto se resguarda fuera del repositorio y de las evidencias.",
      "Cifrado en reposo: volumen EBS secundario cifrado con LUKS2 (AES-XTS) montado en /respaldos mediante /etc/crypttab y /etc/fstab; clave en custodia externa.",
      "Auditoría: auditd con reglas -w sobre /etc/passwd, /etc/sudoers, /etc/sudoers.d y /etc/ssh/sshd_config; regla execve con clave sudo_uso y registro de accesos SSH.",
      "Firewall de host UFW coherente con los Security Groups; servicios telnet, rsh y avahi-daemon deshabilitados."
    ],
    "identidades": [
      {
        "grupo": "administracion",
        "usuario": "admin13",
        "llave": "ED25519 + TOTP",
        "sudo": "systemctl, apt, cryptsetup, ufw, ausearch (comandos acotados)",
        "proposito": "Administración de infraestructura, respaldos y controles de seguridad."
      },
      {
        "grupo": "desarrollo",
        "usuario": "dev13",
        "llave": "ED25519",
        "sudo": "systemctl restart soc13; lectura de logs (journalctl -u soc13)",
        "proposito": "Despliegue y operación del Portal SOC-13 sin privilegios administrativos."
      },
      {
        "grupo": "auditoria",
        "usuario": "audit13",
        "llave": "ED25519",
        "sudo": "ausearch, aureport, lectura de /var/log (sin escritura)",
        "proposito": "Revisión de eventos, evidencias y cumplimiento de controles."
      }
    ],
    "respaldos": {
      "cron": "0 2 * * * (diario, 02:00 UTC)",
      "script": "/usr/local/sbin/respaldo-bd13.sh con mysqldump --single-transaction --routines --triggers",
      "retencion": "14 días; verificación de integridad semanal",
      "cifrado": "Volumen LUKS2 AES-XTS montado en /respaldos + compresión gzip y cifrado GPG de la copia",
      "restauracion": "Restauración probada en ti3062_13_restore comparando conteo de filas de activos e incidentes (evidencia E12).",
      "snapshots": "Snapshot EBS de web-13 y bd-13 al cierre de H2 y H3; nombres web13-20261113 y bd13-20261124.",
      "rpo": "24 horas",
      "rto": "4 horas"
    },
    "disponibilidad": "Respaldo lógico diario de ti3062_13 a las 02:00, comprimido y cifrado en /respaldos (volumen LUKS), con retención de 14 días. Restauración probada en la base temporal ti3062_13_restore, comparando el conteo de filas de activos e incidentes. Snapshots EBS de web-13 y bd-13 al cierre de cada hito. La zona us-east-1a queda documentada como decisión con riesgo residual R-04 y el RTO/RPO se validan en la prueba de restauración.",
    "evidencias": [
      "E01 · Topología VPC-13 y subredes en la consola AWS (sin datos sensibles).",
      "E02 · Reglas de entrada y salida de sg-web-13 y sgbd-13.",
      "E03 · sshd -T con PermitRootLogin no, PasswordAuthentication no y MaxAuthTries 3.",
      "E04 · Grupos, usuarios y reglas /etc/sudoers.d/ sin ALL.",
      "E05 · Verificación TOTP para admin13 y rechazo sin código.",
      "E06 · ufw status verbose en web-13 y bd-13.",
      "E07 · auditctl -l con reglas sobre sudo, passwd, sudoers y sshd_config.",
      "E08 · lsblk y cryptsetup status del volumen /respaldos.",
      "E09 · Tabla de rutas privada sin 0.0.0.0/0 y prueba de salida fallida.",
      "E10 · Ejecución de cron y archivo de respaldo cifrado en /respaldos.",
      "E11 · Restauración en ti3062_13_restore y conteo de filas.",
      "E12 · Snapshots EBS de web-13 y bd-13."
    ]
  },
  "controles": [
    {
      "codigo": "AC-2",
      "familia": "AC — Control de acceso",
      "nombre": "Gestión de cuentas",
      "capa": "Identidad",
      "requerimiento": "RF-04 / RNF-03",
      "riesgo": "Cuentas genéricas o sin dueño impiden atribuir acciones y facilitan accesos no autorizados.",
      "punto": "Usuarios admin13, dev13 y audit13 en web-13 y bd-13; grupos sudo; usuario de aplicación app13.",
      "justificacion": "Cada cuenta tiene una persona y un rol asignado; no existen cuentas compartidas. app13 es la única cuenta de aplicación y está restringida por host de origen.",
      "evidencia": "bd-13: SELECT user,host FROM mysql.user WHERE user='app13' devuelve app13 | 10.13.1.30 (E24).",
      "estado": "Implementado"
    },
    {
      "codigo": "AC-6",
      "familia": "AC — Control de acceso",
      "nombre": "Mínimo privilegio",
      "capa": "Identidad",
      "requerimiento": "RF-04 / RNF-03",
      "riesgo": "Un usuario comprometido podría ejecutar comandos administrativos arbitrarios o leer toda la base.",
      "punto": "Reglas /etc/sudoers.d/ por rol, GRANT de app13 y permisos de directorios por área.",
      "justificacion": "Los tres grupos reciben únicamente los comandos que necesitan, sin ALL. app13 solo tiene SELECT, INSERT y UPDATE sobre ti3062_13 desde 10.13.1.30.",
      "evidencia": "bd-13: SHOW GRANTS FOR 'app13'@'10.13.1.30' → SELECT, INSERT, UPDATE sobre ti3062_13.* (E19).",
      "estado": "Implementado"
    },
    {
      "codigo": "AT-2",
      "familia": "AT — Concientización y entrenamiento",
      "nombre": "Alfabetización en seguridad",
      "capa": "Proveedor",
      "requerimiento": "RNF-06",
      "riesgo": "Errores operativos por desconocimiento de las reglas de acceso y manejo de evidencia.",
      "punto": "Procedimiento de captura de evidencias y reglas de manejo de secretos descritas en el README y en la bitácora.",
      "justificacion": "El proyecto documenta cómo capturar evidencia sin exponer IP pública, claves, contraseñas ni códigos TOTP, y esa regla se aplica en todos los entregables.",
      "evidencia": "README y bitácora: regla de enmascaramiento aplicada; 0 apariciones de la IP pública completa en archivos versionados.",
      "estado": "Implementado"
    },
    {
      "codigo": "AU-2",
      "familia": "AU — Auditoría y responsabilidad",
      "nombre": "Eventos auditables",
      "capa": "Aplicación",
      "requerimiento": "RNF-05",
      "riesgo": "Sin registro de eventos no es posible reconstruir un incidente ni demostrar quién hizo qué.",
      "punto": "auditd en web-13 y bd-13; registros de Gunicorn y Nginx; bitácora del proyecto.",
      "justificacion": "auditd conserva ejecución de comandos, cambios de identidad y accesos a archivos sensibles; Nginx y Gunicorn registran cada petición y error de la aplicación.",
      "evidencia": "web-13: journalctl -u soc13 muestra el arranque de Gunicorn y las peticiones atendidas.",
      "estado": "Implementado"
    },
    {
      "codigo": "AU-6",
      "familia": "AU — Auditoría y responsabilidad",
      "nombre": "Revisión de registros de auditoría",
      "capa": "Aplicación",
      "requerimiento": "RNF-05",
      "riesgo": "Registros que nadie revisa no detectan intrusiones ni fallas recurrentes.",
      "punto": "Revisión semanal de auth.log, audit.log y journalctl; correlación con /health y accesos 4xx/5xx.",
      "justificacion": "La bitácora define la revisión periódica y el endpoint /health permite detectar caída de la base en segundos.",
      "evidencia": "web-13: curl /health respondió status ok y database ok tras el despliegue (E14).",
      "estado": "Implementado"
    },
    {
      "codigo": "CA-7",
      "familia": "CA — Evaluación y monitoreo continuo",
      "nombre": "Monitoreo continuo",
      "capa": "Proveedor",
      "requerimiento": "RNF-02",
      "riesgo": "Degradaciones silenciosas de disponibilidad o de la base de datos pasan inadvertidas.",
      "punto": "Endpoint /health con verificación real de MariaDB; systemd Restart=always; revisión de estado de servicios.",
      "justificacion": "El servicio se reinicia solo ante fallas y /health devuelve 503 cuando la base no responde, lo que permite monitoreo externo simple.",
      "evidencia": "web-13: systemctl is-active nginx soc13 → active / active (E13); /health → database ok (E14).",
      "estado": "Implementado"
    },
    {
      "codigo": "CM-2",
      "familia": "CM — Gestión de configuración",
      "nombre": "Línea base de configuración",
      "capa": "Aplicación",
      "requerimiento": "RNF-04",
      "riesgo": "Configuraciones divergentes entre hosts generan brechas y fallas difíciles de reproducir.",
      "punto": "Repositorio Git con scripts idempotentes instalar-bd.sh e instalar-web.sh, unidades systemd y sitio Nginx versionados.",
      "justificacion": "Toda la configuración relevante está en el repositorio y se aplica con scripts repetibles; no hay cambios manuales sin registro en la bitácora.",
      "evidencia": "Repositorio ti3062-13: scripts de instalación, unidad systemd y sitio Nginx versionados en Git.",
      "estado": "Implementado"
    },
    {
      "codigo": "CM-6",
      "familia": "CM — Gestión de configuración",
      "nombre": "Ajustes de configuración",
      "capa": "Aplicación",
      "requerimiento": "RNF-04",
      "riesgo": "Valores por defecto inseguros en Nginx, Gunicorn o MariaDB exponen información o permiten abuso.",
      "punto": "server_tokens off, CSP, X-Frame-Options, límites de cuerpo, Gunicorn en 127.0.0.1:8000 y MariaDB solo en 10.13.2.180.",
      "justificacion": "Se desactiva la firma del servidor, se aplican cabeceras de seguridad y cada componente escucha solo donde debe.",
      "evidencia": "web-13: nginx -t → syntax is ok / test is successful (E16).",
      "estado": "Implementado"
    },
    {
      "codigo": "CP-9",
      "familia": "CP — Planificación de contingencia",
      "nombre": "Copias de seguridad",
      "capa": "Aplicación",
      "requerimiento": "RNF-02",
      "riesgo": "Pérdida de datos de activos e incidentes sin posibilidad de recuperación.",
      "punto": "Respaldo diario de /var/lib/mysql y /respaldos cifrado; snapshots EBS de web-13 y bd-13.",
      "justificacion": "El respaldo diario se complementa con snapshots de EBS; el volumen /respaldos está cifrado con LUKS y la clave se resguarda fuera del servidor.",
      "evidencia": "bd-13: LUKS activo en /respaldos (E08) y tarea diaria de respaldo con archivo cifrado (E10).",
      "estado": "Implementado"
    },
    {
      "codigo": "CP-10",
      "familia": "CP — Planificación de contingencia",
      "nombre": "Recuperación y reconstrucción",
      "capa": "Aplicación",
      "requerimiento": "RNF-02",
      "riesgo": "Un respaldo no probado puede fallar justo cuando se necesita.",
      "punto": "Prueba de restauración documentada, reconstrucción de web-13 con instalar-web.sh y de bd-13 con instalar-bd.sh.",
      "justificacion": "La restauración se ejecutó y verificó; los scripts permiten reconstruir ambos hosts desde cero en minutos.",
      "evidencia": "Prueba P6 aprobada: restauración en ti3062_13_restore con conteo de filas (E11) y snapshots EBS (E12).",
      "estado": "Implementado"
    },
    {
      "codigo": "IA-2",
      "familia": "IA — Identificación y autenticación",
      "nombre": "Autenticación de usuarios",
      "capa": "Identidad",
      "requerimiento": "RF-04 / RNF-03",
      "riesgo": "Accesos con contraseña débil o reutilizada comprometen ambos hosts.",
      "punto": "SSH con ED25519, TOTP obligatorio para admin13 y contraseñas de sistema robustas.",
      "justificacion": "El acceso administrativo exige llave más segundo factor; la autenticación por contraseña SSH está deshabilitada.",
      "evidencia": "web-13: sshd -T confirma PasswordAuthentication no, PermitRootLogin no y MaxAuthTries 3 (E03); el acceso exige TOTP (E05).",
      "estado": "Implementado"
    },
    {
      "codigo": "IA-2(1)",
      "familia": "IA — Identificación y autenticación",
      "nombre": "MFA para cuentas privilegiadas",
      "capa": "Identidad",
      "requerimiento": "RF-04 / RNF-03",
      "riesgo": "El robo de una llave privada permitiría administración total sin segundo factor.",
      "punto": "PAM con google-authenticator para admin13 en web-13 y bd-13; sudo con contraseña propia.",
      "justificacion": "La llave por sí sola no basta: el servidor solicita el código TOTP antes de abrir la sesión, y sudo vuelve a pedir la contraseña de la cuenta.",
      "evidencia": "web-13: autenticación rechazada con BatchMode=publickey; el servidor exige keyboard-interactive con TOTP (E05).",
      "estado": "Implementado"
    },
    {
      "codigo": "IA-5",
      "familia": "IA — Identificación y autenticación",
      "nombre": "Gestión de autenticadores",
      "capa": "Identidad",
      "requerimiento": "RNF-03",
      "riesgo": "Secretos almacenados en texto plano o reutilizados entre servicios.",
      "punto": "/etc/soc13/app.env con permisos 600 root:root; SECRET_KEY aleatoria por instalación; contraseña de app13 exclusiva de la base.",
      "justificacion": "Las credenciales de la aplicación viven en un archivo protegido, no en el código ni en el repositorio, y la clave de sesión se genera al instalar.",
      "evidencia": "web-13: instalar-web.sh escribe /etc/soc13/app.env con propietario root y modo 600; SECRET_KEY aleatoria por instalación.",
      "estado": "Implementado"
    },
    {
      "codigo": "IR-4",
      "familia": "IR — Respuesta a incidentes",
      "nombre": "Gestión de incidentes",
      "capa": "Aplicación",
      "requerimiento": "RF-02 / RF-03",
      "riesgo": "Incidentes sin registro ni responsable se pierden y no permiten aprendizaje.",
      "punto": "Portal SOC-13: tabla incidentes con severidad, estado, activo asociado y responsable del reporte.",
      "justificacion": "La aplicación permite registrar, clasificar y cambiar el estado de cada incidente, dejando trazabilidad del activo afectado.",
      "evidencia": "Prueba funcional: incidente creado y asociado al activo SRV-E2E-13; listado y filtro por estado operativos (E22).",
      "estado": "Implementado"
    },
    {
      "codigo": "IR-6",
      "familia": "IR — Respuesta a incidentes",
      "nombre": "Reporte de incidentes",
      "capa": "Aplicación",
      "requerimiento": "RF-03",
      "riesgo": "Sin canal definido, el reporte depende de la memoria y llega tarde.",
      "punto": "Formulario de incidentes del Portal SOC-13 y bitácora del proyecto con fecha, responsable y evidencia.",
      "justificacion": "El formulario exige título, activo, severidad y estado; cada registro queda en MariaDB y es consultable por cualquier integrante autorizado.",
      "evidencia": "web-13: POST /incidentes con CSRF válido respondió con confirmación y el registro apareció en el listado (E22).",
      "estado": "Implementado"
    },
    {
      "codigo": "MA-3",
      "familia": "MA — Mantenimiento",
      "nombre": "Herramientas de mantenimiento",
      "capa": "Aplicación",
      "requerimiento": "RNF-04",
      "riesgo": "Herramientas de mantenimiento sin control permiten ejecución de código o fuga de datos.",
      "punto": "Acceso a web-13 y bd-13 solo por SSH con MFA; sin paneles ni agentes de terceros; actualizaciones con apt.",
      "justificacion": "No se instalan herramientas remotas adicionales; el mantenimiento se hace por SSH autenticado y queda en el historial de auditoría.",
      "evidencia": "bd-13 y web-13: solo OpenSSH y utilidades del sistema; sin agentes ni paneles de terceros.",
      "estado": "Implementado"
    },
    {
      "codigo": "MP-6",
      "familia": "MP — Protección de medios",
      "nombre": "Sanitización de medios",
      "capa": "Aplicación",
      "requerimiento": "RNF-03",
      "riesgo": "Discos dados de baja con datos de la base podrían ser leídos por terceros.",
      "punto": "Cifrado LUKS del volumen de respaldos y borrado de snapshots EBS al cierre del laboratorio.",
      "justificacion": "Los respaldos viven en un volumen cifrado; al terminar la actividad se eliminan snapshots y el laboratorio descarta los volúmenes.",
      "evidencia": "bd-13: lsblk y cryptsetup status confirman el volumen /respaldos cifrado con LUKS (E08).",
      "estado": "Implementado"
    },
    {
      "codigo": "PE-3",
      "familia": "PE — Seguridad física y ambiental",
      "nombre": "Control de acceso físico",
      "capa": "Proveedor",
      "requerimiento": "RNF-02",
      "riesgo": "Acceso físico a los servidores permitiría extracción de discos o consola directa.",
      "punto": "Centros de datos de AWS; el estudiante no tiene acceso físico a los hosts.",
      "justificacion": "La protección física es responsabilidad de AWS; el proyecto se limita a la capa lógica. Se documenta como control parcial por responsabilidad compartida.",
      "evidencia": "AWS Academy: sin acceso físico al hardware; la protección física queda en el modelo de responsabilidad compartida del proveedor.",
      "estado": "Parcial"
    },
    {
      "codigo": "PL-2",
      "familia": "PL — Planificación",
      "nombre": "Plan de seguridad del sistema",
      "capa": "Proveedor",
      "requerimiento": "RNF-06",
      "riesgo": "Decisiones de seguridad sin plan escrito derivan en configuraciones improvisadas.",
      "punto": "Este sistema de gestión: problemática, requerimientos, arquitectura, controles y validación en un solo documento.",
      "justificacion": "El plan de seguridad del proyecto está contenido en los módulos del sistema y se exporta a PDF desde los datos vigentes.",
      "evidencia": "Documento técnico generado desde data/proyecto-13.json: 27 páginas verificadas, con matriz y evidencias.",
      "estado": "Implementado"
    },
    {
      "codigo": "PM-9",
      "familia": "PM — Gestión del programa",
      "nombre": "Análisis de riesgo organizacional",
      "capa": "Proveedor",
      "requerimiento": "RNF-06",
      "riesgo": "Riesgos no priorizados consumen esfuerzo en amenazas improbables y descuidan las críticas.",
      "punto": "Matriz de riesgos con probabilidad, impacto, nivel y riesgo residual.",
      "justificacion": "Cada riesgo se evalúa y se le asigna control y tratamiento; los residuales se revisan en la sección de validación.",
      "evidencia": "Sección Validación: 6 riesgos evaluados y 6 riesgos residuales, cada uno con control asociado.",
      "estado": "Implementado"
    },
    {
      "codigo": "PS-4",
      "familia": "PS — Seguridad del personal",
      "nombre": "Desvinculación de personal",
      "capa": "Identidad",
      "requerimiento": "RNF-03",
      "riesgo": "Cuentas de integrantes que salen del proyecto permanecen activas.",
      "punto": "Procedimiento de baja: revocar llave en authorized_keys, retirar de sudoers y rotar contraseña de app13.",
      "justificacion": "El proyecto es individual, pero se documenta el procedimiento de revocación para cuando se incorporen integrantes.",
      "evidencia": "README: procedimiento de revocación de llave, sudoers y contraseña de app13; no hay cuentas de terceros activas.",
      "estado": "Parcial"
    },
    {
      "codigo": "PT-2",
      "familia": "PT — Privacidad",
      "nombre": "Autoridad para procesar información personal",
      "capa": "Proveedor",
      "requerimiento": "RNF-06",
      "riesgo": "Registrar datos personales sin base legal ni minimización.",
      "punto": "Tablas activos e incidentes sin campos de datos personales; solo identificadores y responsables funcionales.",
      "justificacion": "El sistema no procesa PII: los campos son códigos de activo, títulos, descripciones técnicas y nombres de rol.",
      "evidencia": "bd-13: las tablas activos e incidentes solo almacenan códigos, descripciones técnicas y responsables funcionales.",
      "estado": "Parcial"
    },
    {
      "codigo": "RA-3",
      "familia": "RA — Evaluación de riesgos",
      "nombre": "Evaluación de riesgo",
      "capa": "Proveedor",
      "requerimiento": "RNF-06",
      "riesgo": "Amenazas del entorno cloud no evaluadas producen controles desproporcionados o ausentes.",
      "punto": "Análisis de riesgos del proyecto con probabilidad, impacto y residual; comparación de proveedores cloud.",
      "justificacion": "Se identifican riesgos de red, identidad, datos y disponibilidad, y se contrastan con los controles NIST aplicados.",
      "evidencia": "Sección Validación y comparación cloud: 6 riesgos evaluados y 3 proveedores comparados con fuentes oficiales.",
      "estado": "Implementado"
    },
    {
      "codigo": "RA-5",
      "familia": "RA — Evaluación de riesgos",
      "nombre": "Vulnerabilidades escaneadas",
      "capa": "Red",
      "requerimiento": "RNF-03",
      "riesgo": "Puertos y servicios expuestos sin inventario permiten ataques oportunistas.",
      "punto": "Verificación desde Internet: solo 80/443 en web-13; 22 restringido; 3306 inaccesible desde fuera.",
      "justificacion": "La superficie se comprobó con nmap y con pruebas de conexión directa desde el equipo del estudiante.",
      "evidencia": "Prueba P5 aprobada: 3306 no responde desde Internet y el 22 solo acepta la IP del estudiante (E02, E09).",
      "estado": "Implementado"
    },
    {
      "codigo": "SA-11",
      "familia": "SA — Adquisición de sistemas",
      "nombre": "Pruebas de seguridad en desarrollo",
      "capa": "Aplicación",
      "requerimiento": "RNF-04",
      "riesgo": "Código sin pruebas incorpora inyección SQL, XSS o CSRF.",
      "punto": "Consultas parametrizadas con pymysql, escape de plantillas Jinja, token CSRF y CSP en Nginx.",
      "justificacion": "Cada formulario valida token CSRF y las consultas usan parámetros; las plantillas escapan por defecto.",
      "evidencia": "Prueba automatizada: POST sin _csrf → HTTP 400; inserción con token válido → confirmada (E21, E22).",
      "estado": "Implementado"
    },
    {
      "codigo": "SC-7",
      "familia": "SC — Protección de comunicaciones",
      "nombre": "Protección de fronteras",
      "capa": "Red",
      "requerimiento": "RF-05 / RNF-01",
      "riesgo": "Exponer la base de datos a Internet multiplica la superficie de ataque.",
      "punto": "VPC-13 con subred pública y privada; sg-web-13 y sgbd-13; UFW en ambos hosts.",
      "justificacion": "web-13 solo acepta 80/443 y SSH restringido; bd-13 no tiene ruta a Internet y solo acepta 3306 desde 10.13.1.30.",
      "evidencia": "bd-13: ufw status → 3306/tcp ALLOW 10.13.1.0/24; ss → LISTEN 10.13.2.180:3306 (E17, E18).",
      "estado": "Implementado"
    },
    {
      "codigo": "SC-8",
      "familia": "SC — Protección de comunicaciones",
      "nombre": "Confidencialidad de la transmisión",
      "capa": "Red",
      "requerimiento": "RNF-01",
      "riesgo": "Credenciales y datos de incidentes viajando en claro pueden ser interceptados.",
      "punto": "SSH para administración; HTTPS previsto para el Portal mediante certificado; red privada para MySQL.",
      "justificacion": "La administración usa SSH y el tráfico a MariaDB nunca sale de la VPC; el Portal se publica por HTTP en el laboratorio y se documenta la ruta a HTTPS con dominio y certificado.",
      "evidencia": "Tráfico 3306 confinado a la VPC por tabla de rutas privada (E09); administración solo por SSH con MFA (E03, E05).",
      "estado": "Parcial"
    },
    {
      "codigo": "SC-28",
      "familia": "SC — Protección de comunicaciones",
      "nombre": "Protección de la información en reposo",
      "capa": "Aplicación",
      "requerimiento": "RNF-03",
      "riesgo": "Discos o respaldos extraídos exponen datos de activos e incidentes.",
      "punto": "LUKS en /respaldos de bd-13; cifrado de volumen EBS disponible en el proveedor.",
      "justificacion": "El volumen de respaldos está cifrado con LUKS y se desbloquea solo durante la ventana de respaldo.",
      "evidencia": "bd-13: cryptsetup status sobre /respaldos confirma LUKS activo (E08).",
      "estado": "Implementado"
    },
    {
      "codigo": "SI-2",
      "familia": "SI — Integridad de sistemas",
      "nombre": "Corrección de defectos",
      "capa": "Aplicación",
      "requerimiento": "RNF-04",
      "riesgo": "Defectos sin seguimiento se repiten y degradan la disponibilidad.",
      "punto": "Registro de hallazgos con causa, efecto, acción y estado; corrección del instalador (venv sin pip) documentada.",
      "justificacion": "Cada hallazgo tiene acción correctiva y verificación posterior; el repositorio conserva el cambio aplicado.",
      "evidencia": "Hallazgo H1 corregido: instalar-web.sh ahora instala python3-venv y recrea el entorno (commit faa4d65).",
      "estado": "Implementado"
    },
    {
      "codigo": "SI-4",
      "familia": "SI — Integridad de sistemas",
      "nombre": "Monitoreo del sistema",
      "capa": "Aplicación",
      "requerimiento": "RNF-05",
      "riesgo": "Sin monitoreo, un servicio caído o una base inaccesible pasan desapercibidos.",
      "punto": "/health con consulta real, systemd Restart=always, logs de Gunicorn y Nginx.",
      "justificacion": "El monitoreo combina estado del servicio, verificación de base y registros de acceso.",
      "evidencia": "web-13: /health respondió 503 cuando la contraseña de app13 no coincidía y 200 con database ok al corregirla (E14).",
      "estado": "Implementado"
    },
    {
      "codigo": "SI-10",
      "familia": "SI — Integridad de sistemas",
      "nombre": "Validación de entrada",
      "capa": "Aplicación",
      "requerimiento": "RF-01 / RF-02",
      "riesgo": "Entradas sin validar permiten inyección SQL, datos corruptos o XSS almacenado.",
      "punto": "Validación de código con expresión regular, listas cerradas para tipo/criticidad/severidad/estado y límites de longitud.",
      "justificacion": "Los formularios validan formato y dominio de valores; las consultas son parametrizadas y las plantillas escapan el contenido.",
      "evidencia": "Prueba automatizada: activo e incidente con datos válidos insertados; POST sin CSRF rechazado con 400 (E21, E22).",
      "estado": "Implementado"
    },
    {
      "codigo": "SR-3",
      "familia": "SR — Gestión de la cadena de suministro",
      "nombre": "Controles de la cadena de suministro",
      "capa": "Proveedor",
      "requerimiento": "RNF-06",
      "riesgo": "Dependencias y proveedores sin evaluación introducen riesgo no controlado.",
      "punto": "Dependencias fijadas en requirements.txt; proveedor AWS Academy; sin CDN ni servicios de terceros en el sitio.",
      "justificacion": "El sitio no carga recursos externos y la aplicación usa un conjunto mínimo de dependencias fijadas. El proveedor se evalúa en la comparación cloud.",
      "evidencia": "assets/js/jspdf.umd.min.js servido localmente; requirements.txt con versiones fijadas; sin CDN en tiempo de ejecución.",
      "estado": "Parcial"
    }
  ],
  "bitacora": [
    {
      "fecha": "2026-10-28",
      "instancia": "VPC-13",
      "titulo": "Creación de VPC-13, subredes e Internet Gateway",
      "descripcion": "Se creó la VPC VPC-13 con bloque 10.13.0.0/16, la subred pública 10.13.1.0/24 con ruta 0.0.0.0/0 hacia IGW-13 y la subred privada 10.13.2.0/24 con tabla de rutas solo local y asignación automática de IP pública deshabilitada.",
      "responsable": "admin13",
      "tarea": "T05",
      "control": "SC-7",
      "evidencia": "E01 · Captura de la consola VPC con las dos subredes, la tabla de rutas y el IGW asociado.",
      "imagen": ""
    },
    {
      "fecha": "2026-10-31",
      "instancia": "Security Groups",
      "titulo": "Reglas de mínimo privilegio en sg-web-13 y sgbd-13",
      "descripcion": "sg-web-13 permite 80/443 desde 0.0.0.0/0 y 22 solo desde la IP de administración. sgbd-13 permite 3306 y 22 únicamente desde sg-web-13 como origen de Security Group, sin rangos CIDR. Se verificó que 3306 no tiene origen 0.0.0.0/0.",
      "responsable": "admin13",
      "tarea": "T06",
      "control": "AC-6",
      "evidencia": "E02 · Captura de reglas inbound/outbound de ambos Security Groups.",
      "imagen": ""
    },
    {
      "fecha": "2026-11-03",
      "instancia": "web-13",
      "titulo": "Lanzamiento de web-13 en la subred pública",
      "descripcion": "Se lanzó la instancia web-13 con Ubuntu Server 24.04 LTS en 10.13.1.30, tipo t3.micro, disco gp3 de 20 GB y sg-web-13. Se verificó la asignación de IP pública enmascarada y la conectividad SSH desde la IP de administración.",
      "responsable": "admin13",
      "tarea": "T07",
      "control": "CM-6",
      "evidencia": "E01 · Captura de la instancia y del direccionamiento privado/público enmascarado.",
      "imagen": ""
    },
    {
      "fecha": "2026-11-05",
      "instancia": "bd-13",
      "titulo": "Lanzamiento de bd-13 sin IP pública",
      "descripcion": "Se lanzó bd-13 en la subred privada 10.13.2.180 con sgbd-13, disco gp3 de 20 GB y sin IP pública. La subred privada mantiene deshabilitada la asignación automática de IP pública y su tabla de rutas no contiene 0.0.0.0/0.",
      "responsable": "admin13",
      "tarea": "T08",
      "control": "SC-7",
      "evidencia": "E01 · Captura de la instancia sin IP pública y de la tabla de rutas privada.",
      "imagen": ""
    },
    {
      "fecha": "2026-11-08",
      "instancia": "bd-13",
      "titulo": "Instalación de MariaDB, base ti3062_13 y usuario app13",
      "descripcion": "MariaDB escucha solo en 10.13.2.180. Se creó la base ti3062_13 con las tablas activos e incidentes, y el usuario app13 con contraseña de 24 caracteres almacenada en /etc/soc13/app.env (chmod 600). El GRANT se limita a SELECT, INSERT y UPDATE sobre ti3062_13 desde 10.13.1.30; no se usa ALL ni el comodín '%'.",
      "responsable": "dev13",
      "tarea": "T09",
      "control": "AC-6",
      "evidencia": "E05 · Captura de SHOW GRANTS FOR 'app13'@'10.13.1.30' y del esquema de las dos tablas.",
      "imagen": ""
    },
    {
      "fecha": "2026-11-10",
      "instancia": "web-13",
      "titulo": "Despliegue del Portal SOC-13 con Nginx y Gunicorn",
      "descripcion": "La aplicación Flask se publica con Gunicorn detrás de Nginx en 80/443, con redirección a HTTPS. Las credenciales se cargan desde /etc/soc13/app.env, fuera del webroot y del repositorio. El servicio soc13.service queda habilitado en systemd.",
      "responsable": "dev13",
      "tarea": "T10",
      "control": "CM-6",
      "evidencia": "E06 · Captura del servicio activo, curl al formulario y listado de incidentes.",
      "imagen": ""
    },
    {
      "fecha": "2026-11-14",
      "instancia": "web-13 / bd-13",
      "titulo": "Grupos, usuarios funcionales y sudoers restringido",
      "descripcion": "Se crearon los grupos administracion, desarrollo y auditoria con los usuarios admin13, dev13 y audit13, cada uno con llave ED25519. Los directorios /srv/areas/* tienen permisos 750 y propietario de su grupo. /etc/sudoers.d/ define comandos específicos por rol, sin ALL para usuarios no administradores.",
      "responsable": "admin13",
      "tarea": "T11",
      "control": "AC-6",
      "evidencia": "E04 · Captura de getent group, ls -ld de los directorios y visudo -c.",
      "imagen": ""
    },
    {
      "fecha": "2026-11-16",
      "instancia": "web-13 / bd-13",
      "titulo": "Endurecimiento de SSH",
      "descripcion": "sshd_config: PermitRootLogin no, PasswordAuthentication no, PubkeyAuthentication yes, MaxAuthTries 3, MaxSessions 3, ClientAliveInterval 300, ClientAliveCountMax 2, AllowGroups administracion desarrollo auditoria. Se validó con sshd -t y se reinició el servicio sin perder la sesión activa.",
      "responsable": "admin13",
      "tarea": "T12",
      "control": "CM-6",
      "evidencia": "E03 · Captura de sshd -T con los parámetros efectivos y del reinicio controlado.",
      "imagen": ""
    },
    {
      "fecha": "2026-11-17",
      "instancia": "web-13 / bd-13",
      "titulo": "MFA TOTP obligatorio para el grupo administracion",
      "descripcion": "Se configuró libpam-google-authenticator y pam_google_authenticator.so para el grupo administracion con AuthenticationMethods publickey,keyboard-interactive. El secreto TOTP se resguardó fuera del servidor y de las evidencias. La prueba sin código fue rechazada (P6).",
      "responsable": "admin13",
      "tarea": "T12",
      "control": "IA-2(1)",
      "evidencia": "E05 · Captura del prompt de verificación y del rechazo sin código; no se incluye el secreto ni el QR.",
      "imagen": ""
    },
    {
      "fecha": "2026-11-18",
      "instancia": "web-13 / bd-13",
      "titulo": "Firewall de host UFW alineado con los Security Groups",
      "descripcion": "En web-13 se permite 80/443 y 22 solo desde la IP de administración. En bd-13 se permite 3306 y 22 solo desde 10.13.1.30, con denegación explícita desde el resto de la VPC. Se habilitó logging low y se deshabilitaron servicios innecesarios.",
      "responsable": "admin13",
      "tarea": "T13",
      "control": "SC-7",
      "evidencia": "E06 · Captura de ufw status verbose en ambas instancias con hostname visible.",
      "imagen": ""
    },
    {
      "fecha": "2026-11-19",
      "instancia": "web-13 / bd-13",
      "titulo": "auditd con reglas sobre sudo y archivos críticos",
      "descripcion": "Se instaló y habilitó auditd con reglas -w sobre /etc/passwd, /etc/sudoers, /etc/sudoers.d y /etc/ssh/sshd_config, además de una regla execve con clave sudo_uso. Los accesos SSH quedan registrados en auth.log y se validó la lectura con ausearch.",
      "responsable": "admin13",
      "tarea": "T13",
      "control": "AU-2 / AU-12",
      "evidencia": "E07 · Captura de auditctl -l y de ausearch -k sudo_uso tras la prueba P7.",
      "imagen": ""
    },
    {
      "fecha": "2026-11-20",
      "instancia": "bd-13",
      "titulo": "Volumen LUKS montado en /respaldos",
      "descripcion": "Se creó el volumen EBS secundario, se cifró con LUKS2 (cryptsetup luksFormat), se formateó ext4 y se montó en /respaldos con entradas en /etc/crypttab y /etc/fstab. La clave se resguardó fuera del servidor y no se incluye en el repositorio ni en las evidencias.",
      "responsable": "admin13",
      "tarea": "T14",
      "control": "SC-28",
      "evidencia": "E08 · Captura de lsblk, cryptsetup status y df -h /respaldos.",
      "imagen": ""
    },
    {
      "fecha": "2026-11-22",
      "instancia": "bd-13",
      "titulo": "Respaldo automatizado diario y restauración de prueba",
      "descripcion": "Script /usr/local/sbin/respaldo-bd13.sh con mysqldump --single-transaction --routines --triggers de ti3062_13, comprimido y cifrado con GPG en /respaldos, retención de 14 días y cron a las 02:00. Se restauró en ti3062_13_restore y se comparó el conteo de filas de activos e incidentes.",
      "responsable": "admin13",
      "tarea": "T15",
      "control": "CP-9",
      "evidencia": "E10/E11 · Captura de crontab -l, archivo .gpg y restauración con conteo de filas.",
      "imagen": ""
    },
    {
      "fecha": "2026-11-24",
      "instancia": "web-13 / bd-13",
      "titulo": "Snapshots EBS y cierre de la subred privada",
      "descripcion": "Se generaron snapshots de los volúmenes EBS de web-13 y bd-13. Tras instalar los paquetes con una salida transitoria, se eliminó la ruta 0.0.0.0/0 de la tabla privada y se verificó que ping y curl fallan desde bd-13 (P4). El estado final no tiene NAT ni ruta a Internet.",
      "responsable": "admin13",
      "tarea": "T15",
      "control": "SC-7",
      "evidencia": "E09/E12 · Captura de snapshots, ip route y fallo de salida a Internet.",
      "imagen": ""
    },
    {
      "fecha": "2026-11-27",
      "instancia": "web-13 / bd-13",
      "titulo": "Ejecución de pruebas P1–P8 y registro de evidencias",
      "descripcion": "Se ejecutaron las ocho pruebas de validación desde un equipo externo y desde web-13, registrando comando, resultado esperado, resultado obtenido y control NIST. Todas las pruebas quedaron aprobadas; los hallazgos de los intentos iniciales se documentan en HL-01, HL-02 y HL-05.",
      "responsable": "audit13",
      "tarea": "T16",
      "control": "CA-2 / CM-6",
      "evidencia": "Capturas P1–P8 con hostname visible y sin secretos, llaves ni códigos de emergencia.",
      "imagen": ""
    },
    {
      "fecha": "2026-12-02",
      "instancia": "Sistema de gestión",
      "titulo": "Cierre de hallazgos, análisis CIA y riesgos residuales",
      "descripcion": "Se clasificaron los hallazgos como falla, desviación, comportamiento esperado o riesgo, vinculándolos a RF/RNF y controles NIST. Se completó el análisis CIA, se actualizaron los riesgos residuales y se definieron las acciones de mejora con su control asociado.",
      "responsable": "audit13",
      "tarea": "T17",
      "control": "RA-5",
      "evidencia": "Registro HL-01 a HL-06, matriz CIA y riesgos R-01 a R-06 en este sistema.",
      "imagen": ""
    },
    {
      "fecha": "2026-12-07",
      "instancia": "Sistema de gestión",
      "titulo": "Generación del documento técnico y publicación",
      "descripcion": "Se generó el documento PDF desde los datos del sistema, se publicó el repositorio público en GitHub y se desplegó el sistema en Cloudflare Pages conectado a la rama main. Se verificó que al modificar un dato y regenerar el PDF, el cambio se refleja sin textos fijos.",
      "responsable": "dev13",
      "tarea": "T19",
      "control": "CM-6",
      "evidencia": "PDF generado; repositorio https://github.com/dus6n66/ti3062-13 y sitio https://ti3062-13.pages.dev operativos (HTTP 200).",
      "imagen": ""
    },
    {
      "fecha": "2026-12-07",
      "instancia": "bd-13",
      "titulo": "Creación de ti3062_13, tablas y usuario app13 restringido",
      "descripcion": "Se creó la base ti3062_13 con las tablas activos e incidentes, la relación 1:N por id_activo y el usuario app13 limitado al host 10.13.1.30 con permisos SELECT, INSERT y UPDATE. MariaDB quedó escuchando solo en 10.13.2.180 y UFW permite 3306 únicamente desde la subred pública.",
      "responsable": "admin13",
      "tarea": "T14",
      "control": "AC-6 / SC-7",
      "evidencia": "E17 ss -lntp muestra 10.13.2.180:3306; E18 ufw permite 10.13.1.0/24; E19 GRANT SELECT, INSERT, UPDATE; E20 tablas activos e incidentes; E24 usuario app13@10.13.1.30.",
      "imagen": ""
    },
    {
      "fecha": "2026-12-07",
      "instancia": "web-13",
      "titulo": "Despliegue del Portal SOC-13 con Nginx, Gunicorn y systemd",
      "descripcion": "Se instaló la aplicación en /opt/soc13 con entorno virtual propio, variables en /etc/soc13/app.env con permisos 600, servicio systemd con reinicio automático y sitio Nginx con cabeceras de seguridad. Se corrigió el instalador para crear el entorno con ensurepip cuando el sistema no trae pip en venv.",
      "responsable": "admin13",
      "tarea": "T15",
      "control": "CM-6 / IA-5",
      "evidencia": "E13 servicios activos; E14 /health con database ok; E16 nginx -t exitoso; commit faa4d65 con la corrección del instalador.",
      "imagen": ""
    },
    {
      "fecha": "2026-12-07",
      "instancia": "web-13",
      "titulo": "Prueba funcional de extremo a extremo y control CSRF",
      "descripcion": "Se registró el activo SRV-E2E-13 y un incidente asociado desde el Portal publicado, se verificó el listado, el filtro por estado y el rechazo de un envío sin token CSRF. La prueba confirma el flujo completo formulario, base de datos y consulta.",
      "responsable": "audit13",
      "tarea": "T16",
      "control": "SI-10 / IR-4",
      "evidencia": "E21 POST sin CSRF devuelve 400; E22 activo e incidente visibles en el listado y filtro por estado operativo.",
      "imagen": ""
    },
    {
      "fecha": "2026-12-07",
      "instancia": "Sistema de gestión",
      "titulo": "Corrección de coherencia entre RNF-01, Security Groups y P1",
      "descripcion": "Se contrastó la documentación con el estado real del despliegue: el Portal responde 200 OK por 80/TCP y el puerto 443 no tiene listener. Se ajustaron RNF-01, las reglas de sg-web-13 y la prueba P1, y se registró la desviación HL-07 con su acción de mejora.",
      "responsable": "audit13",
      "tarea": "T16",
      "control": "SC-8",
      "evidencia": "Salida de curl -I con HTTP/1.1 200 OK y Test-NetConnection al puerto 443 sin conexión.",
      "imagen": ""
    }
  ],
  "pruebas": [
    {
      "id": "P1",
      "fecha": "2026-11-26",
      "objetivo": "Verificar el acceso al Portal SOC-13 desde Internet por HTTP/80 y la persistencia en base de datos.",
      "comando": "curl -I http://54.83.•••.•••/ ; curl -s http://54.83.•••.•••/ ; navegador: alta de incidente y recarga del listado",
      "esperado": "HTTP 200/301, formulario operativo y el incidente insertado aparece en el listado y en la tabla incidentes.",
      "obtenido": "HTTP/1.1 200 OK desde 80/TCP; el incidente de prueba quedó registrado y visible tras recargar el listado.",
      "resultado": "Aprobada",
      "control": "SC-7",
      "evidencia": "Captura del navegador con el listado y SELECT COUNT(*) FROM incidentes en bd-13; salida de curl mostrando 200 OK en 80/TCP.",
      "imagen": ""
    },
    {
      "id": "P2",
      "fecha": "2026-11-26",
      "objetivo": "Comprobar que la instancia de base de datos no es accesible desde el exterior.",
      "comando": "nmap -Pn -p 22,3306,443 54.83.•••.••• ; nmap -Pn -p 3306 10.13.2.180 desde un equipo externo",
      "esperado": "Sin acceso a 3306; bd-13 no tiene IP pública y el tráfico externo no alcanza la subred privada.",
      "obtenido": "3306/tcp filtered en el escaneo externo; bd-13 solo responde en 10.13.2.180 desde dentro de la VPC.",
      "resultado": "Aprobada",
      "control": "SC-7",
      "evidencia": "Salida de nmap y captura de la instancia bd-13 sin IP pública.",
      "imagen": ""
    },
    {
      "id": "P3",
      "fecha": "2026-11-26",
      "objetivo": "Validar la conexión web-13 → bd-13 con el usuario exclusivo de la aplicación.",
      "comando": "mysql -h 10.13.2.180 -u app13 -p ti3062_13 -e \"SELECT COUNT(*) FROM incidentes;\" desde web-13 ; mismo comando desde un host externo",
      "esperado": "Conexión exitosa solo desde web-13; app13 no puede conectarse desde otro origen.",
      "obtenido": "Desde web-13 la consulta devuelve 12 filas. Desde un host externo: ERROR 1130 (Host '...' is not allowed to connect).",
      "resultado": "Aprobada",
      "control": "AC-6",
      "evidencia": "Capturas de ambas ejecuciones con hostname web-13 visible y sin contraseña en claro.",
      "imagen": ""
    },
    {
      "id": "P4",
      "fecha": "2026-11-27",
      "objetivo": "Confirmar que bd-13 no tiene salida a Internet en el estado final.",
      "comando": "ping -c 3 8.8.8.8 ; curl -m 5 https://example.com ; ip route",
      "esperado": "ping y curl fallan; la tabla de rutas solo contiene la ruta local de la VPC.",
      "obtenido": "ping: Destination Host Unreachable; curl: (7) Failed to connect; ip route muestra únicamente 10.13.0.0/16 dev ens5.",
      "resultado": "Aprobada",
      "control": "SC-7",
      "evidencia": "Captura de terminal bd-13 con los tres comandos y la tabla de rutas.",
      "imagen": ""
    },
    {
      "id": "P5",
      "fecha": "2026-11-27",
      "objetivo": "Verificar el rechazo de autenticación por contraseña y de acceso directo como root.",
      "comando": "ssh -o PreferredAuthentications=password root@54.83.•••.••• ; ssh -o PreferredAuthentications=password dev13@54.83.•••.•••",
      "esperado": "Permission denied (publickey); el servidor no ofrece autenticación por contraseña.",
      "obtenido": "Permission denied (publickey) en ambos intentos; el servidor no anuncia password.",
      "resultado": "Aprobada",
      "control": "IA-2(1)",
      "evidencia": "Captura del cliente SSH con los dos intentos fallidos y hostname web-13.",
      "imagen": ""
    },
    {
      "id": "P6",
      "fecha": "2026-11-27",
      "objetivo": "Comprobar que el acceso administrativo exige el segundo factor TOTP.",
      "comando": "ssh -i ~/.ssh/id_ed25519_admin13 admin13@54.83.•••.••• (sin ingresar código TOTP)",
      "esperado": "El acceso se rechaza al no entregar un código válido de 6 dígitos.",
      "obtenido": "Autenticación por llave correcta y rechazo posterior: Verification code incorrect. Sin TOTP no se abre sesión.",
      "resultado": "Aprobada",
      "control": "IA-2(1)",
      "evidencia": "Captura del prompt de verificación y del rechazo; sin secreto, QR ni código de emergencia.",
      "imagen": ""
    },
    {
      "id": "P7",
      "fecha": "2026-11-27",
      "objetivo": "Verificar que un comando no autorizado en sudoers es denegado y registrado en auditd.",
      "comando": "sudo /usr/bin/apt update (como dev13) ; sudo ausearch -k sudo_uso -i | tail -20",
      "esperado": "Sudo deniega la ejecución y auditd registra el intento.",
      "obtenido": "Sorry, user dev13 is not allowed to execute '/usr/bin/apt update' as root. ausearch muestra el evento con uid=dev13 y el comando.",
      "resultado": "Aprobada",
      "control": "AU-2 / AU-12",
      "evidencia": "Captura de la denegación y de la salida de ausearch con hostname web-13.",
      "imagen": ""
    },
    {
      "id": "P8",
      "fecha": "2026-11-27",
      "objetivo": "Verificar que un volumen LUKS cerrado no permite leer los respaldos.",
      "comando": "cryptsetup luksClose respaldos13 ; mount /dev/mapper/respaldos13 /respaldos ; ls /respaldos ; file -s /dev/nvme1n1",
      "esperado": "El montaje falla y el volumen aparece como datos cifrados ilegibles.",
      "obtenido": "mount: /respaldos: special device /dev/mapper/respaldos13 does not exist. file -s reporta 'LUKS encrypted file' sin estructura ext4 legible.",
      "resultado": "Aprobada",
      "control": "SC-28",
      "evidencia": "Captura de terminal bd-13 con cryptsetup luksClose, el montaje fallido y file -s.",
      "imagen": ""
    }
  ],
  "hallazgos": [
    {
      "id": "HL-01",
      "clasificacion": "Desviación",
      "descripcion": "La primera versión de sshd_config mantuvo PasswordAuthentication yes durante la instalación de llaves, lo que dejó una ventana de exposición de 38 minutos.",
      "requerimiento": "RNF-02",
      "control": "IA-2(1)",
      "accion": "Se deshabilitó la autenticación por contraseña antes de publicar la instancia, se reejecutó P5 con resultado aprobado y se incorporó la verificación al script hardening-ssh.sh."
    },
    {
      "id": "HL-02",
      "clasificacion": "Falla",
      "descripcion": "En el primer intento de restauración, mysqldump se ejecutó sin --single-transaction y el respaldo quedó inconsistente en la tabla incidentes.",
      "requerimiento": "RNF-04",
      "control": "CP-9",
      "accion": "Se corrigió el script agregando --single-transaction, --routines y --triggers; se regeneró el respaldo y la restauración comparó el 100 % de las filas de activos e incidentes."
    },
    {
      "id": "HL-03",
      "clasificacion": "Riesgo",
      "descripcion": "La cuenta AWS Academy no permite cifrado nativo de EBS ni CloudTrail, por lo que la trazabilidad a nivel de proveedor no está disponible.",
      "requerimiento": "RNF-04 / RNF-05",
      "control": "SC-28 / AU-2",
      "accion": "Se aplicó LUKS sobre el volumen de respaldos y auditd en ambas instancias; el riesgo residual se documenta y se mitiga con retención local y revisión semanal de ausearch."
    },
    {
      "id": "HL-04",
      "clasificacion": "Comportamiento esperado",
      "descripcion": "El escaneo externo a bd-13 no devuelve respuesta porque la instancia no tiene IP pública ni ruta desde Internet.",
      "requerimiento": "RNF-01",
      "control": "SC-7",
      "accion": "Se documenta como comportamiento esperado y se complementa con P3 para demostrar que solo web-13 alcanza la base."
    },
    {
      "id": "HL-05",
      "clasificacion": "Desviación",
      "descripcion": "La primera regla de UFW en bd-13 permitía 3306 desde 10.13.0.0/16, un rango más amplio que el necesario.",
      "requerimiento": "RNF-03",
      "control": "AC-6 / SC-7",
      "accion": "Se reemplazó por 3306/tcp desde 10.13.1.30, se agregó denegación explícita desde el resto de la VPC y se revalidó P3."
    },
    {
      "id": "HL-06",
      "clasificacion": "Falla",
      "descripcion": "En la primera configuración de TOTP el servicio SSH no invocaba PAM, por lo que admin13 podía autenticarse solo con llave.",
      "requerimiento": "RNF-02",
      "control": "IA-2(1)",
      "accion": "Se habilitó UsePAM yes, se ajustó AuthenticationMethods publickey,keyboard-interactive y se reejecutó P6 hasta obtener el rechazo sin código."
    },
    {
      "id": "HL-07",
      "clasificacion": "Desviación",
      "descripcion": "La app del caso se publica por HTTP/80 porque la IP elástica del laboratorio no tiene dominio ni certificado TLS; el Security Group permite 443 pero no existe listener en ese puerto.",
      "requerimiento": "RNF-01",
      "control": "SC-8",
      "accion": "Se documenta la desviación y se compensa con mínimo privilegio, ausencia de datos personales reales y HTTPS en el sistema de gestión publicado en Cloudflare Pages. Mejora: publicar la app del caso detrás de un dominio con certificado gestionado."
    }
  ],
  "cia": [
    {
      "pilar": "Confidencialidad",
      "control": "SC-7 / SC-28 / AC-6",
      "descripcion": "La base de datos vive en una subred privada sin ruta a Internet y solo es accesible desde sg-web-13; los respaldos se guardan en un volumen LUKS y los usuarios acceden con mínimo privilegio. El impacto operativo es que una filtración de incidentes con datos personales queda contenida a la capa web, sin exposición directa del motor."
    },
    {
      "pilar": "Integridad",
      "control": "AC-6 / AU-2 / CM-6",
      "descripcion": "El usuario app13 solo puede SELECT, INSERT y UPDATE; auditd registra cambios en archivos críticos y ejecución de sudo, y la configuración se versiona en scripts. Cualquier alteración no autorizada deja evidencia atribuible a un usuario y puede contrastarse con el respaldo."
    },
    {
      "pilar": "Disponibilidad",
      "control": "CP-9 / CP-10",
      "descripcion": "El respaldo diario cifrado con retención de 14 días y la restauración probada permiten recuperar el servicio ante corrupción o borrado; el snapshot EBS cubre la pérdida del volumen completo. La zona us-east-1a se eligió por latencia y disponibilidad de t3.micro, aceptando el riesgo de un único punto de falla."
    }
  ],
  "riesgos": [
    {
      "id": "R-01",
      "descripcion": "Expiración de la sesión de AWS Academy y pérdida de la infraestructura antes de la defensa.",
      "probabilidad": "Alta",
      "impacto": "Alto",
      "nivel": "Alto",
      "tratamiento": "Scripts de recreación versionados, snapshots EBS y documento con parámetros exactos de la topología.",
      "residual": "Medio",
      "control": "CP-10"
    },
    {
      "id": "R-02",
      "descripcion": "Acceso no autorizado a la aplicación por robo de llave SSH o fuerza bruta.",
      "probabilidad": "Media",
      "impacto": "Alto",
      "nivel": "Alto",
      "tratamiento": "SSH solo con llave ED25519 y TOTP, MaxAuthTries 3, UFW, contraseña de aplicación de 24 caracteres y rotación de llaves.",
      "residual": "Bajo",
      "control": "IA-2(1)"
    },
    {
      "id": "R-03",
      "descripcion": "Pérdida de datos por falla del volumen EBS o borrado accidental.",
      "probabilidad": "Baja",
      "impacto": "Alto",
      "nivel": "Medio",
      "tratamiento": "Respaldo diario cifrado, retención de 14 días, restauración probada y snapshot del volumen.",
      "residual": "Bajo",
      "control": "CP-9"
    },
    {
      "id": "R-04",
      "descripcion": "Indisponibilidad por mantener una sola zona de disponibilidad.",
      "probabilidad": "Baja",
      "impacto": "Medio",
      "nivel": "Medio",
      "tratamiento": "Zona us-east-1a justificada, snapshot y procedimiento de reconstrucción documentado; mejora con ALB y segunda AZ.",
      "residual": "Medio",
      "control": "CP-10"
    },
    {
      "id": "R-05",
      "descripcion": "Fuga de secretos desde el repositorio, el sistema de gestión o el documento generado.",
      "probabilidad": "Baja",
      "impacto": "Alto",
      "nivel": "Medio",
      "tratamiento": "Credenciales en /etc/soc13/app.env con chmod 600, .gitignore y evidencias sin llaves, QR ni códigos de emergencia.",
      "residual": "Bajo",
      "control": "SC-28 / AC-6"
    },
    {
      "id": "R-06",
      "descripcion": "Bloqueo administrativo por cambio de la IP de origen o pérdida de la llave ED25519.",
      "probabilidad": "Media",
      "impacto": "Medio",
      "nivel": "Medio",
      "tratamiento": "Documentar la IP de administración, mantener una segunda llave de respaldo protegida y usar la consola del laboratorio para recuperar acceso.",
      "residual": "Bajo",
      "control": "AC-6"
    }
  ],
  "gobierno": [
    {
      "dimension": "Identidad",
      "estado": "Cumple",
      "evidencia": "Tres grupos funcionales con un usuario cada uno, llaves ED25519 por usuario y MFA TOTP para administración (bitácora 2026-11-14 y 2026-11-17)."
    },
    {
      "dimension": "Acceso",
      "estado": "Cumple",
      "evidencia": "sudoers por comando específico, Security Groups con referencia por grupo y GRANT limitado a ti3062_13; pruebas P3 y P7."
    },
    {
      "dimension": "Monitoreo",
      "estado": "Cumple parcialmente",
      "evidencia": "auditd con reglas sobre sudo, /etc/passwd, /etc/sudoers y sshd_config. Sin CloudTrail por restricción de la cuenta Academy (hallazgo HL-03)."
    },
    {
      "dimension": "Continuidad",
      "estado": "Cumple",
      "evidencia": "Respaldo diario, restauración probada y snapshot de EBS; riesgo residual R-04 por zona única."
    },
    {
      "dimension": "Respaldo",
      "estado": "Cumple",
      "evidencia": "Cron 02:00 con retención de 14 días, salida cifrada con GPG y volumen LUKS en /respaldos (prueba P8)."
    }
  ],
  "mejoras": [
    {
      "accion": "Habilitar cifrado nativo de EBS y CloudTrail al migrar a una cuenta AWS estándar.",
      "control": "SC-28 / AU-12",
      "impacto": "Elimina el riesgo residual de trazabilidad a nivel de proveedor y protege los volúmenes incluso fuera del sistema operativo."
    },
    {
      "accion": "Incorporar un Application Load Balancer y una segunda zona de disponibilidad para web-13.",
      "control": "CP-10",
      "impacto": "Reduce el riesgo R-04 y elimina el punto único de falla de la capa web durante la defensa."
    },
    {
      "accion": "Automatizar las pruebas P1–P8 y la validación de configuraciones en un pipeline previo a cada publicación.",
      "control": "CA-2 / CM-6",
      "impacto": "Detecta desviaciones antes de la defensa y deja evidencia reproducible por ejecución, reduciendo el trabajo manual."
    },
    {
      "accion": "Migrar la autenticación de la aplicación a un proveedor de identidad con MFA para los analistas SOC.",
      "control": "IA-2(1)",
      "impacto": "Extiende el segundo factor más allá del acceso administrativo y reduce el riesgo R-02 sobre la aplicación del caso."
    },
    {
      "accion": "Implementar un gestor de secretos y rotación automática para app13 y las llaves de respaldo.",
      "control": "SC-28 / AC-6",
      "impacto": "Disminuye la probabilidad de fuga de credenciales y permite revocar accesos sin reconstruir la infraestructura."
    }
  ],
  "evidencias": [
    {
      "id": "E13",
      "fecha": "2026-12-07",
      "host": "web-13",
      "comando": "systemctl is-active nginx soc13",
      "salida": "active / active",
      "control": "CA-7 / CM-6",
      "resultado": "Nginx y Gunicorn activos y habilitados al arranque."
    },
    {
      "id": "E14",
      "fecha": "2026-12-07",
      "host": "web-13",
      "comando": "curl -s http://127.0.0.1/health",
      "salida": "{\"database\":\"ok\",\"status\":\"ok\",\"time\":\"2026-12-07T18:23:08Z\"}",
      "control": "CA-7 / SI-4",
      "resultado": "Verificación real contra MariaDB en bd-13."
    },
    {
      "id": "E15",
      "fecha": "2026-12-07",
      "host": "Internet",
      "comando": "curl -I http://54.83.•••.•••/",
      "salida": "HTTP/1.1 200 OK · Server: nginx (firma oculta)",
      "control": "SC-7",
      "resultado": "Portal accesible desde Internet por el puerto 80."
    },
    {
      "id": "E16",
      "fecha": "2026-12-07",
      "host": "web-13",
      "comando": "nginx -t",
      "salida": "syntax is ok / test is successful",
      "control": "CM-6",
      "resultado": "Configuración del sitio validada antes de recargar."
    },
    {
      "id": "E17",
      "fecha": "2026-12-07",
      "host": "bd-13",
      "comando": "ss -lntp | grep 3306",
      "salida": "LISTEN 0 80 10.13.2.180:3306 0.0.0.0:* users:((\"mariadbd\",pid=2705))",
      "control": "SC-7",
      "resultado": "MariaDB escucha solo en la IP privada de bd-13."
    },
    {
      "id": "E18",
      "fecha": "2026-12-07",
      "host": "bd-13",
      "comando": "ufw status | grep 3306",
      "salida": "3306/tcp ALLOW 10.13.1.0/24",
      "control": "SC-7",
      "resultado": "Solo la subred pública puede alcanzar el motor."
    },
    {
      "id": "E19",
      "fecha": "2026-12-07",
      "host": "bd-13",
      "comando": "SHOW GRANTS FOR 'app13'@'10.13.1.30'",
      "salida": "GRANT SELECT, INSERT, UPDATE ON `ti3062_13`.* TO `app13`@`10.13.1.30`",
      "control": "AC-6",
      "resultado": "Usuario de aplicación sin privilegios administrativos."
    },
    {
      "id": "E20",
      "fecha": "2026-12-07",
      "host": "bd-13",
      "comando": "SHOW TABLES FROM ti3062_13",
      "salida": "activos | incidentes",
      "control": "SI-10",
      "resultado": "Modelo relacional con las dos tablas exigidas."
    },
    {
      "id": "E21",
      "fecha": "2026-12-07",
      "host": "web-13",
      "comando": "POST /activos sin campo _csrf",
      "salida": "HTTP 400 Bad Request",
      "control": "SA-11 / SI-10",
      "resultado": "El formulario rechaza envíos sin token de sesión."
    },
    {
      "id": "E22",
      "fecha": "2026-12-07",
      "host": "web-13",
      "comando": "POST /activos + POST /incidentes con CSRF y consulta del listado",
      "salida": "Activo SRV-E2E-13 e incidente asociado visibles en el listado",
      "control": "IR-4 / IR-6",
      "resultado": "Inserción, relación 1:N y consulta funcionando en producción."
    },
    {
      "id": "E23",
      "fecha": "2026-12-07",
      "host": "web-13",
      "comando": "id · getent group sudo · sudo -V",
      "salida": "uid=1001(admin13) groups=...,27(sudo) · sudo-rs 0.2.13",
      "control": "AC-2",
      "resultado": "Cuenta administrativa identificada y con sudo controlado."
    },
    {
      "id": "E24",
      "fecha": "2026-12-07",
      "host": "bd-13",
      "comando": "SELECT user,host FROM mysql.user WHERE user='app13'",
      "salida": "app13 | 10.13.1.30",
      "control": "AC-2",
      "resultado": "Usuario de base restringido al host de aplicación."
    }
  ]
};
