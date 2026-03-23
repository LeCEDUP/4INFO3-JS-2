function encontrarMaiorNumero(numeros) {
    if (numeros.length === 0) {
        return "O array está vazio.";
    }

    let maior = numeros[0]; 

    for (let i = 1; i < numeros.length; i++) {
        if (numeros[i] > maior) {
            maior = numeros[i]; 
        }
    }

    return maior;
}

console.log("\n--- Teste da Função encontrarMaiorNumero ---");

const numeros1 = [57, 84, 23, 67, 74];
console.log(`Array: [${numeros1}] -> Maior número: ${encontrarMaiorNumero(numeros1)}`); 

const numerosVazio = [];
console.log(`Array: [${numerosVazio}] -> Maior número: ${encontrarMaiorNumero(numerosVazio)}`);