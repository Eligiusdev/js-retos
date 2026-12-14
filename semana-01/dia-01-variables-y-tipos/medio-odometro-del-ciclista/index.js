const km = 42.5;
const minutos = 125;
const kilometrosPorMilla = 0.621371;

const millas = Math.round(km * kilometrosPorMilla * 100) / 100;
const horas = Math.floor(minutos / 60);
const minutosRestantes = minutos % 60;
const velocidadKmH = Math.round((km / (minutos / 60)) * 10) / 10;

const resumen = `Recorrido: ${km} km (${millas} mi) | Duración: ${horas} h ${minutosRestantes} min | Velocidad: ${velocidadKmH} km/h`;

console.log(resumen);