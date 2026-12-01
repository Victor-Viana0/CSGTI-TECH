document.addEventListener("DOMContentLoaded", function() {

    const campoPesquisa =
        document.getElementById("buscarProduto");

    const produtos =
        document.querySelectorAll(".card");

    const resultado =
        document.getElementById("resultadoPesquisa");

    campoPesquisa.addEventListener("input", function() {

        const texto = campoPesquisa.value
            .toLowerCase()
            .trim();

        let encontrados = 0;

        produtos.forEach(function(produto) {

            const nome = produto.querySelector("h3")
                .textContent.toLowerCase();

            const descricao = produto.querySelector("p")
                .textContent.toLowerCase();

            if (
                nome.includes(texto) ||
                descricao.includes(texto)
            ) {
                produto.style.display = "flex";
                encontrados++;
            } else {
                produto.style.display = "none";
            }

        });

        if (texto === "") {
            resultado.textContent = "";
        } else if (encontrados === 0) {
            resultado.textContent =
                "Nenhum produto encontrado.";
        } else {
            resultado.textContent =
                encontrados + " produto(s) encontrado(s).";
        }

    });

});