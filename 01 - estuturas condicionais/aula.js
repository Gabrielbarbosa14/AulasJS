// if estruturas condicionais
const numero = 1;
const numeroPar = numero % 2 === 0;
if (numeroPar) {
  console.log("O número é par");
} else {
  console.log("O número é ímpar");
}

const idade = 78;
if (idade < 18) {
  console.log("Você é menor de idade");
} else if (idade >= 18 && idade < 60) {
  console.log("Você é adulto");
} else {
  console.log("Você é idoso");
}
