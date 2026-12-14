/**
 * Estudiante matriculado en la universidad.
 */
export interface Estudiante {
  readonly id: string;
  nombreCompleto: string;
  email: string;
  fechaNacimiento?: Date;
}