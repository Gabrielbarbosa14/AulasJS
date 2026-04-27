const precoetanol = 4.5;
const precogasolina = 5.89;
const tipoCombustivel = "gasolina";
const gastoMedio = 10;
const distancia = 112;

if (tipoCombustivel === "etanol") {
  varlorGasto = (distancia / gastoMedio) * precoetanol;
} else {
  varlorGasto = (distancia / gastoMedio) * precogasolina;
}

console.log(
  "O valor gasto para realizar esta viagem é: R$" + varlorGasto.toFixed(2),
);
