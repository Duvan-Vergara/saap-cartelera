/* data.js generado automáticamente por SAAP — NO EDITAR A MANO.
 * Fuente: planilla de talleres PAIEP. schemaVersion 0.1.
 * Hash canónico: af0063910933eaad4eb4ac262ed5f1ddb177bed5aae16ab8fc77ef819160d63b
 */
const SCHEMA_VERSION = "0.1";
const HASH = "af0063910933eaad4eb4ac262ed5f1ddb177bed5aae16ab8fc77ef819160d63b";
const GENERADO_EN = "2026-12-30T17:19:30Z";

const BANNER = {
  "titulo": "Novedades de la semana",
  "mensaje": "Actualización de la cartelera: se suman 7 talleres.",
  "novedades": [
    {
      "tipo": "alta",
      "texto": "Se suma ¿Cómo equilibrar mi vida académica y personal? - Organización y planificación del tiempo (AOS, 2026-09-23 11:25–12:45)."
    },
    {
      "tipo": "alta",
      "texto": "Se suma Picooo (Biología, 2027-09-23 16:55–18:15)."
    },
    {
      "tipo": "alta",
      "texto": "Se suma Coran (Biología, 2027-09-24 18:45–20:05)."
    },
    {
      "tipo": "alta",
      "texto": "Se suma Coran 2 (Biología, 2027-09-28 18:45–20:05)."
    },
    {
      "tipo": "alta",
      "texto": "Se suma Coran 3 (Biología, 2027-09-29 18:45–20:05)."
    },
    {
      "tipo": "alta",
      "texto": "Se suma Coran 4 (Biología, 2027-09-30 18:45–20:05)."
    },
    {
      "tipo": "alta",
      "texto": "Se suma Filo-Sofia (Humanidades y Ciencias Sociales, 2027-01-07 13:45–15:05)."
    }
  ]
};

const TALLERES = [
  {
    "area": "AOS",
    "nombre": "¿Cómo equilibrar mi vida académica y personal? - Organización y planificación del tiempo",
    "tutor": "Jorge Riffo",
    "destinatarios": "Todas las Facultades",
    "descripcion": "Orientado a estudiantes que buscan fortalecer la organización de su tiempo en la universidad, entregando estrategias prácticas de planificación y gestión para equilibrar responsabilidades académicas y personales.",
    "semana": 39,
    "fecha": "2026-09-23",
    "dia": "Miércoles",
    "hora_inicio": "11:25:00",
    "hora_fin": "12:45:00",
    "modalidad": "Presencial",
    "link": null,
    "sala": "Sala N°12 PAIEP",
    "estado": "Vigente"
  },
  {
    "area": "Humanidades y Ciencias Sociales",
    "nombre": "Filo-Sofia",
    "tutor": "Sofiaa",
    "destinatarios": "Programa Bachillerato",
    "descripcion": "Filosofar filosofando con fidelidad",
    "semana": 38,
    "fecha": "2027-01-07",
    "dia": "Jueves",
    "hora_inicio": "13:45:00",
    "hora_fin": "15:05:00",
    "modalidad": "Presencial",
    "link": null,
    "sala": "Sala reuniones PAIEP",
    "estado": "Vigente"
  },
  {
    "area": "Biología",
    "nombre": "Picooo",
    "tutor": "askjdjaskj",
    "destinatarios": "Facultad de Derecho",
    "descripcion": "asdasdasd",
    "semana": 32,
    "fecha": "2027-09-23",
    "dia": "Jueves",
    "hora_inicio": "16:55:00",
    "hora_fin": "18:15:00",
    "modalidad": "Presencial",
    "link": null,
    "sala": "Sala N°23 PAIEP",
    "estado": "Suspendido"
  },
  {
    "area": "Biología",
    "nombre": "Coran",
    "tutor": "askjdjaskj",
    "destinatarios": "Facultad de Ciencia",
    "descripcion": "asdasdvc",
    "semana": 33,
    "fecha": "2027-09-24",
    "dia": "Viernes",
    "hora_inicio": "18:45:00",
    "hora_fin": "20:05:00",
    "modalidad": "Presencial",
    "link": null,
    "sala": "Sala N°23 PAIEP",
    "estado": "Vigente"
  },
  {
    "area": "Biología",
    "nombre": "Coran 2",
    "tutor": "askjdjaskj",
    "destinatarios": "Facultad de Ciencia",
    "descripcion": "asdasdvc",
    "semana": 34,
    "fecha": "2027-09-28",
    "dia": "Martes",
    "hora_inicio": "18:45:00",
    "hora_fin": "20:05:00",
    "modalidad": "Presencial",
    "link": null,
    "sala": "Sala N°23 PAIEP",
    "estado": "Vigente"
  },
  {
    "area": "Biología",
    "nombre": "Coran 3",
    "tutor": "askjdjaskj",
    "destinatarios": "Facultad de Ciencia",
    "descripcion": "asdasdvc",
    "semana": 34,
    "fecha": "2027-09-29",
    "dia": "Miércoles",
    "hora_inicio": "18:45:00",
    "hora_fin": "20:05:00",
    "modalidad": "Presencial",
    "link": null,
    "sala": "Sala N°23 PAIEP",
    "estado": "Vigente"
  },
  {
    "area": "Biología",
    "nombre": "Coran 4",
    "tutor": "askjdjaskj",
    "destinatarios": "Facultad de Ciencia",
    "descripcion": "asdasdvc",
    "semana": 34,
    "fecha": "2027-09-30",
    "dia": "Jueves",
    "hora_inicio": "18:45:00",
    "hora_fin": "20:05:00",
    "modalidad": "Presencial",
    "link": null,
    "sala": "Sala N°23 PAIEP",
    "estado": "Vigente"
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
