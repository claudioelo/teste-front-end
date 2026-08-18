const botoes = document.querySelectorAll("button");

botoes.forEach(function (botao) {
    let curtie = false;
    botao.addEventListener("click", botaoclicado);


    function botaoclicado() {
        console.log("fui clicado");
        let texto = this.querySelector("span");
        if (curtiu === false) {

        }
        texto.textContent++;
    }
});