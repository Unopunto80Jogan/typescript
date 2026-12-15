# Modelo de datos del sistema universitario

## 1. Objetivo

Este módulo modela el dominio de un sistema de gestión universitario y un
cliente de datos asíncrono. El diseño busca que los estados inválidos no
puedan representarse y que los errores se detecten al compilar, no al ejecutar.

## 2. Estructura

    src/
      domain/
        types/            Contratos del dominio (solo tipos, sin lógica)
          asignatura.ts
          estudiante.ts
          matricula.ts    Unión discriminada EstadoMatricula
          respuesta-api.ts
        reporte-matricula.ts
      services/
        api-client.ts     Cliente genérico simulado
      index.ts            Programa de demostración

Separo `domain/types` de la lógica porque los tipos desaparecen al compilar y
no tienen coste en ejecución. Así queda claro qué es contrato y qué es código.

## 3. Entidades: `interface` frente a `type`

`Estudiante` y `Asignatura` son interfaces porque describen la forma de un
objeto del modelo. Dos decisiones concretas:

- `readonly id`: el identificador no puede reasignarse tras crear el objeto.
  Evita corromper una clave primaria por accidente. Es una garantía de
  compilación; en el JavaScript generado no existe.
- Propiedades opcionales (`profesor?`, `fechaNacimiento?`): su tipo real es
  `T | undefined`, así que el compilador obliga a tratarlas antes de usarlas.

Reservo `type` para lo que una interfaz no puede expresar: la unión
`EstadoMatricula`.

## 4. Unión discriminada `EstadoMatricula`

Una matrícula puede estar activa, suspendida o finalizada, y cada estado tiene
datos distintos. La alternativa ingenua sería una sola interfaz con
`asignaturas?`, `motivoSuspension?` y `notaMedia?`, que permitiría estados
imposibles (una matrícula activa con motivo de suspensión).

Con tres interfaces y la propiedad literal `tipo` como discriminante:

- Cada variante contiene exactamente los campos que le corresponden.
- Dentro de un `switch (estado.tipo)`, TypeScript estrecha el tipo y solo
  permite usar las propiedades de esa variante.
- Un objeto como `{ tipo: "SUSPENDIDA", notaMedia: 5 }` no compila.

`generarReporte` cubre los tres casos con un `switch` y un `default` con
comprobación exhaustiva: asigna `estado` a una variable de tipo `never`. Si
se añade una variante a la unión y no se trata en la función, el compilador
falla, así que el cambio obliga a actualizar todos los puntos que evalúan el
estado. Además, el `default` lanza un error en ejecución si llegara un dato
externo con un `tipo` no previsto.

## 5. Genéricos: `RespuestaAPI<T>`

Toda respuesta de red tiene la misma envoltura (`codigoEstado`, `exito`,
`datos`, `errores`) y solo cambia el contenido. Un genérico permite escribir
esa envoltura una vez y que `datos` conserve su tipo concreto:

    RespuestaAPI<Estudiante>   ->  datos es un Estudiante
    RespuestaAPI<Asignatura[]> ->  datos es un array de Asignatura

Sin genéricos habría que duplicar la interfaz por cada recurso o usar `any`,
que desactiva el sistema de tipos.

## 6. Cliente `obtenerRecurso<T>`

Firma: `obtenerRecurso<T>(endpoint: string): Promise<RespuestaAPI<T>>`.

El enunciado pide un `Promise<T>` y que se devuelvan objetos `RespuestaAPI<T>`.
Los concilio entendiendo `T` como el tipo del dato de negocio: la promesa
resuelve a una respuesta estándar que contiene un `T`.

Decisiones:

- **Latencia simulada** con `setTimeout` envuelto en una promesa, para que el
  código llamador sea asíncrono como en una API real.
- **Validaciones**: un endpoint que no empieza por `/` falla con 400 y uno
  inexistente con 404. Se rechaza la promesa con `ErrorApi`, una clase que
  extiende `Error` y conserva el código de estado.
- **`unknown` en la base de datos simulada**: el compilador no puede saber qué
  devolvería un servidor real, así que no finjo conocerlo.
- **Una sola aserción `as T`**, en el punto donde el dato externo entra en el
  mundo tipado. Está justificada y comentada. Lo contrario sería inventar una
  validación que no verifica nada.
- **`satisfies`** en los datos simulados: comprueba que cumplen `Estudiante` y
  `Asignatura` sin ensanchar su tipo.
- **`catch (error: unknown)`** con `instanceof ErrorApi`, para no acceder a
  propiedades de un error sin comprobarlo.

## 7. Limitaciones

`as T` confía en que el llamador declara bien `T`. En un sistema real los datos
de red deberían validarse en ejecución con una librería de esquemas, porque los
tipos de TypeScript no existen en tiempo de ejecución.

Detalles del archivo:
- En la sección 2 el árbol va con 4 espacios de sangría y sin comillas invertidas. Esto evita romper el bloque de código en tu .md.
- Es un borrador mío. Lo que más me interesa es que entiendas cada decisión, no que el texto sea idéntico.
