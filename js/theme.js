
const themeToggle = document.getElementById("themeToggle");

function applyTheme() {
    const savedTheme = localStorage.getItem("scottTheme") || "light";

    document.body.classList.toggle(
        "dark-mode",
        savedTheme === "dark"
    );

    themeToggle.textContent =
        savedTheme === "dark" ? "☀️" : "🌙";
}

themeToggle.addEventListener("click", function () {
    const isDark = document.body.classList.toggle("dark-mode");

    localStorage.setItem(
        "scottTheme",
        isDark ? "dark" : "light"
    );

    themeToggle.textContent = isDark ? "☀️" : "🌙";
});

applyTheme();
