# Validador de ISBN-10

> "Un dígito de control es una pregunta que el número se hace a sí mismo."

Reto **medio** · Semana 01 · Día 03 · Funciones y scope

## Enunciado resumido

La biblioteca *Libro Abierto* recibe ISBN-10 escritos a mano y muchos tienen errores. Un ISBN-10 tiene 10 caracteres: 9 dígitos y un dígito de control que puede ser `0-9` o `X` (que vale 10). Es válido si la suma de cada carácter multiplicado por su peso (10, 9, 8 ... 1) es divisible entre 11.

El objetivo es descomponer la validación en funciones pequeñas, puras y reutilizables.

## Entradas, salidas y restricciones

| Aspecto | Detalle |
|---|---|
| **Entrada** | Un `string` `isbn` sin guiones. |
| **Salida** | `true` si el ISBN es válido, `false` si no lo es. |
| **Restricciones** | Cada función tiene una sola responsabilidad. Sin variables globales. Sin arreglos ni métodos de string avanzados (solo `length`, índice `[i]` y `toUpperCase`). |
| **Funciones** | `esDigito(caracter)`, `valorCaracter(caracter, posicion)` y `esIsbn10Valido(isbn)`. |

## Diseño: firmas de las funciones

```text
esDigito(caracter: string)                    -> boolean
valorCaracter(caracter: string, posicion: number) -> number | null
esIsbn10Valido(isbn: string)                  -> boolean
```

## Solución explicada paso a paso

### 1. `esDigito(caracter)`

Verifica que el argumento sea un `string` de exactamente un carácter y que esté entre `"0"` y `"9"` usando `>=` y `<=`. Se escribió como **declaración de función**.

### 2. `valorCaracter(caracter, posicion)`

Convierte un carácter en su valor numérico dentro del ISBN:

- Si no es un `string` de un carácter, retorna `null`.
- Si es `"X"` (o `"x"`, gracias a `toUpperCase`) **y** está en la posición 9 (la última), retorna `10`.
- Si es un dígito (usa `esDigito`), retorna `Number(caracter)`.
- En cualquier otro caso retorna `null`.

Se escribió como **función flecha**, así el código usa las dos sintaxis pedidas.

### 3. `esIsbn10Valido(isbn)`

1. Valida que `isbn` sea un `string` de longitud 10. Si no, retorna `false`.
2. Recorre el string con un `for` desde `i = 0` hasta `i = 9`.
3. En cada vuelta obtiene `valor = valorCaracter(isbn[i], i)`. Si es `null`, retorna `false` de inmediato.
4. Acumula `suma += valor * (10 - i)`. El peso baja de 10 a 1 a medida que `i` sube de 0 a 9.
5. Al terminar retorna `suma % 11 === 0`.

### Pureza de las funciones

Ninguna función lee ni modifica variables externas: el resultado depende solo de los parámetros y no hay efectos secundarios. La única variable mutable (`suma`) es local a `esIsbn10Valido`.

## Traza de ejemplos

### Ejemplo 1: `"0306406152"` → `true`

| i | carácter | valor | peso (10 - i) | aporte |
|---|---|---|---|---|
| 0 | 0 | 0 | 10 | 0 |
| 1 | 3 | 3 | 9 | 27 |
| 2 | 0 | 0 | 8 | 0 |
| 3 | 6 | 6 | 7 | 42 |
| 4 | 4 | 4 | 6 | 24 |
| 5 | 0 | 0 | 5 | 0 |
| 6 | 6 | 6 | 4 | 24 |
| 7 | 1 | 1 | 3 | 3 |
| 8 | 5 | 5 | 2 | 10 |
| 9 | 2 | 2 | 1 | 2 |

Suma = 0 + 27 + 0 + 42 + 24 + 0 + 24 + 3 + 10 + 2 = **132**. Como `132 % 11 === 0` (132 = 11 × 12), retorna `true`.

### Ejemplo 2: `"123456789X"` → `true`

Los pesos son 10, 9, 8, ..., 1 y la `X` en la posición 9 vale 10:

`1·10 + 2·9 + 3·8 + 4·7 + 5·6 + 6·5 + 7·4 + 8·3 + 9·2 + 10·1`
`= 10 + 18 + 24 + 28 + 30 + 30 + 28 + 24 + 18 + 10 = 220`

Como `220 % 11 === 0` (220 = 11 × 20), retorna `true`.

### Ejemplo 3: `"X123456789"` → `false`

En `i = 0`, `valorCaracter("X", 0)` retorna `null` porque la `X` solo vale 10 en la posición 9. La función retorna `false` sin terminar el ciclo.

## Tabla de pruebas

| # | Entrada | Descripción | Esperado | Obtenido |
|---|---|---|---|---|
| 1 | `"0306406152"` | Ejemplo del enunciado, válido (suma 132) | `true` | `true` |
| 2 | `"123456789X"` | Ejemplo del enunciado, `X` al final (suma 220) | `true` | `true` |
| 3 | `"0306406153"` | Ejemplo del enunciado, control incorrecto (suma 133) | `false` | `false` |
| 4 | `"12345"` | Caso borde: longitud distinta de 10 | `false` | `false` |
| 5 | `"X123456789"` | Caso borde: `X` al inicio | `false` | `false` |
| 6 | `"0000000000"` | Caso propio: todo ceros (suma 0, divisible entre 11) | `true` | `true` |
| 7 | `"123456789x"` | Caso propio: `x` minúscula en la última posición | `true` | `true` |

Además se prueban por separado `esDigito` (`"0"`, `"9"`, `"x"`, `"12"`) y `valorCaracter` (`"8"`, `"X"` y `"x"` en la posición 9, `"X"` en la posición 0 y `"A"`), cada una con su `console.assert`.

## Cómo ejecutar

```bash
node index.js
```

Si todas las pruebas pasan, no se imprime nada. Si alguna falla, `console.assert` muestra el mensaje de error correspondiente.

## Complejidad

- **Temporal: O(n)**, donde *n* es la longitud de `isbn`. El `for` recorre cada carácter una sola vez y cada paso (`valorCaracter`, multiplicación y suma) es de costo constante. Como la validación rechaza cualquier longitud distinta de 10, en la práctica el ciclo hace como máximo 10 iteraciones, por lo que también puede verse como **O(1)**.
- **Espacial: O(1)**. Solo se usan unas pocas variables auxiliares (`suma`, `i`, `valor`), sin arreglos ni estructuras que crezcan con la entrada.

## Commit sugerido

```bash
git add js-retos/semana-01/dia-03-funciones-y-scope/medio-validador-isbn-10/
git commit -m "feat(dia-03): resuelve reto medio validador-isbn-10"
```