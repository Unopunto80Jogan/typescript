import type { Asignatura } from "../domain/types/asignatura.js";
import type { Estudiante } from "../domain/types/estudiante.js";
import type { RespuestaAPI } from "../domain/types/respuesta-api.js";

/**
 * Error de la API con su código de estado HTTP.
 */
export class ErrorApi extends Error {
  readonly codigoEstado: number;

  constructor(codigoEstado: number, mensaje: string) {
    super(mensaje);
    this.name = "ErrorApi";
    this.codigoEstado = codigoEstado;
  }
}

const LATENCIA_MS = 300;

/**
 * Base de datos simulada. Los valores se guardan como `unknown`
 * porque el compilador no puede saber qué devolvería un servidor real.
 * `satisfies` comprueba que los datos cumplen el contrato del dominio.
 */
const baseDeDatos = new Map<string, unknown>([
  [
    "/estudiantes/EST-001",
    {
      id: "EST-001",
      nombreCompleto: "Ana López",
      email: "ana@example.com",
    } satisfies Estudiante,
  ],
  [
    "/asignaturas",
    [
      { id: "ASG-001", nombre: "Programación", creditos: 6 },
      { id: "ASG-002", nombre: "Bases de datos", creditos: 6, profesor: "Dra. Pérez" },
    ] satisfies Asignatura[],
  ],
]);

function esperar(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Obtiene un recurso de la API simulada.
 * `T` es el tipo del dato de negocio que el llamador espera recibir.
 * Rechaza la promesa con ErrorApi si el endpoint no es válido o no existe.
 */
export async function obtenerRecurso<T>(endpoint: string): Promise<RespuestaAPI<T>> {
  if (!endpoint.startsWith("/")) {
    throw new ErrorApi(400, `Endpoint inválido: "${endpoint}" debe empezar por "/".`);
  }

  await esperar(LATENCIA_MS);

  if (!baseDeDatos.has(endpoint)) {
    throw new ErrorApi(404, `Recurso no encontrado: ${endpoint}`);
  }

  // Única aserción del proyecto: la fuente de datos es externa y su tipo
  // no puede conocerse en compilación. El llamador declara qué espera con <T>.
  const datos = baseDeDatos.get(endpoint) as T;

  return { codigoEstado: 200, exito: true, datos };
}