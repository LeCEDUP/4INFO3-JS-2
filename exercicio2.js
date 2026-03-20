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

const numeros1 = [486401, 605498, 50884, 97468, 3497, 155641, 765347, 7542, 6425234, 163454];
console.log(`Array: [${numeros1}] -> Soma dos pares: ${somarPares(numeros1)}`); 

const numeros2 = [23, 30, 53, 99, 45];
console.log(`Array: [${numeros2}] -> Soma dos pares: ${somarPares(numeros2)}`); 

const numeros3 = [93, 65, 12];
console.log(`Array: [${numeros3}] -> Soma dos pares: ${somarPares(numeros3)}`); 

const numeros4 = [];
console.log(`Array: [${numeros4}] -> Soma dos pares: ${somarPares(numeros4)}`); 

const numeros5 = [-76, -98, 32, 60, 103];
console.log(`Array: [${numeros5}] -> Soma dos pares: ${somarPares(numeros5)}`);