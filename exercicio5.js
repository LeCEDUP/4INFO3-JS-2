function encontrarProdutoMaisCaro(produtos) {
    return produtos.reduce((maisCaro, produto) => 
        produto.preco > maisCaro.preco ? produto : maisCaro
    );
}

const produtos = [
    { nome: "Teclado Mecânico", preco: 350 },
    { nome: "Monitor Ultrawide", preco: 1500 },
    { nome: "Mouse Gamer", preco: 120 },
    { nome: "Webcam Full HD", preco: 200 }
];

console.log(encontrarProdutoMaisCaro(produtos));

