let precoCombustivel = 10;
let gastoPorKM = 0.5;
let distancia = 100;

let gastoTotal = (distancia / gastoPorKM) * precoCombustivel;
console.log("O gasto total com combustível é: R$" + gastoTotal.toFixed(4));
