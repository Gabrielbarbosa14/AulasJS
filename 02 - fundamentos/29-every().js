// every () - Verifica se todos os elementos do array satisfazem uma condiçãos
// retorna true se todos os elementos satisfizerem a condição, caso contrário, retorna false.

const alunos = [
  { nome: "Alice", nota: 7.5 },
  { nome: "Bob", nota: 8.0 },
  { nome: "Charlie", nota: 6.0 },
];

const todosAprovados = alunos.every((aluno) => aluno.nota >= 7); //receber objeto nota
console.log(todosAprovados);
