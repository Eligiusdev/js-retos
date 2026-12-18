function primos (num) {
    let primos = [];
    for (let i = 2; i <= num; i++) {
        let esPrimo = true;
        for (let j = 2; j < i; j++) {
            if (i % j === 0) {
                esPrimo = false;
                break;
            }
        }
        if (esPrimo) {
            primos.push(i);
        }
    }
    return primos;
}

function primosGemelos(num) {
    const primosArray = primos(num);
    const gemelos = [];

    for (let i = 0; i < primosArray.length - 1; i++) {
        if (primosArray [i + 1] - primosArray[i] === 2) {
            gemelos.push([primosArray[i], primosArray[i + 1]]);
        }
    }
    return gemelos;
}

for (const numero of numeros) {
    
}