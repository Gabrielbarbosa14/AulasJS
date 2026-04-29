// Estrutura de repeitção for...of
// O for...of é uma estrutura de repetição introduzida no ECMAScript
// 2015 que permite ierar sobre elementos de objetos iteráveis, como arrays, strings, mapas, conjuntos, entre outros.

//Exemplo de uso do for...of com um array
const listaDeEmails = [
  "gabriellindo@gmail.com",
  "joaocagao@hotmail.com",
  "pedrodopneu@gmail.com",
];

for (let email of listaDeEmails) {
  //  console.log(`Enviando email para: ${email}`);
  console.log("Enviando email para: " + email);
}

// Exemplo de uso do for...of com uma string
const nome = "Gabriel Barbosa";
for (let char of nome) {
  console.log(char);
}
