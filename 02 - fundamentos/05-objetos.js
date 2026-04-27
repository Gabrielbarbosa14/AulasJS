// Objetos são colções de propriedades, onde cada propriedade é uma associação entre um nome (chave) e um valor.
//  Eles são usados para armazenar e organizar dados relacionados

// criando um objeto
let pessoa = {
  nome: "Gabriel",
  idade: 30,
  profissao: "Desenvolvedor",
  taTrabalhando: true,
  saudacao: function () {
    console.log("Olá, meu nome é " + this.nome);
  },
};

// acessando propriedades
console.log(pessoa.nome); // acessando a propiedade 'nome'
console.log(pessoa.idade);
console.log(pessoa.profissao);
console.log(pessoa.taTrabalhando);
console.log(pessoa); // exibe o objeto completo

pessoa.saudacao(); // chamando o método saudacao
