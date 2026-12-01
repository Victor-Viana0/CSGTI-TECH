const themeToggle =
    document.getElementById("theme-toggle");

const savedTheme =
    localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    themeToggle.textContent = "☀️";

    themeToggle.setAttribute(
        "aria-pressed",
        "true"
    );

}

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    const isDark =
        document.body.classList.contains("dark-mode");

    themeToggle.textContent =
        isDark ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-pressed",
        String(isDark)
    );

    localStorage.setItem(
        "theme",
        isDark ? "dark" : "light"
    );

}); 