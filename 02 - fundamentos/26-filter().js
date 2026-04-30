// filter() - filtra os elementos de um array com base em uma condição
// e retorna um novo array com os elementos que atendem a essa condição.

const pessoas = [
  { nome: "Alice", idade: 17 },
  { nome: "Bob", idade: 25 },
  { nome: "Charlie", idade: 35 },
];

const pessoasMaioresDeIdade = pessoas.filter((pessoa) => pessoa.idade >= 18);
console.log(pessoasMaioresDeIdade);
