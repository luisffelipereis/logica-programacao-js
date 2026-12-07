/* Elaborar um programa que leia nome e nota de 'n' alunos até o usuário digitar 'fim'. Após, verifique e exiba a maior nota da turma. Se a maior nota da turma for superior ou igual a 7, exiba os alunos que a obtiveram. Caso contrário, exiba uma mensagem "Não há alunos em destaque na turma" */

const prompt = require("prompt-sync")();

function logicaa1() {
  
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

function logicaa2(){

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

// logicaa1();
// logicaa2();


/*Elaborar um programa que leia nome e idade de 'n' clientes de um banco (até ser digitado 'fim' no nome). Após, classifique e exiba os clientes em 2 grupos: preferencial (a partir de 60 anos) e fila normal (até 59 anos). Informe a ordem de atendimento em cada grupo de acordo com a chegada dos clientes. */

function logicab1(){

  const clientes = []
  const preferencial = []
  const normal = []

  do {
    const nome = prompt("Digite o nome do cliente ou 'fim' para encerrar: ").trim();

    if (nome.toLowerCase() == "fim"){
      break
    }

    const idade = Number(prompt("Digite a idade do cliente: "))

    
    
    if(idade >= 60){
      preferencial.push({ nome, idade});
    } else {
      normal.push({ nome, idade });
    }

    clientes.push({nome, idade})    
    
  } while(true)

  console.log("----------FILA PREFERENCIAL----------")
  preferencial.forEach((cliente, indice) => {
    console.log(`${indice + 1}º - ${cliente.nome} - ${cliente.idade} anos.`)
  })

  console.log("----------FILA NORMAL----------")
  normal.forEach((cliente, indice) => {
    console.log(`${indice + 1}º - ${cliente.nome} - ${cliente.idade} anos.`)
  })
}

function logicab2(){
  console.log("Informe os clientes em ordem de chegada ou 'Fim' no nome para sair")

  const clientes = []

  do {
    const nome = prompt("Nome: ")
    if (nome == "Fim") {
      break
    }

    const idade = Number(prompt("Idade: "))
    clientes.push({nome, idade})
    console.log("Ok! Cliente inserido na fila...")

  } while (true)

  console.log("\nFila Preferencial")
  console.log("-".repeat(40))
  const filaPref = clientes.filter(cliente => cliente.idade >= 60)
  filaPref.forEach((fila, i) => {
    console.log(`${i + 1}. ${fila.nome}`)
  })
  console.log("\nFila Normal")
  console.log("-".repeat(40))
  const filaNormal = clientes.filter((cliente, i) => cliente.idade < 60)
  filaNormal.forEach((fila, i) => {
    console.log(`${i + 1}. ${fila.nome}`)
  })

}

// logicab1()
// logicab2()

/* C) Elaborar um programa que simule saques em um caixa eletrônico de um banco. Ler o valor solicitado por clientes até ser digitado 0. Sabendo que o caixa dispõe apenas de notas de 10, exiba após cada leitura se o saque é valido ou inválido. Ao final, listar os saques válidos e a soma dos saques. Exiba também o número de saques inválidos. */


function logicac1(){
  const caixaEletronico = []

  let saquesInvalidos = 0
  do {
    const valor = Number(prompt("Digite o valor do saque (0 para encerrar): "))

    if (valor == 0) {
    break
    } 

    if (valor % 10 == 0) {
    caixaEletronico.push(valor)
    console.log(`Saque de R$ ${valor.toFixed(2)} realizado com sucesso!`);
    } else {
    saquesInvalidos++
    console.log(`Saque de R$ ${valor.toFixed(2)} inválido! O caixa só possui notas de R$ 10,00.`);
    }
  } while(true)

  console.log("-".repeat(40))
  console.log("Saques válidos")
  caixaEletronico.forEach((saque, i) => {
    console.log(`${i + 1}º saque válido - ${saque.toFixed(2)}`)
  })

  console.log("-".repeat(40))
  const soma = caixaEletronico.reduce((acumulador, num) => acumulador + num, 0)
  console.log(`Valor total de saque: ${soma.toFixed(2)}`)
  
  console.log("-".repeat(40))
  console.log(`Quantidade de saques inválidos: ${saquesInvalidos}`)
}

function logicac2(){

  console.log("Informe o valor dos saques ou 0 para sair")
  const saques = []
  do {
    const valor = Number(prompt("Saque R$: "))
    if (valor == 0){
      break
    }
    saques.push(valor)
    if(valor % 10 == 0){
      console.log("Saque Realizado com Sucesso")
    } else {
      console.log("Erro... Valor Inválido (deve ser múltiplo de 10)")
    }
  } while(true)

  console.log("\nSaques Válidos")
  console.log("-".repeat(40))
  const saquesValidos = saques.filter(saque => saque % 10 == 0)
  for (const saque of saquesValidos){
    console.log(saque.toFixed(2))
  }
  console.log("-".repeat(40))
  const totalSacado = saquesValidos.reduce((total, saque) => total + saque, 0)
  console.log(`Total dos Saques: R$ ${totalSacado.toFixed(2)}`)

  const saquesInvalidos = saques.length - saquesValidos.length
  console.log(`\nNº de Tentativas de Saques (saques inválidos): ${saquesInvalidos}`)
}

// logicac1()
//logicac2()