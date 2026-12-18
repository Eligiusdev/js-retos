# Torres de Hanoi

## Enunciado

Mover una torre de `n` discos desde la torre de origen `A` hasta la torre de destino `C`, usando `B` como auxiliar. La solución debe utilizar recursión e imprimir cada movimiento y el total realizado.

### Entrada

- `n`: número entero no negativo de discos. En `index.js` se configura directamente como `const n`; el programa no lee argumentos ni solicita datos por consola.
- Torres de origen, destino y auxiliar: en el ejemplo son `A`, `C` y `B`.

### Salida

Una línea por movimiento (`Mover disco 1 de A a C`, por ejemplo) y una línea final con el total (`Total: 7` para `n = 3`).

### Restricciones

- Solo se mueve un disco a la vez.
- Nunca se coloca un disco grande sobre uno más pequeño.
- Se utilizan las tres torres indicadas.
- `n` debe ser un entero no negativo. La función no valida este dato.
- El código imprime los movimientos solo cuando `n <= 10`, para evitar una salida excesiva. El contador sigue contando todos los movimientos.

## Solución paso a paso

La función `hanoi(n, ori, dest, aux, Mover)` resuelve el problema de forma recursiva:

1. **Caso base:** si `n === 0`, no hay discos que mover y la llamada termina.
2. **Apartar los discos superiores:** mueve recursivamente `n - 1` discos desde el origen hasta la torre auxiliar.
3. **Mover el disco inferior:** llama a `Mover(n, ori, dest)` para trasladar el disco más grande disponible al destino.
4. **Completar la transferencia:** mueve los `n - 1` discos de la torre auxiliar al destino.
5. **Contar movimientos:** `crearContador` devuelve métodos que comparten la variable privada `total` mediante un cierre. El contador se incrementa cada vez que se ejecuta `Mover`.

Para `n = 3`, la primera parte de la recursión desciende así:

```text
hanoi(3, A, C, B)
└─ hanoi(2, A, B, C)
   └─ hanoi(1, A, C, B)
      └─ hanoi(0, A, B, C)  ← caso base
```

Al alcanzar ese caso base, los marcos activos del Call Stack (del superior al inferior) son:

```text
hanoi(0, A, B, C)  ← llamada activa
hanoi(1, A, C, B)
hanoi(2, A, B, C)
hanoi(3, A, C, B)
```

Después de retornar de ese caso base, los movimientos de `n = 3` son:

```text
Mover disco 1 de A a C
Mover disco 2 de A a B
Mover disco 1 de C a B
Mover disco 3 de A a C
Mover disco 1 de B a A
Mover disco 2 de B a C
Mover disco 1 de A a C
Total: 7
```

> La carpeta no incluye una captura de pantalla del depurador. El bloque anterior representa los marcos activos del Call Stack para `n = 3`.

## Pruebas

El repositorio no incluye el texto original del enunciado ni ejemplos separados. Se usa `n = 3`, el valor configurado en `index.js`, como caso base; `n = 1` y `n = 4` son casos adicionales.

| Caso | Entrada | Resultado esperado | Resultado obtenido |
| --- | ---: | --- | --- |
| Ejemplo base | `n = 3` | 7 movimientos: `1:A->C`, `2:A->B`, `1:C->B`, `3:A->C`, `1:B->A`, `2:B->C`, `1:A->C`. Total: `7`. | Coincide: se imprimen esos 7 movimientos y `Total: 7`. |
| Propio: un disco | `n = 1` | `1:A->C`. Total: `1`. | Coincide: `1:A->C`. Total: `1`. |
| Propio: cuatro discos | `n = 4` | 15 movimientos. Total: `15`. | Coincide: se producen 15 movimientos y `Total: 15`. |

Los casos adicionales se verificaron con la misma función recursiva y el contador de movimientos.

## Complejidad

- **Temporal: `O(2^n)`.** Para mover `n` discos se resuelven dos subproblemas de `n - 1` y se hace un movimiento: `T(n) = 2T(n - 1) + O(1)`. La cantidad exacta de movimientos es `2^n - 1`.
- **Espacial: `O(n)`.** La profundidad máxima de llamadas recursivas es proporcional a `n`. El contador utiliza espacio constante adicional.

## Ejecución

Desde esta carpeta:

```bash
node index.js
```
