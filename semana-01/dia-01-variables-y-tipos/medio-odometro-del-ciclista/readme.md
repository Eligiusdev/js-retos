# Calculadora de Resumen de Recorrido

Un script sencillo en JavaScript que convierte la distancia y el tiempo de un trayecto para generar un resumen estadístico con formato legible (distancia en kilómetros y millas, duración en horas y minutos, y velocidad promedio).

## Funcionalidades

* **Conversión de distancia:** Transforma kilómetros (`km`) a millas (`mi`) redondeando a dos decimales.
* **Formateo de tiempo:** Convierte una cantidad total de minutos al formato estándar de horas y minutos (`h` y `min`).
* **Cálculo de velocidad:** Determina la velocidad media en kilómetros por hora (`km/h`) redondeando a un decimal.
* **Salida formateada:** Imprime en consola una cadena de texto estructurada con todos los datos calculados.

## Requisitos

* Tener instalado [Node.js](https://nodejs.org) (o cualquier navegador web moderno con consola de desarrollador).

## Código JavaScript

```javascript
const km = 42.5;
const minutos = 125;
const kilometrosPorMilla = 0.621371;

const millas = Math.round(km * kilometrosPorMilla * 100) / 100;
const horas = Math.floor(minutos / 60);
const minutosRestantes = minutos % 60;
const velocidadKmH = Math.round((km / (minutos / 60)) * 10) / 10;

const resumen = `Recorrido: ${km} km (${millas} mi) | Duración: ${horas} h ${minutosRestantes} min | Velocidad: ${velocidadKmH} km/h`;

console.log(resumen);
```

## 🛠️ Uso

1. Guarda el código en un archivo llamado `recorrido.js`.
2. Abre tu terminal y ejecuta el siguiente comando:

```bash
node recorrido.js
```

## Ejemplo de salida

Con los valores definidos por defecto (`42.5 km` y `125 minutos`),
la consola mostrará:

```text
Recorrido: 42.5 km (26.41 mi) | Duración: 2 h 5 min | Velocidad: 20.4 km/h
```

## Nota técnica

En el código, la constante `kilometrosPorMilla` (`0.621371`)
representa en realidad el factor de conversión de **millas por
kilómetro**.

**1 km ≈ 0.621371 mi**

Esto permite que la multiplicación `km * kilometrosPorMilla`
arroje el resultado correcto en millas.