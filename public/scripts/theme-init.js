(function () {
    try {
        document.documentElement.setAttribute("data-bs-theme", "dark");
        localStorage.setItem("theme", "dark");
    } catch (e) {
        document.documentElement.setAttribute("data-bs-theme", "dark");
    }
})();

