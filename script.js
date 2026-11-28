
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
        visualFooter: "FRECUENCIA CREATIVA",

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
        visualFooter: "CREATIVE FREQUENCY",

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



// REPRODUCTOR Y VISUALIZADOR DE AUDIO EN TIEMPO REAL
(() => {
    const audio = document.getElementById("portfolioAudio");
    const playButton = document.getElementById("playButton");
    const muteButton = document.getElementById("muteButton");
    const seekBar = document.getElementById("seekBar");
    const currentTimeLabel = document.getElementById("currentTime");
    const durationLabel = document.getElementById("duration");
    const visualClock = document.getElementById("visualClock");
    const visual = document.getElementById("audioVisualizer");
    const canvas = document.getElementById("audioCanvas");
    const circle = document.getElementById("soundCircle");
    const circleInner = document.getElementById("circleInner");
    const liveStatus = document.getElementById("liveStatus");

    if (!audio || !canvas || !playButton) return;

    const ctx = canvas.getContext("2d");

    let audioContext = null;
    let analyser = null;
    let source = null;
    let frequencyData = null;
    let animationFrame = null;
    let isSeeking = false;

    const formatTime = seconds => {
        if (!Number.isFinite(seconds)) return "0:00";
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
        return `${mins}:${secs}`;
    };

    function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.max(1, Math.floor(rect.width * dpr));
        canvas.height = Math.max(1, Math.floor(rect.height * dpr));

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    async function setupAudio() {
        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) {
            throw new Error("AudioContext no compatible");
        }

        if (!audioContext) {
            audioContext = new AudioContextClass();

            analyser = audioContext.createAnalyser();
            analyser.fftSize = 256;
            analyser.smoothingTimeConstant = 0.82;

            frequencyData = new Uint8Array(analyser.frequencyBinCount);

            source = audioContext.createMediaElementSource(audio);

            source.connect(analyser);
            analyser.connect(audioContext.destination);
        }

        if (audioContext.state !== "running") {
            await audioContext.resume();
        }
    }

    function drawVisualizer() {
        animationFrame = requestAnimationFrame(drawVisualizer);

        if (!analyser || !frequencyData) return;

        analyser.getByteFrequencyData(frequencyData);

        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        ctx.clearRect(0, 0, width, height);

        const centerX = width / 2;
        const centerY = height / 2 - 4;
        const radius = Math.min(width * 0.19, height * 0.31);

        const bars = 72;
        const step = Math.max(1, Math.floor(frequencyData.length / bars));

        let bass = 0;

        for (let i = 0; i < 12; i++) {
            bass += frequencyData[i];
        }

        bass /= (12 * 255);

        for (let i = 0; i < bars; i++) {
            const value = frequencyData[i * step] / 255;
            const angle = (i / bars) * Math.PI * 2 - Math.PI / 2;

            const innerRadius = radius + 55;
            const outerRadius = innerRadius + 8 + value * 48;

            const x1 = centerX + Math.cos(angle) * innerRadius;
            const y1 = centerY + Math.sin(angle) * innerRadius;
            const x2 = centerX + Math.cos(angle) * outerRadius;
            const y2 = centerY + Math.sin(angle) * outerRadius;

            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);

            ctx.strokeStyle =
                `rgba(245, 239, 0, ${0.28 + value * 0.72})`;

            ctx.lineWidth = i % 3 === 0 ? 2.5 : 1.5;
            ctx.lineCap = "round";
            ctx.stroke();
        }

        const pulse = 1 + bass * 0.22;

        circle.style.transform = `scale(${pulse})`;
        circleInner.style.transform = `scale(${1 + bass * 0.42})`;
        circleInner.style.opacity = `${0.48 + bass * 0.5}`;

        circleInner.style.boxShadow =
            `0 0 ${35 + bass * 75}px rgba(245,239,0,${0.2 + bass * 0.35})`;
    }

    function startVisualizer() {
        cancelAnimationFrame(animationFrame);
        resizeCanvas();
        drawVisualizer();
    }

    function stopVisualizer() {
        cancelAnimationFrame(animationFrame);

        ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

        circle.style.transform = "";
        circleInner.style.transform = "";
        circleInner.style.opacity = "";
        circleInner.style.boxShadow = "";
    }

    playButton.addEventListener("click", async () => {
        try {
            if (audio.paused) {
                await setupAudio();
                await audio.play();
            } else {
                audio.pause();
            }
        } catch (error) {
            console.error("Error del reproductor:", error);
            liveStatus.textContent = "AUDIO ERROR";
        }
    });

    audio.addEventListener("play", () => {
        playButton.textContent = "Ⅱ";
        playButton.setAttribute("aria-label", "Pausar beat");

        visual.classList.add("is-playing");
        liveStatus.textContent = "● LIVE";

        startVisualizer();
    });

    audio.addEventListener("pause", () => {
        playButton.textContent = "▶";
        playButton.setAttribute("aria-label", "Reproducir beat");

        visual.classList.remove("is-playing");
        liveStatus.textContent = "● PAUSED";

        stopVisualizer();
    });

    audio.addEventListener("ended", () => {
        seekBar.value = 0;
        currentTimeLabel.textContent = "0:00";
        liveStatus.textContent = "● FINISHED";
    });

    audio.addEventListener("loadedmetadata", () => {
        durationLabel.textContent = formatTime(audio.duration);
        visualClock.textContent = `00:00 — ${formatTime(audio.duration)}`;
    });

    audio.addEventListener("timeupdate", () => {
        if (!isSeeking && Number.isFinite(audio.duration) && audio.duration > 0) {
            seekBar.value = (audio.currentTime / audio.duration) * 100;
        }

        currentTimeLabel.textContent = formatTime(audio.currentTime);

        visualClock.textContent =
            `${formatTime(audio.currentTime)} — ${formatTime(audio.duration)}`;
    });

    seekBar.addEventListener("input", () => {
        isSeeking = true;

        if (Number.isFinite(audio.duration)) {
            currentTimeLabel.textContent = formatTime(
                (Number(seekBar.value) / 100) * audio.duration
            );
        }
    });

    seekBar.addEventListener("change", () => {
        if (Number.isFinite(audio.duration)) {
            audio.currentTime =
                (Number(seekBar.value) / 100) * audio.duration;
        }

        isSeeking = false;
    });

    muteButton.addEventListener("click", () => {
        audio.muted = !audio.muted;

        muteButton.textContent = audio.muted ? "MUTED" : "VOL";

        muteButton.setAttribute(
            "aria-label",
            audio.muted ? "Activar sonido" : "Silenciar audio"
        );
    });

    audio.addEventListener("error", () => {
        console.error("Error cargando el MP3:", audio.error);
        liveStatus.textContent = "FILE ERROR";
    });

    window.addEventListener("resize", resizeCanvas);

    resizeCanvas();
})();
