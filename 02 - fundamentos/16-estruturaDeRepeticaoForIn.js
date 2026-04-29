const pessoa = {
  nome: "Gabriel",
  idade: 16,
  profissão: "Programador",
};

for (const atributo in pessoa) {
  console.log("O atributo " + atributo + "= " + pessoa[atributo]);
}
