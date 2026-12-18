function esDigito(caracter) {
  if (typeof caracter !== "string" || caracter.length !== 1) {
    return false;
  }

  return caracter >= "0" && caracter <= "9";
}

const valorCaracter = (caracter, posicion) => {
  if (typeof caracter !== "string" || caracter.length !== 1) {
    return null;
  }

  if (caracter.toUpperCase() === "X" && posicion === 9) {
    return 10;
  }

  if (esDigito(caracter)) {
    return Number(caracter);
  }

  return null;
};

function esIsbn10Valido(isbn) {
  if (typeof isbn !== "string" || isbn.length !== 10) {
    return false;
  }

  let suma = 0;

  for (let i = 0; i < isbn.length; i += 1) {
    const valor = valorCaracter(isbn[i], i);

    if (valor === null) {
      return false;
    }

    suma += valor * (10 - i);
  }

  return suma % 11 === 0;
}

console.assert(esDigito("0") === true, 'esDigito("0") debe ser true');
console.assert(esDigito("9") === true, 'esDigito("9") debe ser true');
console.assert(esDigito("x") === false, 'esDigito("x") debe ser false');
console.assert(esDigito("12") === false, 'esDigito("12") debe ser false');

console.assert(valorCaracter("8", 0) === 8, 'valorCaracter("8", 0) debe ser 8');
console.assert(valorCaracter("X", 9) === 10, 'valorCaracter("X", 9) debe ser 10');
console.assert(valorCaracter("x", 9) === 10, 'valorCaracter("x", 9) debe ser 10');
console.assert(valorCaracter("X", 0) === null, 'valorCaracter("X", 0) debe ser null');
console.assert(valorCaracter("A", 9) === null, 'valorCaracter("A", 9) debe ser null');

console.assert(esIsbn10Valido("0306406152") === true, "ISBN 0306406152 debe ser válido");
console.assert(esIsbn10Valido("123456789X") === true, "ISBN 123456789X debe ser válido");
console.assert(esIsbn10Valido("0306406153") === false, "ISBN 0306406153 debe ser inválido");
console.assert(esIsbn10Valido("12345") === false, "Un ISBN corto debe ser inválido");
console.assert(esIsbn10Valido("X123456789") === false, "X al inicio debe ser inválida");
console.assert(esIsbn10Valido("0000000000") === true, "ISBN de ceros debe ser válido");
console.assert(esIsbn10Valido("123456789x") === true, "ISBN con x minúscula debe ser válido");
