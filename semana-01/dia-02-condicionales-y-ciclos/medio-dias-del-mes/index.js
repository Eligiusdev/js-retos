const mes = Number("2");
const age = Number("2024");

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

    switch (mes) {
        case 1:
        case 3:
        case 5:
        case 7:
        case 8:
        case 10:
        case 12:
            console.log(31);
            break;


        case 4:
        case 6:
        case 9:
        case 11:
            console.log(30);
            break;


        case 2:
            console.log(esBisiesto ? 29 : 28);
            break;


        default:
            console.log("Entrada inválida: el mes debe estar entre 1 y 12");
    }
    
}

   