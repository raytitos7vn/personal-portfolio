
document.addEventListener("DOMContentLoaded", () => {

  // Año automático en el pie de página
  const anio = document.getElementById("anio");

  if (anio) {
    anio.textContent = new Date().getFullYear();
  }

  // Menú adaptable para celulares
  const menuToggle = document.getElementById("menuToggle");
  const navegacion = document.getElementById("navegacion");
  const enlacesMenu = navegacion.querySelectorAll("a");

  function cerrarMenu() {
    menuToggle.classList.remove("abierto");
    navegacion.classList.remove("abierto");
    document.body.classList.remove("menu-abierto");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
  }

  menuToggle.addEventListener("click", () => {
    const estaAbierto = navegacion.classList.toggle("abierto");

    menuToggle.classList.toggle("abierto", estaAbierto);
    document.body.classList.toggle("menu-abierto", estaAbierto);

    menuToggle.setAttribute("aria-expanded", estaAbierto);
    menuToggle.setAttribute(
      "aria-label",
      estaAbierto ? "Cerrar menú" : "Abrir menú"
    );
  });

  enlacesMenu.forEach((enlace) => {
    enlace.addEventListener("click", cerrarMenu);
  });

  // Animaciones al entrar en pantalla
  const elementosRevelar = document.querySelectorAll(".revelar");

  const observadorRevelar = new IntersectionObserver(
    (entradas, observador) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  elementosRevelar.forEach((elemento, indice) => {
    elemento.style.transitionDelay = `${(indice % 4) * 80}ms`;
    observadorRevelar.observe(elemento);
  });

  // Barra de progreso de desplazamiento
  const barraProgreso = document.getElementById("barraProgreso");

  function actualizarProgreso() {
    const alturaTotal =
      document.documentElement.scrollHeight - window.innerHeight;

    const progreso =
      alturaTotal > 0 ? (window.scrollY / alturaTotal) * 100 : 0;

    barraProgreso.style.width = `${progreso}%`;
  }

  window.addEventListener("scroll", actualizarProgreso);
  actualizarProgreso();

  // Generar barras del visual de audio
  const ondaAudio = document.getElementById("ondaAudio");

  if (ondaAudio) {
    const cantidadBarras = 55;

    for (let i = 0; i < cantidadBarras; i++) {
      const barra = document.createElement("span");

      const altura = 15 + Math.random() * 85;
      const retraso = Math.random() * -1.5;

      barra.style.setProperty("--altura", `${altura}%`);
      barra.style.setProperty("--retraso", `${retraso}s`);

      ondaAudio.appendChild(barra);
    }
  }

  // Efecto de movimiento suave en tarjetas
  const tarjetas = document.querySelectorAll("[data-tilt]");
  const movimientoReducido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!movimientoReducido && window.matchMedia("(hover: hover)").matches) {
    tarjetas.forEach((tarjeta) => {
      tarjeta.addEventListener("mousemove", (evento) => {
        const rectangulo = tarjeta.getBoundingClientRect();

        const x = evento.clientX - rectangulo.left;
        const y = evento.clientY - rectangulo.top;

        const centroX = rectangulo.width / 2;
        const centroY = rectangulo.height / 2;

        const rotacionY = ((x - centroX) / centroX) * 4;
        const rotacionX = ((centroY - y) / centroY) * 4;

        tarjeta.style.transform =
          `perspective(900px) rotateX(${rotacionX}deg) rotateY(${rotacionY}deg)`;
      });

      tarjeta.addEventListener("mouseleave", () => {
        tarjeta.style.transform =
          "perspective(900px) rotateX(0deg) rotateY(0deg)";
      });
    });
  }

  // Contador de certificaciones
  const contadorCertificados = document.getElementById("contadorCertificados");
  const listaCertificados = document.querySelectorAll(".certificado");
  const totalCertificados = listaCertificados.length;

  if (contadorCertificados) {
    contadorCertificados.textContent =
      String(totalCertificados).padStart(2, "0");
  }

  // Copiar correo al portapapeles
  const botonCopiar = document.getElementById("copiarCorreo");
  const mensajeCopiado = document.getElementById("mensajeCopiado");

  const correo = "tu-correo@example.com";

  botonCopiar.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(correo);

      mensajeCopiado.textContent = "CORREO COPIADO AL PORTAPAPELES";

      botonCopiar.textContent = "¡COPIADO!";

      setTimeout(() => {
        mensajeCopiado.textContent = "";
        botonCopiar.textContent = "COPIAR CORREO";
      }, 2500);

    } catch (error) {
      mensajeCopiado.textContent =
        "No se pudo copiar. Selecciona el correo manualmente.";
    }
  });

  // Marcar en el menú la sección que se está viendo
  const secciones = document.querySelectorAll("main section[id]");
  const enlacesSeccion = document.querySelectorAll(".navegacion a");

  const observadorSecciones = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          enlacesSeccion.forEach((enlace) => {
            enlace.classList.remove("activo");

            if (enlace.getAttribute("href") === `#${entrada.target.id}`) {
              enlace.classList.add("activo");
            }
          });
        }
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px"
    }
  );

  secciones.forEach((seccion) => {
    observadorSecciones.observe(seccion);
  });

});
