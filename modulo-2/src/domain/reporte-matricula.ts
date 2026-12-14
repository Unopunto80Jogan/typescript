import type { EstadoMatricula } from "./types/matricula.js";

/**
 * Genera un texto descriptivo según el estado de la matrícula.
 */
export function generarReporte(estado: EstadoMatricula): string {
  switch (estado.tipo) {
    case "ACTIVA":
      return `Matrícula activa con ${estado.asignaturas.length} asignatura(s).`;
    case "SUSPENDIDA":
      return `Matrícula suspendida. Motivo: ${estado.motivoSuspension}.`;
    case "FINALIZADA":
      return `Matrícula finalizada con nota media ${estado.notaMedia.toFixed(2)}.`;
  }
}