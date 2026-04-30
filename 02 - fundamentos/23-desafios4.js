// Desafio 1
const ePar = (a) => a % 2 === 0;

console.log(ePar(2));
console.log(ePar(27));

// Desafio 2

let numeros = [2, 3, 4, 57, 35];

const media = (numeros) => numeros.reduce((a, b) => a + b, 0) / numeros.length;
console.log(media(numeros));

// Desafio 3

const maior = (texto) => texto.toUpperCase();
console.log(maior("Gabriel"));

ou;

function converterParaMaiuscula(str) {
  return str.tuUpperCase();
}

console.log(converterParaMaiuscula("Olá, mundo!"));
console.log(converterParaMaiuscula("JavaScript é incrivel!!"));

// Desafio 4

const ehPrimo = (num) => {
  if (num <= 1) return false;

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }

  return true;
};

console.log(ehPrimo(7));
console.log(ehPrimo(10));
console.log(ehPrimo(2));
