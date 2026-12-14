# Cajero sin ciclos

## Enunciado

Desglosar un monto entero no negativo, múltiplo de 1.000 pesos, usando la menor cantidad posible de piezas. Las denominaciones disponibles son billetes de 100.000, 50.000, 20.000, 10.000, 5.000 y 2.000 pesos, y una moneda de 1.000 pesos.

La entrada es la constante `monto` en `index.js`. La salida contiene siete líneas, una por denominación (incluidas las que tienen cantidad cero), y una línea final con el total de piezas.

## Restricciones

- Sin ciclos, arreglos ni condicionales.
- Calcular cada cantidad en orden descendente con `Math.floor`.
- Actualizar `restante` con el operador compuesto `%=` después de cada denominación.
- Sumar las cantidades en `totalPiezas` usando `+=`.

## Estrategia

Se elige primero la denominación de mayor valor que cabe en el monto restante. La división entera da cuántas piezas se entregan; el residuo queda disponible para la siguiente denominación. Este proceso se repite explícitamente para las siete denominaciones.

La estrategia es óptima para este conjunto: las denominaciones forman un sistema donde una denominación grande se puede intercambiar por piezas menores equivalentes en valor pero en mayor cantidad. En particular, los pares exactos son 100.000 = 2 × 50.000, 20.000 = 2 × 10.000, 10.000 = 2 × 5.000 y 2.000 = 2 × 1.000; los casos intermedios también favorecen la pieza mayor: 50.000 = 2 × 20.000 + 10.000 y 5.000 = 2 × 2.000 + 1.000. Por tanto, sustituir una pieza elegida por piezas inferiores no reduce la cantidad de piezas. Elegir siempre la mayor posible minimiza el total.

### Traza para `monto = 187000`

| Paso | Operación sobre `restante` | Piezas | Residuo |
|---|---:|---:|---:|
| Inicio | — | — | 187.000 |
| 100.000 | `Math.floor(187.000 / 100.000)` | 1 | 87.000 |
| 50.000 | `Math.floor(87.000 / 50.000)` | 1 | 37.000 |
| 20.000 | `Math.floor(37.000 / 20.000)` | 1 | 17.000 |
| 10.000 | `Math.floor(17.000 / 10.000)` | 1 | 7.000 |
| 5.000 | `Math.floor(7.000 / 5.000)` | 1 | 2.000 |
| 2.000 | `Math.floor(2.000 / 2.000)` | 1 | 0 |
| 1.000 | `Math.floor(0 / 1.000)` | 0 | 0 |

Las cantidades suman `1 + 1 + 1 + 1 + 1 + 1 + 0 = 6` piezas.

## Pruebas

Se ejecutó la misma solución cambiando únicamente la constante `monto` para cada caso.

| Monto | Resultado esperado (cantidades por denominación, de mayor a menor) | Total esperado | Resultado obtenido |
|---:|---|---:|---|
| 187.000 | 1, 1, 1, 1, 1, 1, 0 | 6 | 1, 1, 1, 1, 1, 1, 0; total 6 |
| 9.000 | 0, 0, 0, 0, 1, 2, 0 | 3 | 0, 0, 0, 0, 1, 2, 0; total 3 |
| 0 | 0, 0, 0, 0, 0, 0, 0 | 0 | 0, 0, 0, 0, 0, 0, 0; total 0 |
| 1.000 | 0, 0, 0, 0, 0, 0, 1 | 1 | 0, 0, 0, 0, 0, 0, 1; total 1 |
| 186.000 *(propio)* | 1, 1, 1, 1, 1, 0, 1 | 6 | 1, 1, 1, 1, 1, 0, 1; total 6 |
| 4.000 *(propio)* | 0, 0, 0, 0, 0, 2, 0 | 2 | 0, 0, 0, 0, 0, 2, 0; total 2 |

## Complejidad

- **Temporal: O(1).** Se hacen exactamente siete cálculos, siete actualizaciones del residuo y un número fijo de sumas e impresiones, sin importar el monto.
- **Espacial: O(1).** Solo se almacenan constantes y variables escalares; su cantidad no depende de la entrada.
