/* data.js generado automáticamente por SAAP — NO EDITAR A MANO.
 * Fuente: planilla de talleres PAIEP. schemaVersion 0.1.
 * Hash canónico: e0228fa3f51f6181491ffe46c326bb789443c18d6d1dbd1e07b5d145bf9968d1
 */
const SCHEMA_VERSION = "0.1";
const HASH = "e0228fa3f51f6181491ffe46c326bb789443c18d6d1dbd1e07b5d145bf9968d1";
const GENERADO_EN = "2026-12-27T04:08:45Z";

const BANNER = {
  "titulo": "Novedades de la semana",
  "mensaje": "Esta semana se suman Taller de Lectura Académica, Taller de Física Introductoria, Taller de Química Online y Taller de Escritura.",
  "novedades": [
    {
      "tipo": "alta",
      "texto": "Se suma Taller de Lectura Académica (AOS, 2026-12-14 10:00–11:20)."
    },
    {
      "tipo": "alta",
      "texto": "Se suma Taller de Física Introductoria (Física, 2026-12-15 11:25–12:45)."
    },
    {
      "tipo": "alta",
      "texto": "Se suma Taller de Química Online (Química, 2026-12-16 16:00–17:20)."
    },
    {
      "tipo": "alta",
      "texto": "Se suma Taller de Escritura (AOS, 2026-12-17 09:00–10:20)."
    }
  ]
};

const TALLERES = [
  {
    "area": "AOS",
    "nombre": "Taller de Lectura Académica",
    "tutor": "Tutor Ejemplo 1",
    "destinatarios": "Todas las Facultades",
    "descripcion": "Estrategias de lectura para la vida universitaria.",
    "semana": 51,
    "fecha": "2026-12-14",
    "dia": "Lunes",
    "hora_inicio": "10:00:00",
    "hora_fin": "11:20:00",
    "modalidad": "Presencial",
    "link": null,
    "sala": "Sala 101",
    "estado": "Vigente"
  },
  {
    "area": "Física",
    "nombre": "Taller de Física Introductoria",
    "tutor": "Tutor Ejemplo 2",
    "destinatarios": "Todas las Facultades",
    "descripcion": "Estrategias de lectura para la vida universitaria.",
    "semana": 51,
    "fecha": "2026-12-15",
    "dia": "Martes",
    "hora_inicio": "11:25:00",
    "hora_fin": "12:45:00",
    "modalidad": "Presencial",
    "link": null,
    "sala": "Sala 203",
    "estado": "Vigente"
  },
  {
    "area": "Química",
    "nombre": "Taller de Química Online",
    "tutor": "Tutor Ejemplo 3",
    "destinatarios": "Todas las Facultades",
    "descripcion": "Estrategias de lectura para la vida universitaria.",
    "semana": 51,
    "fecha": "2026-12-16",
    "dia": "Miércoles",
    "hora_inicio": "16:00:00",
    "hora_fin": "17:20:00",
    "modalidad": "Online",
    "link": "https://zoom.us/j/111222333",
    "sala": null,
    "estado": "Vigente"
  },
  {
    "area": "AOS",
    "nombre": "Taller de Escritura",
    "tutor": "Tutor Ejemplo 4",
    "destinatarios": "Todas las Facultades",
    "descripcion": "Estrategias de lectura para la vida universitaria.",
    "semana": 51,
    "fecha": "2026-12-17",
    "dia": "Jueves",
    "hora_inicio": "09:00:00",
    "hora_fin": "10:20:00",
    "modalidad": "Presencial",
    "link": null,
    "sala": "Sala 101",
    "estado": "Suspendido"
  }
];

if (typeof window !== "undefined") {
  window.SAAP = {
    schemaVersion: SCHEMA_VERSION, hash: HASH, generadoEn: GENERADO_EN,
    banner: BANNER, talleres: TALLERES,
  };
}
if (typeof module !== "undefined") {
  module.exports = { SCHEMA_VERSION, HASH, GENERADO_EN, BANNER, TALLERES };
}
