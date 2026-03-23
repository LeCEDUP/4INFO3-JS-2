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

const aluno1 = { nome: "Berna", nota: 3.2 };
console.log(verificarStatusAluno(aluno1)); 

const aluno2 = { nome: "Marlon", nota: 10.0 };
console.log(verificarStatusAluno(aluno2)); 

const aluno3 = { nome: "Pedro", nota: 8.3 };
console.log(verificarStatusAluno(aluno3)); 

const aluno4 = { nome: "João", nota: 2.1 };
console.log(verificarStatusAluno(aluno4)); 

const aluno5 = { nome: "Rafael", nota: 7.8 };
console.log(verificarStatusAluno(aluno5)); 