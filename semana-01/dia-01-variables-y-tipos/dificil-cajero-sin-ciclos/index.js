const monto = 187000;

const denominacion100000 = 100_000;
const denominacion50000 = 50_000;
const denominacion20000 = 20_000;
const denominacion10000 = 10_000;
const denominacion5000 = 5_000;
const denominacion2000 = 2_000;
const denominacion1000 = 1_000;

let restante = monto;

const b100 = Math.floor(restante / denominacion100000);
restante %= denominacion100000;
const b50 = Math.floor(restante / denominacion50000);
restante %= denominacion50000;
const b20 = Math.floor(restante / denominacion20000);
restante %= denominacion20000;
const b10 = Math.floor(restante / denominacion10000);
restante %= denominacion10000;
const b5 = Math.floor(restante / denominacion5000);
restante %= denominacion5000;
const b2 = Math.floor(restante / denominacion2000);
restante %= denominacion2000;
const m1 = Math.floor(restante / denominacion1000);
restante %= denominacion1000;

let totalPiezas = 0;
totalPiezas += b100;
totalPiezas += b50;
totalPiezas += b20;
totalPiezas += b10;
totalPiezas += b5;
totalPiezas += b2;
totalPiezas += m1;

console.log(`100.000 pesos x${b100}`);
console.log(`50.000 pesos x${b50}`);
console.log(`20.000 pesos x${b20}`);
console.log(`10.000 pesos x${b10}`);
console.log(`5.000 pesos x${b5}`);
console.log(`2.000 pesos x${b2}`);
console.log(`1.000 pesos x${m1}`);
console.log(`Total piezas: ${totalPiezas}`);
