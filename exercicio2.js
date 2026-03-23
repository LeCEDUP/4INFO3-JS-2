function somarPares(numeros) {
    let soma = 0; 

    for (let i = 0; i < numeros.length; i++) {       
        if (numeros[i] % 2 === 0) {
            soma += numeros[i]; 
        }
    }

    return soma;
}

console.log("\n--- Teste da Função somarPares ---");

const numeros1 = [65, 84, 13, 56, 78];
console.log(`Array: [${numeros1}] -> Soma dos pares: ${somarPares(numeros1)}`); 