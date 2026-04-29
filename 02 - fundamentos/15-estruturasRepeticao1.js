// Estrutura de repetição 1
// for

// Inicialização; condição de parada; Incremento/Decremento
for (let i = 0; i < 10; i++) {
  console.log("Executando o for: " + i);
}
// ";" se lê "enquanto"

const listaDeEmails = [
  "gabriellindo@gmail.com",
  "josemataporco@hotmail.com",
  "paodeforma@gmai.com",
];

for (let i = 0; i < listaDeEmails.length; i++) {
  console.log("Enviando email para " + listaDeEmails[i]);
}
