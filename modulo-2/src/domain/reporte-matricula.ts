import type { EstadoMatricula } from "./types/matricula.js";

/**
 * Genera un texto descriptivo según el estado de la matrícula.
 * El `default` comprueba que todos los estados están cubiertos: si se añade
 * una variante a EstadoMatricula y no se trata aquí, no compila.
 */
export function generarReporte(estado: EstadoMatricula): string {
  switch (estado.tipo) {
    case "ACTIVA":
      return `Matrícula activa con ${estado.asignaturas.length} asignatura(s).`;
    case "SUSPENDIDA":
      return `Matrícula suspendida. Motivo: ${estado.motivoSuspension}.`;
    case "FINALIZADA":
      return `Matrícula finalizada con nota media ${estado.notaMedia.toFixed(2)}.`;
    default: {
      const comprobacionExhaustiva: never = estado;
      throw new Error(
        `Estado de matrícula no manejado: ${JSON.stringify(comprobacionExhaustiva)}`,
      );
    }
  }
}