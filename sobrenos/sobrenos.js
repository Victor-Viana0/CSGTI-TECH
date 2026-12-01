document.addEventListener("DOMContentLoaded", function() {

    const links = document.querySelectorAll("nav a");

    links.forEach(function(link) {

        const endereco = link.getAttribute("href");

        if (endereco === "sobrenos.html") {

            link.classList.add("ativo");

            link.setAttribute("aria-current", "page");

        }

    });

});
