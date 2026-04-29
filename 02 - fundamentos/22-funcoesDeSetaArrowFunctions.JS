// Funções de seta (Arrow functions) são uma forma mais consisa de escrever
//funções em JavaScript tendo uma sintaxe mais curta em comparação com as funções tradicionais

//Exemplo 1: Função de seta simples
const saudacao = () => {
  return "Olá mundo";
};

console.log(saudacao());

// Exemplo 2:
const soma = (a, b) => {
  return a + b;
};
console.log(soma(89, 1));

// Exemplo 3:
const multiplicacao = (a, b) => a * b;
console.log(multiplicacao(2, 3));
