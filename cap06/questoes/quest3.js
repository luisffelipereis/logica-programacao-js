const forms = document.querySelector("form");

const btnListar = document.getElementById("btn-Listar")

const btnAprovados = document.getElementById("btn-Aprovados");

const resp = document.querySelector("pre");


const candidatos = [];


function adicionarCandidatos(e){

    e.preventDefault()

    const nome = forms.name.value;
    const acertos = Number(forms.acertos.value);

    candidatos.push({nome, acertos});

    listarCandidatos()

    forms.name.value = ""
    forms.acertos.value = ""
    forms.name.focus()

}


function listarCandidatos(){
    
    let lista = ""
    
    if(candidatos.length == 0){
        resp.innerText = "Nenhum candidato foi registrado"
        return
    }
    
    candidatos.forEach(candidato => {
        lista += `${candidato.nome} - ${candidato.acertos} acertos\n`
    });
    
    resp.innerText = lista;
}


function candidatosAprovados(){

    let lista = ""
    const notaMinima = Number(prompt("Informe a nota mínima de acertos para aprovação da 2º etapa:"));

    const aprovados = candidatos.filter(num => num.acertos >= notaMinima)
    
    aprovados.sort((a, b) => b.acertos - a.acertos )

    aprovados.forEach(candidato => {
        lista += `${candidato.nome} - ${candidato.acertos} acertos\n`

    })

    
    
    resp.innerText = lista;


    if(aprovados.length == 0){
        resp.innerText = "Nenhum candidato aprovado"
    }

}

forms.addEventListener("submit", adicionarCandidatos)

btnListar.addEventListener("click", listarCandidatos)

btnAprovados.addEventListener("click", candidatosAprovados);