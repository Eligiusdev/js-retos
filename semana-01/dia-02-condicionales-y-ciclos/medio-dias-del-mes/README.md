# Reto medio: Días del mes

- Un año bisiesto no es cada cuatro años, es una regla con excepciones.

## Enunciado resumido

Una app de reservas necesita saber cuántos días tiene un mes para dibujar su calendario. El programa recibe un mes y un año, valida los datos y muestra el número de días del mes. Febrero depende de si el año es bisiesto.

**Regla del año bisiesto:** un año es bisiesto si es divisible entre 4, excepto los divisibles entre 100, salvo que también sean divisibles entre 400.

## Entradas, salidas y restricciones

| Aspecto | Detalle |
| --- | --- |
| **Entradas** | Dos valores leídos como texto con `prompt`: `mes` y `anio`. Se convierten con `Number()`. |
| **Salidas** | El número de días del mes (`28`, `29`, `30` o `31`), o el mensaje `Entrada inválida: <motivo>`. |
| **Restricciones** | Usar siempre `===` (nunca `==`). No usar arreglos ni objetos. Usar `switch` con casos agrupados y `default`. |

**Conceptos que practica:** `switch`, `if / else if / else`, operadores lógicos (`&&`, `||`), módulo `%`, `===`, validación con `Number.isNaN`, operador ternario.

## Regla bisiesta: tabla de verdad

Expresión usada:

```js
const esBisiesto = (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;
```

| ¿Div. entre 4? | ¿Div. entre 100? | ¿Div. entre 400? | ¿Bisiesto? | Ejemplo |
| --- | --- | --- | --- | --- |
| No | No | No | No | `2026` |
| Sí | No | No | Sí | `2024` |
| Sí | Sí | No | No | `1900` |
| Sí | Sí | Sí | Sí | `2000` |

Un número divisible entre 400 siempre lo es entre 100 y entre 4, por eso no existen más combinaciones posibles.

## Solución paso a paso

1. **Lectura y conversión.** Se leen `mes` y año con `prompt` y se convierten con `Number()`. *(En el código la variable del año se llama `age`.)*

2. **Validación del mes.**
   * Si `Number.isNaN(mes)` → `Entrada inválida: el mes debe ser un número.`
   * Si `mes < 1 || mes > 12 || mes % 1 !== 0` → `Entrada inválida: el mes debe estar entre 1 y 12.` La condición `mes % 1 !== 0` descarta decimales como `2.5`.

3. **Validación del año.**
   * Si `Number.isNaN(age)` → `Entrada inválida: el año debe ser un número.`
   * Si `age <= 0 || age % 1 !== 0` → `Entrada inválida: el año debe ser un entero positivo.`
4. **Cálculo del bisiesto.** Con una sola expresión lógica *(ver tabla de verdad)*.

5. **`switch` sobre el mes**, con casos agrupados *(sin `break` entre ellos)*:
   * `1`, `3`, `5`, `7`, `8`, `10`, `12` → `31`.
   * `4`, `6`, `9`, `11` → `30`.
   * `2` → `esBisiesto ? 29 : 28` *(ternario)*.
   * `default` → mensaje de mes inválido *(red de seguridad)*.

El orden de las validaciones importa: primero se comprueba que el valor sea un número y después su rango, así los mensajes de error son siempre precisos.



### Traza: mes = 2, año = 1900

| Paso | Evaluación | Resultado |
|---|---|---|
| 1 | `Number("2")`, `Number("1900")` | `mes = 2`, `age = 1900` |
| 2 | `Number.isNaN(2)` | `false` |
| 3 | `2 < 1 \|\| 2 > 12 \|\| 2 % 1 !== 0` | `false` |
| 4 | `Number.isNaN(1900)` | `false` |
| 5 | `1900 <= 0 \|\| 1900 % 1 !== 0` | `false` → pasa al `else` |
| 6 | `1900 % 4 === 0 && 1900 % 100 !== 0` | `true && false` → `false` |
| 7 | `1900 % 400 === 0` | `300 !== 0` → `false` |
| 8 | `esBisiesto = false \|\| false` | `false` |
| 9 | `switch (2)` → `case 2` | `esBisiesto ? 29 : 28` → **28** |

## Tabla de pruebas

| # | Entrada (mes, año) | Resultado esperado | Resultado obtenido | ¿OK? |
|:-:|---|---|---|:-:|
| 1 | 2, 2024 | `29` (bisiesto) | `29` | ✅ |
| 2 | 2, 1900 | `28` (div. entre 100, no entre 400) | `28` | ✅ |
| 3 | 2, 2000 | `29` | `29` | ✅ |
| 4 | 11, 2026 | `30` | `30` | ✅ |
| 5 | 13, 2026 | `Entrada inválida: el mes debe estar entre 1 y 12` | `Entrada inválida: el mes debe estar entre 1 y 12` | ✅ |
| 6 | "abc", 2026 | `Entrada inválida: el mes debe ser un número` | `Entrada inválida: el mes debe ser un número` | ✅ |
| 7 (propio) | 7, 2025 | `31` | `31` | ✅ |
| 8 (propio) | 5, -10 | `Entrada inválida: el año debe ser un entero positivo` | `Entrada inválida: el año debe ser un entero positivo` | ✅ |

## Complejidad

- **Temporal: O(1).** Solo hay un número fijo de comparaciones y operaciones aritméticas, sin ciclos ni recursión. El tiempo no depende del valor de `mes` ni de `anio`.
- **Espacial: O(1).** Se usan únicamente variables escalares (`mes`, `age`, `esBisiesto`), sin estructuras que crezcan con la entrada.

## Cómo ejecutarlo

`prompt` existe en el navegador. Para ejecutarlo en la consola del navegador, pega el contenido de `index.js`. Para correrlo con Node.js, reemplaza las líneas de `prompt` por constantes de prueba, por ejemplo:

```js
const mes = Number("2");
const age = Number("2024");
```

## Commit sugerido

```
feat(dia-02): resuelve reto medio dias-del-mes
```