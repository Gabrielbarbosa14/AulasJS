let pessoa = {
  nome: "Gabriel",
  idade: 30,
  profissao: "Desenvolvedor",
  taTrabalhando: true,
  saudacao: function () {
    console.log("Olá, meu nome é " + this.nome);
  },
};

// modificando propriedades
pessoa.idade = 31;
pessoa.profissao = "Engenheiro de Software";

console.log(pessoa);

// adicionando novas propriedades
pessoa.cidade = "Arapiraca";
console.log(pessoa);

// deletando propriedades
delete pessoa.taTrabalhando;
console.log(pessoa);
