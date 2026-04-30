// For Each é um metodo de array que executa uma função para cada elemento do array

const pessoas = [
  { nome: "Alice", idade: 30 },
  { nome: "Bob", idade: 25 },
  { nome: "Charlie", idade: 35 },
];

pessoas.forEach((pessoa, indice) => {
  console.log(pessoa, indice);
});

//console.log(pessoas[0]);
