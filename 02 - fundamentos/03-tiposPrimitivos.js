// tipos primitivos
// string, number, boolean, undefined, null, symbol

//string: representa uma sequencia de caracteres
let nome = "Gabriel Barbosa";
let nome2 = "Gabigol";
let nome3 = "Gabi";
let nome4 = `Biel`;

//number: representa um numero, seja inteiro ou decimal
let idade = 29;
let peso = 83.5;

//boolean: representa um valor lógico, que pode ser
//verdadeiro (true) ou falso (false)
let isStudent = true;
let isMarried = false;

let eEstudante = true;
let eCasado = false;

//undefined: representa uma variável que foi declarada, mas ainda não foi atribuída um valor
let endereco;
let telefone;
console.log(endereco); // undefined

//null: representa a ausência intencional de um valor
let salario = null;

//symbol: representa um valor único e imutável, geralmente usado como identificador
let id = Symbol("id");
let outroId = Symbol("id");

console.log(nome);
console.log(nome2);
console.log(nome3);
console.log(nome4);
console.log(idade);
console.log(isStudent);
console.log(isMarried);
console.log(eEstudante);
console.log(eCasado);
console.log(salario);
console.log(id);
console.log(outroId);
console.log(id === outroId); // false, pois cada símbolo é único
