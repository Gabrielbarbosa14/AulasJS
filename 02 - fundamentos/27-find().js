// find() - Retorna o valor do primeiro elemento do array que satisfizer a função de teste fornecida. Caso contrário, undefined é retornado.

const pessoas = [
  { nome: "Alice", idade: 30 },
  { nome: "Bob", idade: 25 },
  { nome: "Charlie", idade: 35 },
];

const pessoaEncontrada = pessoas.find((pessoa) => pessoa.nome === "Bob");
console.log(pessoaEncontrada);
