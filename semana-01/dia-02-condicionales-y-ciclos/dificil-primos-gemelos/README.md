# Primos gemelos

## Enunciado

Listar las parejas de números primos cuya diferencia es 2, hasta un límite `N`, e informar cuántas parejas se encontraron y cuántas pruebas de divisibilidad realizó el programa.

## Entrada, salida y restricciones

- Entrada: `N`, definido como constante al inicio de `index.js`.
- Salida: parejas con formato `(p, p + 2)`, total de parejas y contador `operaciones`.
- `N` debe ser un entero entre 2 y 100.000, inclusive.
- La solución usa ciclos y variables, sin funciones ni arreglos.

## Cómo funciona

1. Se valida que `N` sea un entero y respete el rango permitido. Para valores menores que 2 se muestra el mensaje de error del enunciado.
2. El ciclo externo recorre cada posible primer primo `p` mientras `p + 2 <= N`.
3. Como los primos pares mayores que 2 no existen, `continue` omite esos candidatos.
4. Se comprueba `p` y luego `p + 2` con ciclos internos. Cada divisor `d` se prueba mientras `d * d <= n`, equivalente a comprobar divisores hasta la raíz cuadrada sin calcularla en cada iteración.
5. Antes de cada operación `%` se incrementa `operaciones`. Si un divisor divide exactamente, se marca el número como compuesto y `break` termina ese ciclo interno. Si `p` no es primo, otro `continue` evita comprobar `p + 2`.
6. Cuando ambos números son primos, la pareja se agrega al string con `+=` y se incrementa el total.

## Traza: N = 6

| Candidato | Pruebas realizadas | Operaciones acumuladas | Resultado |
| --- | --- | ---: | --- |
| `p = 2`, `p + 2 = 4` | `2` no necesita divisores; `4 % 2 === 0` | 1 | No es pareja |
| `p = 3`, `p + 2 = 5` | `3` no necesita divisores; `5 % 2 !== 0` | 2 | Se agrega `(3, 5)` |
| `p = 4` | Se omite por ser par mayor que 2 | 2 | `continue` |

Salida: `(3, 5)`, `Parejas: 1`, `Operaciones: 2`.

## Pruebas

| N | Resultado esperado | Resultado obtenido |
| ---: | --- | --- |
| 20 | `(3, 5) (5, 7) (11, 13) (17, 19)`; 4 parejas | Igual; 4 parejas; 25 operaciones |
| 6 | `(3, 5)`; 1 pareja | Igual; 1 pareja; 2 operaciones |
| 4 | Sin parejas; 0 parejas | Igual; 0 parejas; 1 operación |
| 1 | `Entrada inválida: N debe ser un entero mayor o igual a 2` | Igual |
| 2 (propio) | Sin parejas; 0 parejas | Igual; 0 parejas; 0 operaciones |
| 50 (propio) | `(3, 5) (5, 7) (11, 13) (17, 19) (29, 31) (41, 43)`; 6 parejas | Igual; 6 parejas; 104 operaciones |

## Complejidad

- Tiempo de búsqueda y pruebas de divisibilidad: `O(N · √N)` en el peor caso. Se recorren `O(N)` candidatos y cada candidato puede probar hasta `O(√N)` divisores para cada uno de los dos números. Saltar los pares reduce el trabajo constante, pero no cambia el orden asintótico.
- Espacio auxiliar: `O(1)` para contadores y variables de control. El string acumulado de salida ocupa hasta `O(N · log N)` caracteres como cota superior y se considera espacio de salida, no espacio auxiliar.

`operaciones` cuenta exclusivamente las pruebas de divisibilidad (`%`), no las iteraciones, comparaciones ni concatenaciones. Por eso la cota temporal anterior describe el trabajo de búsqueda medido; el costo de concatenar el string depende de cómo el motor de JavaScript implemente `+=`.

## Mediciones

Conteos obtenidos ejecutando el algoritmo para cada límite:

| N | Operaciones |
| ---: | ---: |
| 100 | 261 |
| 1.000 | 5.904 |
| 10.000 | 131.324 |

Los datos crecen de acuerdo con la cota superior `O(N · √N)`, aunque los valores observados son menores porque se omiten los candidatos pares, se termina al encontrar divisores y no todos los candidatos requieren el máximo de pruebas.

## Depuración en VS Code

Pon un breakpoint en la línea `if (n % d === 0)` dentro del segundo ciclo interno, inicia la depuración de `index.js` y añade `n`, `d` y `operaciones` al panel **Watch**. Al detenerse, esos valores muestran el número que se prueba, el divisor actual y el contador acumulado.

<img width="1516" height="952" alt="image" src="https://github.com/user-attachments/assets/6f2cba1d-7560-4b43-b1da-bbba2e3fcc67" />


