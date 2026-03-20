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

const numeros1 = [81635, 96785, 12738, 636, 97785, 436];
console.log(`Array: [${numeros1}] -> Maior número: ${encontrarMaiorNumero(numeros1)}`); 
const numeros2 = [1, 3, 5, 7, 9];
console.log(`Array: [${numeros2}] -> Maior número: ${encontrarMaiorNumero(numeros2)}`); 

const numeros3 = [-101, -53, -25, -18];
console.log(`Array: [${numeros3}] -> Maior número: ${encontrarMaiorNumero(numeros3)}`); 

const numeros4 = [8];
console.log(`Array: [${numeros4}] -> Maior número: ${encontrarMaiorNumero(numeros4)}`);

const numerosVazio = [];
console.log(`Array: [${numerosVazio}] -> Maior número: ${encontrarMaiorNumero(numerosVazio)}`);

