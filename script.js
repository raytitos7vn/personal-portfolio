
// AÑO AUTOMÁTICO
document.getElementById("year").textContent = new Date().getFullYear();


// TRADUCCIONES
const translations = {
    es: {
        navAbout: "Sobre mí",
        navCreative: "Creatividad",
        navProjects: "Proyectos",
        navCertificates: "Certificaciones",
        navContact: "Contacto",

        heroEyebrow: "MULTIMEDIA / MÚSICA / TECNOLOGÍA",
        heroLine1: "EL SONIDO",
        heroLine2: "SE UNE",
        heroLine3: "A LO VISUAL.",
        heroDescription: "Soy Ryan, estudiante bilingüe de República Dominicana. Exploro la conexión entre la música, la multimedia y la creatividad digital.",
        heroButton: "EXPLORAR MI TRABAJO",
        heroMore: "CONOCER MÁS ↓",
        visualLabel: "EXPERIMENTO AUDIOVISUAL / 001",

        aboutNumber: "SOBRE MÍ",
        aboutTitle: "UNA MENTE CREATIVA<br>EN DESARROLLO.",
        aboutLead: "Me interesa crear, experimentar y aprender cosas que conecten la tecnología con las ideas.",
        aboutParagraph: "Actualmente curso 6to de secundaria y mi objetivo es estudiar Multimedia en el ITLA. Me interesa explorar la producción audiovisual, el diseño digital, la composición musical y las tecnologías creativas.",
        aboutParagraph2: "Para mí, la música y lo visual son dos formas diferentes de comunicar una misma sensación.",
        detailEducation: "EDUCACIÓN",
        detailEducationValue: "6to de secundaria",
        detailGoal: "OBJETIVO",
        detailLocation: "UBICACIÓN",
        detailLanguages: "IDIOMAS",
        detailLanguagesValue: "Español / Inglés",

        creativeNumber: "ÁREAS DE INTERÉS",
        creativeTitle: "LO QUE ME<br>MUEVE.",
        musicTitle: "MÚSICA",
        musicDescription: "Composición, producción, exploración sonora e ideas musicales.",
        multimediaTitle: "MULTIMEDIA",
        multimediaDescription: "Creación audiovisual, contenido digital y narrativa visual.",
        technologyTitle: "TECNOLOGÍA",
        technologyDescription: "Desarrollo web y herramientas digitales para materializar ideas.",

        projectsNumber: "PROYECTOS",
        projectsTitle: "IDEAS EN<br>MOVIMIENTO.",
        filterAll: "TODOS",
        filterMusic: "MÚSICA",
        filterWeb: "WEB",
        projectMusicType: "PROYECTO MUSICAL",
        projectMusicDescription: "Proyecto personal enfocado en composición, producción y experimentación sonora.",
        tagComposition: "COMPOSICIÓN",
        tagProduction: "PRODUCCIÓN",
        projectWebType: "DESARROLLO WEB",
        projectWebTitle: "Portafolio personal",
        projectWebDescription: "Sitio web para presentar mis intereses, proyectos, aprendizaje y certificaciones.",

        skillsNumber: "HABILIDADES",
        skillsTitle: "HERRAMIENTAS<br>Y CONOCIMIENTOS.",
        skillCreative: "CREATIVIDAD",
        skillTechnical: "TÉCNICAS",
        skillTools: "HERRAMIENTAS",
        skill1: "Composición musical",
        skill2: "Producción musical",
        skill3: "Exploración sonora",
        skill4: "Creatividad audiovisual",

        certNumber: "CERTIFICACIONES",
        certTitle: "APRENDIZAJE<br>COMPROBADO.",
        certDescription: "Certificaciones y conocimientos adquiridos durante mi formación. Selecciona una tarjeta para ver el documento.",
        viewCertificate: "VER CERTIFICADO ↗",
        certIssued: "CERTIFICACIÓN",
        certBigData: "CERTIFICACIÓN EN BIG DATA",
        certAdvanced: "Ciencia de Datos – Nivel Avanzado",
        certIntermediate: "Ciencia de Datos – Nivel Intermedio",
        certData: "CERTIFICACIÓN EN CIENCIA DE DATOS",

        contactEyebrow: "¿TIENES UNA IDEA?",
        contactTitle: "HAGAMOS IDEAS<br>REALES",
        contactDescription: "Para proyectos creativos, colaboraciones o simplemente conectar.",
        contactButton: "ESCRÍBEME",

        footerMade: "HECHO EN SANTO DOMINGO, RD",
        backTop: "VOLVER ARRIBA ↑"
    },

    en: {
        navAbout: "About me",
        navCreative: "Creativity",
        navProjects: "Projects",
        navCertificates: "Certificates",
        navContact: "Contact",

        heroEyebrow: "MULTIMEDIA / MUSIC / TECHNOLOGY",
        heroLine1: "SOUND",
        heroLine2: "MEETS",
        heroLine3: "VISUALS.",
        heroDescription: "I'm Ryan, a bilingual student from the Dominican Republic. I explore the connection between music, multimedia and digital creativity.",
        heroButton: "EXPLORE MY WORK",
        heroMore: "LEARN MORE ↓",
        visualLabel: "AUDIOVISUAL EXPERIMENT / 001",

        aboutNumber: "ABOUT ME",
        aboutTitle: "A CREATIVE MIND<br>IN PROGRESS.",
        aboutLead: "I'm interested in creating, experimenting and learning things that connect technology with ideas.",
        aboutParagraph: "I'm currently in my final year of high school, and my goal is to study Multimedia at ITLA. I'm interested in audiovisual production, digital design, music composition and creative technologies.",
        aboutParagraph2: "To me, music and visuals are two different ways of communicating the same feeling.",
        detailEducation: "EDUCATION",
        detailEducationValue: "Final year of high school",
        detailGoal: "GOAL",
        detailLocation: "LOCATION",
        detailLanguages: "LANGUAGES",
        detailLanguagesValue: "Spanish / English",

        creativeNumber: "AREAS OF INTEREST",
        creativeTitle: "WHAT<br>MOVES ME.",
        musicTitle: "MUSIC",
        musicDescription: "Composition, production, sound exploration and musical ideas.",
        multimediaTitle: "MULTIMEDIA",
        multimediaDescription: "Audiovisual creation, digital content and visual storytelling.",
        technologyTitle: "TECHNOLOGY",
        technologyDescription: "Web development and digital tools to bring ideas to life.",

        projectsNumber: "PROJECTS",
        projectsTitle: "IDEAS IN<br>MOTION.",
        filterAll: "ALL",
        filterMusic: "MUSIC",
        filterWeb: "WEB",
        projectMusicType: "MUSIC PROJECT",
        projectMusicDescription: "A personal project focused on composition, production and sound experimentation.",
        tagComposition: "COMPOSITION",
        tagProduction: "PRODUCTION",
        projectWebType: "WEB DEVELOPMENT",
        projectWebTitle: "Personal portfolio",
        projectWebDescription: "A website to showcase my interests, projects, learning journey and certifications.",

        skillsNumber: "SKILLS",
        skillsTitle: "TOOLS<br>AND KNOWLEDGE.",
        skillCreative: "CREATIVITY",
        skillTechnical: "TECHNICAL",
        skillTools: "TOOLS",
        skill1: "Music composition",
        skill2: "Music production",
        skill3: "Sound exploration",
        skill4: "Audiovisual creativity",

        certNumber: "CERTIFICATIONS",
        certTitle: "PROVEN<br>LEARNING.",
        certDescription: "Certifications and knowledge gained throughout my education. Select a card to view the document.",
        viewCertificate: "VIEW CERTIFICATE ↗",
        certIssued: "CERTIFICATION",
        certBigData: "BIG DATA CERTIFICATION",
        certAdvanced: "Data Science – Advanced Level",
        certIntermediate: "Data Science – Intermediate Level",
        certData: "DATA SCIENCE CERTIFICATION",

        contactEyebrow: "HAVE AN IDEA?",
        contactTitle: "LET'S MAKE<br>IDEAS REAL",
        contactDescription: "For creative projects, collaborations or simply connecting.",
        contactButton: "CONTACT ME",

        footerMade: "MADE IN SANTO DOMINGO, DR",
        backTop: "BACK TO TOP ↑"
    }
};


