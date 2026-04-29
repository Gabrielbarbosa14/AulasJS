// Desafio 1 Arrays
const frutas = ["banana", "jaca", "maçã", "manga", "uva"];
console.log(frutas.length);

// Desafio 2
for (let i = 0; i < frutas.length; i++) {
  console.log(frutas[i]);
}

// Desafio 03 for...in
let usuario = {
  nome: "Gabriel",
  email: "gabriellindo@gmail.com",
};
for (let chave in usuario) {
  console.log(chave + ": " + usuario[chave]);
}

// Desafio 4 for...of
for (let fruta of frutas) {
  console.log(fruta);
}

// Desafio 5
function encontrarFruta(fruta) {
  for (i = 0; i < frutas.length; i++) {
    if (frutas[i] === fruta) {
      return "Fruta encontrada";
    }
  }
  return "Fruta não encontrada";
}
console.log(encontrarFruta("banana"));
console.log(encontrarFruta("coco"));
