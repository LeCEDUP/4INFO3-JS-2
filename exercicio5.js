function encontrarProdutoMaisCaro(produtos) {
    if (produtos.length === 0) {
        return "O array de produtos está vazio.";
    }

    let produtoMaisCaro = produtos[0]; 

    for (let i = 1; i < produtos.length; i++) {
        if (produtos[i].preco > produtoMaisCaro.preco) {
            produtoMaisCaro = produtos[i]; 
        }
    }

    return produtoMaisCaro;
}

console.log("\n--- Teste da Função encontrarProdutoMaisCaro ---");

const produtos1 = [
    { nome: "Carpack pokemon", preco: 85 },
    { nome: "Pelucia do Miltank", preco: 240 },
    { nome: "Colheres do  Mega Alakazam", preco: 4000 },
    { nome: "Esqueleto em tamanho real do Rayquaza shine lvl 100 6 ivs perfeitos", preco: 48000000 }
];
console.log("Produtos:", produtos1);
console.log("Produto mais caro:", encontrarProdutoMaisCaro(produtos1)); 

const produtos2 = [
    { nome: "Fóssil do Tyrantrum", preco: 72000 },
    { nome: "DLC básica", preco: 1000 },
    { nome: "Jogo base", preco: 1900 }
];
console.log("\nProdutos:", produtos2);
console.log("Produto mais caro:", encontrarProdutoMaisCaro(produtos2)); 

const produtos3 = [
    { nome: "Pokebola", preco: 649.50 }
];
console.log("\nProdutos:", produtos3);
console.log("Produto mais caro:", encontrarProdutoMaisCaro(produtos3)); 

const produtosVazio = [];
console.log("\nProdutos:", produtosVazio);
console.log("Produto mais caro:", encontrarProdutoMaisCaro(produtosVazio));