// CAMBIAR IDIOMA
const languageBtn = document.getElementById("languageBtn");
let currentLanguage = localStorage.getItem("portfolioLanguage") || "es";

function changeLanguage(language) {
    currentLanguage = language;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (translations[language][key]) {
            element.innerHTML = translations[language][key];
        }
    });

    languageBtn.textContent = language === "es" ? "EN" : "ES";

    localStorage.setItem("portfolioLanguage", language);
}

languageBtn.addEventListener("click", () => {
    changeLanguage(currentLanguage === "es" ? "en" : "es");
});

changeLanguage(currentLanguage);


// MENÚ PARA MÓVILES
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
});


// ANIMACIONES AL DESPLAZARSE
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// FILTROS DE PROYECTOS
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        projectCards.forEach(card => {
            const category = card.dataset.category;

            if (filter === "all" || category === filter) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });
    });
});


// NAVEGACIÓN ACTIVA SEGÚN LA SECCIÓN
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navItems.forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${entry.target.id}`
                );
            });
        }
    });
}, {
    rootMargin: "-35% 0px -55% 0px"
});

sections.forEach(section => sectionObserver.observe(section));


// BOTÓN VOLVER ARRIBA
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 500);
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// EFECTO DE MOVIMIENTO SUAVE EN TARJETAS
const tiltCards = document.querySelectorAll("[data-tilt]");

tiltCards.forEach(card => {
    card.addEventListener("mousemove", event => {
        if (window.innerWidth < 900) return;

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const rotateX = ((y / rect.height) - 0.5) * -5;
        const rotateY = ((x / rect.width) - 0.5) * 5;

        card.style.transform =
            `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "";
    });
});
