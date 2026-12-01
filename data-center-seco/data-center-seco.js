document.addEventListener("DOMContentLoaded", function() {

    const perguntas =
        document.querySelectorAll(".faq-pergunta");

    perguntas.forEach(function(pergunta) {

        pergunta.addEventListener("click", function() {

            const resposta = document.getElementById(
                pergunta.getAttribute("aria-controls")
            );

            const aberta = resposta.classList.toggle(
                "ativa"
            );

            pergunta.setAttribute(
                "aria-expanded",
                String(aberta)
            );

        });

    });

});