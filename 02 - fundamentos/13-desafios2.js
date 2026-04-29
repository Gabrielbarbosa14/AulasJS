// desafio 1
let dia = 2;

switch (dia) {
  case 0:
    console.log("É segunda-feira");
    break;
  case 1:
    console.log("É terça-feira");
    break;
  case 2:
    console.log("É quarta-feira");
    break;
  case 3:
    console.log("É quinta-feira");
    break;
  case 4:
    console.log("É sexta-feira");
    break;
  case 5:
    console.log("É sabado");
    break;
  case 6:
    console.log("É domingo");
    break;
  default:
    console.log("Esse número não conresponde a nenhum dia");
}

/*let diaSemana = Math.floor(Math.random() * 7);
let nomeDia;

switch (diaSemana) {
  case 0:
    nomeDia = "Hoje é Domingo";
    break;
  case 1:
    nomeDia = "Hoje é Segunda-Feira";
    break;
  case 2:
    nomeDia = "Hoje é Terça-Feira";
    break;
  case 3:
    nomeDia = "Hoje é Quarta-Feira";
    break;
  case 4:
    nomeDia = "Hoje é Quinta-Feira";
    break;
  case 5:
    nomeDia = "Hoje é Sexta-Feira";
    break;
  case 6:
    nomeDia = "Hoje é Sabado";
    break;
  default:
    nomeDia = "Numero inválido, não existe mais dias de semana";
    console.log(nomeDia);
}
*/
//desafio 2
let num = 10;

if (num > 10 && num < 20) {
  console.log("O número está entre 10 e 20");
} else if (num == 5) {
  console.log("Seu número é igual a 5");
} else {
  console.log("Seu número é nada");
}

// Colocar o ">=" e "<=" no if do desafio 2 e o duplo igual no else if

let nome = "Gabriel";
let sobreNome = "Barbosa";

if (nome === sobreNome) {
  console.log("Os nomes são iguais");
} else {
  console.log("Os nomes são diferentes");
}
