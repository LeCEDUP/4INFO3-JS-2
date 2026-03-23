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
    { nome: "Camisa do Palmeiras", preco: 280 },
    { nome: "Bandeira do Palmeiras", preco: 100 },
    { nome: "Taca do Palmeiras", preco: 1000 },
    { nome: "Mundial do Palmeiras(https://www.amazon.com.br/MONDIAL-Ventilador-Mondial-Super-Power/dp/B09B15RDJ6/ref=asc_df_B09B15RDJ6?mcid=b28fc7255f9c3bd88a9beb7e643f7f06&tag=googleshopp00-20&linkCode=df0&hvadid=710048990096&hvpos=&hvnetw=g&hvrand=10827981345556110273&hvpone=&hvptwo=&hvqmt=&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9102336&hvtargid=pla-1418003331963&hvocijid=10827981345556110273-B09B15RDJ6-&hvexpln=0&language=pt_BR&th=1)", preco: 1951 }
];
console.log("Produtos:", produtos1);
console.log("Produto mais caro:", encontrarProdutoMaisCaro(produtos1)); 

const produtosVazio = [];
console.log("\nProdutos:", produtosVazio);
console.log("Produto mais caro:", encontrarProdutoMaisCaro(produtosVazio));