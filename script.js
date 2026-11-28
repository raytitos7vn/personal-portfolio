
const yearElement = document.getElementById("year");
const languageButton = document.getElementById("languageButton");

// Actualizar año automáticamente
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Navegación suave
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (event) {
        const targetId = this.getAttribute("href");
        const target = document.querySelector(targetId);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

// Selector español / inglés
let currentLanguage = "en";

function changeLanguage(language) {
    currentLanguage = language;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-en][data-es]").forEach(element => {
        element.innerHTML = element.dataset[language];
    });

    if (languageButton) {
        languageButton.textContent = language === "en" ? "ES" : "EN";
    }
}

if (languageButton) {
    languageButton.addEventListener("click", () => {
        const newLanguage = currentLanguage === "en" ? "es" : "en";
        changeLanguage(newLanguage);
    });
}

// Idioma inicial
changeLanguage("en");
