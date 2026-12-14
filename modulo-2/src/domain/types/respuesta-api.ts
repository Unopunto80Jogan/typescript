/**
 * Respuesta estándar de la API. `T` es el tipo de los datos de negocio.
 */
export interface RespuestaAPI<T> {
  codigoEstado: number;
  exito: boolean;
  datos: T;
  errores?: string[];
}