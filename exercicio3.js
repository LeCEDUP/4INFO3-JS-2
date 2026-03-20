function verificarStatusAluno(aluno) {
    let status;

    if (aluno.nota >= 7) {
        status = "Aprovado";
    } else if (aluno.nota >= 5 && aluno.nota < 7) {
        status = "Recuperação";
    } else {
        status = "Reprovado";
    }

    return `${aluno.nome}: ${status}`;
}

console.log("\n--- Teste da Função verificarStatusAluno ---");

const aluno1 = { nome: "Talia", nota: 4.8 };
console.log(verificarStatusAluno(aluno1)); 

const aluno2 = { nome: "Fabio", nota: 10.0 };
console.log(verificarStatusAluno(aluno2)); 

const aluno3 = { nome: "Amanda", nota: 9.3 };
console.log(verificarStatusAluno(aluno3)); 

const aluno4 = { nome: "Marcos", nota: 3.8 };
console.log(verificarStatusAluno(aluno4)); 

const aluno5 = { nome: "Rafaela", nota: 5.8 };
console.log(verificarStatusAluno(aluno5)); 

const aluno6 = { nome: "Davi", nota: 6.6 };
console.log(verificarStatusAluno(aluno6));