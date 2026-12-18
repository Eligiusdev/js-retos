function hanoi(n, ori, dest, aux, Mover) {
    if (n === 0) {
        return;
    }
    hanoi(n - 1, ori, aux, dest, Mover);
    Mover(n, ori, dest);
    hanoi(n - 1, aux, dest, ori, Mover);
}
function crearContador() {
    let total = 0;
    return {
        incrementar: function () {
            total++;
        },
        valor: function () {
            return total;
        }
    };
}
const n = 3;
const imprimir = true;
const contador = crearContador();

hanoi(n, "A", "C", "B", function (disco, ori, dest) {
    contador.incrementar();

    if (imprimir && n <= 10) {
        console.log(`Mover disco ${disco} de ${ori} a ${dest}`);
    }
});

console.log(`Total: ${contador.valor()}`);
console.assert(contador.valor() === 2 ** n - 1);