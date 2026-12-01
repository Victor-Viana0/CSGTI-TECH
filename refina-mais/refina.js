// Projeto Refina Mais Brasil (5N)
// CSGTI-TECH

document.addEventListener("DOMContentLoaded", function () {

    const perguntas = document.querySelectorAll(".pergunta");

    perguntas.forEach(function (pergunta) {

        pergunta.addEventListener("click", function () {

            const resposta = pergunta.nextElementSibling;

            const aberta =
                pergunta.getAttribute("aria-expanded") === "true";

            pergunta.setAttribute("aria-expanded", !aberta);

            resposta.hidden = aberta;

        });

    });

});