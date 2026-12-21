
const form = document.querySelector("#form");
const btnAdicionar = document.getElementById("btnAdicionar");
const btnVerificar = document.getElementById("btnVerificar");
const resp = document.querySelector("#resp");

const numeros = [];

function adicionarNumero() {
    const num = Number(form.number.value);

    if (form.number.value === "") {
        resp.innerText = "Informe um número!";
        return;
    }

    if (numeros.includes(num)) {
        resp.innerText = "Esse número já foi registrado, insira outro.";
        return;
    }

    numeros.push(num);

    resp.innerText = `Números registrados: ${numeros.join(", ")}\nQuantidade de números: ${numeros.length}`;

    form.number.value = "";
    form.number.focus();
}

function verificarOrdem() {
    if (numeros.length === 0) {
        resp.innerText = "Adicione números antes de verificar a ordem.";
        return;
    }

    for (let i = 0; i < numeros.length - 1; i++) {
        if (numeros[i] > numeros[i + 1]) {
            resp.innerText = `Números registrados: ${numeros.join(", ")}\nOs números não estão em ordem crescente.`;
            return;
        }
    }

    resp.innerText = `Números registrados: ${numeros.join(", ")}\nOs números estão em ordem crescente.`;
}

btnAdicionar.addEventListener("click", adicionarNumero);
btnVerificar.addEventListener("click", verificarOrdem);
