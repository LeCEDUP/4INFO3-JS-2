function contarVogais(texto) {
    let contador = 0;
    const vogais = "aeiouAEIOU";

    for (let i = 0; i < texto.length; i++) {
        const caractere = texto[i];
        if (vogais.includes(caractere)) {
            contador++;
        }
    }

    return contador;
}

console.log("\n--- Teste da Função contarVogais ---");

const texto1 = "Vai porcada, mata tudo os coringao!.";
console.log(`Texto: "${texto1}" -> Vogais: ${contarVogais(texto1)}`); 