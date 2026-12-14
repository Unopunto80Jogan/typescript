/**
 * Asignatura de un plan de estudios.
 * El identificador es inmutable: no puede reasignarse una vez creado el objeto.
 */
export interface Asignatura {
  readonly id: string;
  nombre: string;
  creditos: number;
  profesor?: string;
}