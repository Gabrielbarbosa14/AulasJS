// map() - é um método de array que cria um novo array com os resultados da chamada de uma função para cada elemento do array original.

const pessoas = [
  { nome: "Alice", idade: 30 },
  { nome: "Bob", idade: 25 },
  { nome: "Charlie", idade: 35 },
];

const nomes = pessoas.map((pessoa) => {
  return {
    nome: pessoa.nome,
  };
});
console.log(nomes);
