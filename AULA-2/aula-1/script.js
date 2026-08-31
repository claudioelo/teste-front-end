const botoes = document.querySelectorAll(".btn-reacao"); // essa linha substitui a antiga

botoes.forEach(function (botao) {
    let curtiu = false;
    botao.addEventListener("click", botaoclicado);

    function botaoclicado() {
        let texto = this.querySelector("span");
        if (curtiu === false) {
            texto.textContent++;
            curtiu = true;
        } else {
            texto.textContent--;
            curtiu = false;
        }
    }
});

const btnTmaEscuro = document.querySelector(".btn-tema-escuro");

btnTmaEscuro.addEventListener("click", mudaTema);

function mudaTema() {
    const corpoPagina = document.body;
    if (corpoPagina.classList.contains("tema-escuro")) {
        corpoPagina.classList.remove("tema-escuro");
    } else {
        corpoPagina.classList.add("tema-escuro");
    }
}