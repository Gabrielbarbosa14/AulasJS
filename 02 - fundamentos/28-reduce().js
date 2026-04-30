// reduce() - Reduz um array a um único valor, aplicando uma função a um acumulador e a cada elemento do array (da esquerda para a direita).

const funcionarios = [
  { nome: "Alice", salario: 3000 },
  { nome: "Bob", salario: 2500 },
  { nome: "Charlie", salario: 3500 },
];

// Exemplo 1: Somar os salários dos funcionários

const totalSalarios = funcionarios.reduce((acumulador, funcionario) => {
  return acumulador + funcionario.salario;
}, 0);
console.log(`total de salários: R$ ${totalSalarios}`);
