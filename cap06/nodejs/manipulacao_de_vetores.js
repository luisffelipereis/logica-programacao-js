/* Elaborar um programa que leia nome e nota de 'n' alunos até o usuário digitar 'fim'. Após, verifique e exiba a maior nota da turma. Se a maior nota da turma for superior ou igual a 7, exiba os alunos que a obtiveram. Caso contrário, exiba uma mensagem "Não há alunos em destaque na turma" */

const prompt = require("prompt-sync")();

function logica1() {
  
  const alunos = [];
  let nome;

  do {
    nome = prompt("Digite o nome do aluno ou 'fim' para encerrar: ");

    if (nome.toLowerCase() === "fim") {
      /* toLowerCase() é utilizado para garantir que a comparação seja feita de forma case-insensitive, ou seja, não importa se o usuário digitar "FIM", "Fim" ou "fim", todos serão tratados da mesma forma. */
      break;
    }

    let nota = parseFloat(prompt("Digite a nota do aluno: "));

    alunos.push({ nome, nota });
  } while (nome.toLowerCase() !== "fim");

  if (alunos.length === 0) {
    console.log("Nenhum aluno foi registrado.");
    return;
  }

  let maiorNota =
    -1; /* Inicializamos a variável maiorNota com -1 para garantir que qualquer nota válida (0 a 10) será maior que esse valor inicial. */

  /* Laço para encontrar a maior nota da turma */

  for (const aluno of alunos) {
    if (aluno.nota > maiorNota) {
      maiorNota = aluno.nota;
    }
  }

  console.log(`A maior nota da turma é: ${maiorNota}`);

  if (maiorNota >= 7) {
    /* Esse laço encontra os alunos com maior nota */

    for (const aluno of alunos) {
      if (aluno.nota === maiorNota) {
        console.log(`Aluno destaques: ${aluno.nome}`);
      }
    }
  } else {
    console.log("Não há alunos em destaque na turma")
  }
}

/* Lógica 2, para o mesmo problema */

function logica2(){

  const alunos = [];

  console.log("Informe os alunos. Após, digite 'Fim' no nome para sair")

  do {
    const nome = prompt("Nome: ")
    if(nome == "Fim"){
      break
    }
   
    const nota = Number(prompt("Nota: "))
    alunos.push({nome, nota})
    console.log("Ok! Aluno(a) cadastrado(a)...")
  } while(true)

  console.log("-".repeat(40))
  const maior = alunos.reduce((a, b) => Math.max(a, b.nota), 0)  
  console.log(`Maior Nota: ${maior}`)
  if(maior >= 7) {
    const destaques = alunos.filter(aluno => aluno.nota == maior)
    for (const destaque of destaques){
      console.log(`- ${destaque.nome}`)
    }
  } else {
    console.log("Não há alunos em destaque na turma")
  }
} 

logica2();

