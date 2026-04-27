const precoProduto = 50;
const quantidadeComprada = 3;
const desconto = 0.1; // 10% de desconto

const valorTotal = precoProduto * quantidadeComprada;
const valorComDesconto = valorTotal - valorTotal * desconto;

console.log("O valor total a ser pago é: R$" + valorComDesconto.toFixed(2));
