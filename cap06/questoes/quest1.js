const resp = document.querySelector("pre");
const frm = document.querySelector("form");
const inputClube = document.getElementById("clube")
const btnAdicionar = document.getElementById("btn-adicionar");
const btnListar = document.getElementById("btn-listar");
const btnMontarTabela = document.getElementById("btn-montarTabela")

const clubes = [];

function adicionarClube(){

        const nome = inputClube.value.trim();

        if (nome == ""){
            alert("O campo não foi preenchido")
            inputClube.focus()
            return
        } else {
            clubes.push(nome)
            alert("O campo foi preenchido com sucesso")
        }

        frm.inputClube.value = ""
        frm.inputClube.focus()

}

frm.addEventListener("submit", (event) => {
    event.preventDefault();
    adicionarClube();
});

function listarClubes(){

    if(clubes.length == 0){
        alert("Nenhum clube cadastrado");
        inputClube.focus();
        return;
    }

    resp.innerText = "CLUBES CADASTRADOS\n\n";

    clubes.forEach((clube, indice) => {
        resp.innerText += `${indice + 1}. ${clube}\n`;
    });
}

btnListar.addEventListener("click", listarClubes);

function montarTabela() {
    if(clubes.length == 0){
        alert("Nenhum clube cadastrado")
        frm.inputClube.focus()
        return
    }

    if (clubes.length % 2 !== 0) {
        alert("Não é possivel montar Tabela de confront, pois existe uma quantidade impar de clubes")
        return
    }

    let tabela = "TABELA DE JOGOS\n\n";

    for (let i = 0; i < clubes.length / 2; i++){
        tabela += `${clubes[i]} x ${clubes[clubes.length - 1 - i]}\n`
    } 

    resp.innerText = tabela;
}

btnMontarTabela.addEventListener("click", montarTabela);