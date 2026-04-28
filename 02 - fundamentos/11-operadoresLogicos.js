// Operadores Lógicos

// && - AND (E lógico): Retorna true se ambos os operadores forem verdadeiros.
// || - OR (Ou lógico): Retorna true se pelo menos um dos operadores for verdadeiro.
// !  NOT (NÃO lógico): Inverte o valor lógico do operando.

//Exemplo do operador E (&&)
let x = -5;
let y = 10;

if (x > 0 && y > 0) {
  console.log("Ambos, x e y, são maiores que 0");
} else {
  console.log("Pelo menos um dos valores é falso");
}

// Exemplo do operador OU lógico (||)

let a = -3;
let b = 7;

if (a > 0 || b > 0) {
  console.log("Pelo menos um dos valores é maior que zero.");
} else {
  console.log("Nenhum dos valores é maior que zero");
}

//Exemplo do operador NÃO lógico (!)
let souDesenvolvedor = true;

if (!souDesenvolvedor) {
  console.log("Eu não sou desenvolvedor");
} else {
  console.log("Eu sou desenvolvedor");
}
