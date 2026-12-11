/**
 * Calcula la media aritmética de una lista de números.
 * Devuelve null si la lista está vacía, porque la media no está definida.
 */
export function calcularMedia(datos: number[]): number | null {
  if (datos.length === 0) {
    return null;
  }

  let suma: number = 0;
  for (const valor of datos) {
    suma += valor;
  }

  return suma / datos.length;
}

/**
 * Calcula la mediana de una lista de números.
 * Devuelve null si la lista está vacía.
 * No modifica el array recibido.
 */
export function calcularMediana(datos: number[]): number | null {
  if (datos.length === 0) {
    return null;
  }

  const ordenados: number[] = [...datos].sort((a, b) => a - b);
  const mitad: number = Math.floor(ordenados.length / 2);

  if (ordenados.length % 2 === 1) {
    return ordenados[mitad];
  }

  return (ordenados[mitad - 1] + ordenados[mitad]) / 2;
}

/**
 * Calcula la desviación estándar poblacional.
 * Función interna: se usa solo dentro de este archivo.
 */
function calcularDesviacionEstandar(datos: number[], media: number): number {
  let sumaCuadrados: number = 0;
  for (const valor of datos) {
    sumaCuadrados += (valor - media) ** 2;
  }
  return Math.sqrt(sumaCuadrados / datos.length);
}

/**
 * Descarta los valores que se alejan de la media más de `limite`
 * desviaciones estándar. Devuelve un array nuevo.
 */
export function filtrarAtipicos(datos: number[], limite: number): number[] {
  if (limite < 0) {
    throw new RangeError("El límite no puede ser negativo.");
  }

  const media = calcularMedia(datos);
  if (media === null) {
    return [];
  }

  const desviacion: number = calcularDesviacionEstandar(datos, media);
  if (desviacion === 0) {
    return [...datos];
  }

  return datos.filter((valor) => Math.abs(valor - media) / desviacion <= limite);
}