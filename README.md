# TypeScript: prácticas de los módulos 1 y 2

Requisitos: Node.js 20 o superior.

## Módulo 1: lógica pura (`modulo-1`)

Funciones estadísticas tipadas: media, mediana y filtrado de atípicos.

    cd modulo-1
    npm ci
    npm run typecheck   # comprobación de tipos, 0 errores
    npm start           # ejecuta src/index.ts con tsx
    npm run build       # compila a dist/
    node dist/index.js  # ejecuta el JavaScript generado

## Módulo 2: dominio y cliente genérico (`modulo-2`)

Modelo universitario con unión discriminada `EstadoMatricula` y cliente
asíncrono genérico `obtenerRecurso<T>`. La documentación del diseño está
en `modulo-2/docs/modelo-de-datos.md`.

    cd modulo-2
    npm ci
    npm run typecheck
    npm start