const valordoKWH = 0.5;
const consumoMedio = 10;
const taxaAdicional = 5;

const valorTotal = consumoMedio * valordoKWH + taxaAdicional;
console.log("O valor total a ser pago pela conta de energia é: R$" + valorTotal.toFixed(2));