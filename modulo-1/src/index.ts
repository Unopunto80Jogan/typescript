import { calcularMedia, calcularMediana, filtrarAtipicos } from "./math-utils.js";

const datos: number[] = [10, 12, 11, 13, 12, 100];

console.log("Media:", calcularMedia(datos));
console.log("Mediana:", calcularMediana(datos));
console.log("Mediana de []:", calcularMediana([]));
console.log("Mediana de [10, 9, 100]:", calcularMediana([10, 9, 100]));
console.log("Sin atípicos (límite 2):", filtrarAtipicos(datos, 2));
console.log("Sin atípicos (límite 3):", filtrarAtipicos(datos, 3));
console.log("Datos originales intactos:", datos);