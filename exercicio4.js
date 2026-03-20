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

const texto1 = "Hello World! Programando em JavaScript.";
console.log(`Texto: "${texto1}" -> Vogais: ${contarVogais(texto1)}`); 

const texto2 = "preguiça da porra slc ze";
console.log(`Texto: "${texto2}" -> Vogais: ${contarVogais(texto2)}`); 

const texto3 = "pdrlcdsn";
console.log(`Texto: "${texto3}" -> Vogais: ${contarVogais(texto3)}`); 

const texto4 = "";
console.log(`Texto: "${texto4}" -> Vogais: ${contarVogais(texto4)}`); 

const texto5 = "AEIOUaeiou";
console.log(`Texto: "${texto5}" -> Vogais: ${contarVogais(texto5)}`);