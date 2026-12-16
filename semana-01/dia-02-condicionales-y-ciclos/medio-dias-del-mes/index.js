const mes = Number(prompt("Ingrese el mes:"));
const age = Number(prompt("Ingrese el año:"));

if (Number.isNaN(mes)) {
    console.log("Entrada inválida: el mes debe ser un número");
} else if (mes < 1 || mes > 12 || mes % 1 !== 0) {
    console.log("Entrada inválida: el mes debe estar entre 1 y 12");
} else if (Number.isNaN(age)) {
    console.log("Entrada inválida: el año debe ser un número");
} else if (age <= 0 || age % 1 !== 0) {
    console.log("Entrada inválida: el año debe ser un entero positivo");
} else {
    const esBisiesto = (age % 4 === 0 && age % 100 !== 0) || age % 400 === 0;

    
}