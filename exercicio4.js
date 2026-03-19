function contarVogais(texto) {
    const vogais = 'aeiouAEIOU';
    return texto.split('').filter(char => vogais.includes(char)).length;
}
const texto = "Hello World! Programando em JavaScript.";
console.log(contarVogais(texto)); 
