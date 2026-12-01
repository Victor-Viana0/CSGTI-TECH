const formulario = document.getElementById("formContato");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();

    const telefone = document.getElementById("telefone").value.trim();

    if (nome === "" || telefone === "") {
        alert("Preencha seu nome e telefone!");
        return;
    }

    document.getElementById("modalContato").style.display = "none";

    document.getElementById("whatsapp").style.display = "block";

    alert("Identificação realizada com sucesso!");

});
