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
