(() => {
    const themeToggle = document.getElementById("theme-toggle");
    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("main-navigation");
    const yearElement = document.getElementById("current-year");

    // Aplica o tema salvo; se não houver preferência, inicia no tema claro.
    const savedTheme = localStorage.getItem("csgti-theme");
    const prefersDark = window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

    function applyTheme(theme) {
        const isDark = theme === "dark";
        document.body.classList.toggle("dark-mode", isDark);

        if (themeToggle) {
            themeToggle.textContent = isDark ? "☀️" : "🌙";
            themeToggle.setAttribute(
                "aria-label",
                isDark ? "Ativar tema claro" : "Ativar tema escuro"
            );
            themeToggle.setAttribute("aria-pressed", String(isDark));
        }
    }

    applyTheme(initialTheme);

    themeToggle?.addEventListener("click", () => {
        const nextTheme = document.body.classList.contains("dark-mode")
            ? "light"
            : "dark";

        applyTheme(nextTheme);
        localStorage.setItem("csgti-theme", nextTheme);
    });

    // Menu recolhível para telas menores.
    menuToggle?.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Fechar menu" : "Abrir menu"
        );
    });

    // Fecha o menu após selecionar um link.
    navigation?.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navigation.classList.remove("is-open");
            menuToggle?.setAttribute("aria-expanded", "false");
            menuToggle?.setAttribute("aria-label", "Abrir menu");
        });
    });

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
})();
