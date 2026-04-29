// Funções anonimas
// São funções sem nome, geralmente atribuida a variedades ou passadas
// como argumentos para outras funções.

// Exemplo1: Atribuindo uma função anônima a uma variável
const saudacao = function (nome) {
  return `Olá, &{nome}!`;
};

console.log(saudacao("Maria")); //Saída: Olá, Maria!

//Exemplo 2: Passando uma função anÔnima como argumento para outra função
setTimeout(function () {
  console.log("Essa mensagem será exibida após 2 segundos");
}, 2000);
