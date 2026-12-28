const frm = document.querySelector("form");
const resp = document.querySelector("span");

frm.addEventListener("submit", (e) => {
    e.preventDefault()
    const fruta = frm.inFruta.value.toUpperCase() // conteúdo do campo em Maiúsculas.

    let resposta = "" //strings que irá conter a resposta

    for (const letra of fruta){
        if(letra == fruta.charAt(0)){ //se letra igual a letra inicial da string...
            resposta += fruta.charAt(0) // adiciona a letra inicial
        } else {
            resposta += "_ " //senão, adiciona o sublinhado.
        }
    }

    resp.innerText = resposta //exibe a resposta
    frm.inFruta.value = "*".repeat(fruta.length) // preencha com "*", conforme o tamanho.

})
