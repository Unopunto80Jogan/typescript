import type { Asignatura } from "./domain/types/asignatura.js";
import type { Estudiante } from "./domain/types/estudiante.js";
import type { EstadoMatricula } from "./domain/types/matricula.js";
import { generarReporte } from "./domain/reporte-matricula.js";
import { ErrorApi, obtenerRecurso } from "./services/api-client.js";

// --- Dominio ---
const programacion: Asignatura = { id: "ASG-001", nombre: "Programación", creditos: 6 };
const bases: Asignatura = { id: "ASG-002", nombre: "Bases de datos", creditos: 6, profesor: "Dra. Pérez" };

const ana: Estudiante = { id: "EST-001", nombreCompleto: "Ana López", email: "ana@example.com" };

const estados: EstadoMatricula[] = [
  { tipo: "ACTIVA", asignaturas: [programacion, bases] },
  { tipo: "SUSPENDIDA", motivoSuspension: "Impago de tasas" },
  { tipo: "FINALIZADA", notaMedia: 8.456 },
];

console.log(`Estudiante: ${ana.nombreCompleto}`);
for (const estado of estados) {
  console.log(generarReporte(estado));
}

// --- Cliente de API genérico ---
const respuesta = await obtenerRecurso<Estudiante>("/estudiantes/EST-001");
console.log("Respuesta:", respuesta.codigoEstado, respuesta.exito, respuesta.datos.nombreCompleto);

const asignaturas = await obtenerRecurso<Asignatura[]>("/asignaturas");
console.log(`Asignaturas disponibles: ${asignaturas.datos.length}`);

for (const endpoint of ["/no-existe", "sin-barra"]) {
  try {
    await obtenerRecurso<Estudiante>(endpoint);
  } catch (error: unknown) {
    if (error instanceof ErrorApi) {
      console.log(`Error ${error.codigoEstado}: ${error.message}`);
    } else {
      throw error;
    }
  }
}