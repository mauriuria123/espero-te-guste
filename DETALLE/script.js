const tarjetas = document.querySelectorAll(".tarjeta");
const tituloMensaje = document.getElementById("tituloMensaje");
const textoMensaje = document.getElementById("textoMensaje");
const modalIcono = document.getElementById("modalIcono");
const overlay = document.getElementById("overlay");
const modal = document.getElementById("modal");
const btnCerrar = document.getElementById("btnCerrar");

const btnInicio = document.getElementById("btnInicio");
const pantallaCarga = document.getElementById("pantallaCarga");
const contenidoPrincipal = document.getElementById("contenidoPrincipal");
const seccionTarjetas = document.getElementById("tarjetas");

const progresoTexto = document.getElementById("progresoTexto");
const progresoBarra = document.getElementById("progresoBarra");
const progresoSubtexto = document.getElementById("progresoSubtexto");

const seccionFinal = document.getElementById("seccionFinal");
const finalCard = document.querySelector(".final-card");
const btnAbrirFinal = document.getElementById("btnAbrirFinal");
const overlayFinal = document.getElementById("overlayFinal");
const btnCerrarFinal = document.getElementById("btnCerrarFinal");

const desbloqueoOverlay = document.getElementById("desbloqueoOverlay");

const tarjetasAbiertas = new Set();
let intervaloEscritura = null;
let desbloqueoMostrado = false;

const mensajes = {
  oreo: {
    icono: "🍪",
    titulo: "Oreo",
    tema: "tema-oreo",
    texto:
      "Esta tarjeta va  porque es una de tus galletas favoritas, pero también porque me hace pensar en tu forma de ser. Tienes ese lado dulce que se nota sin esfuerzo, de esos que alegran el momento y hacen que uno quiera quedarse un rato más. Me gusta mucho que, además de ser divertida y siempre tener una sonrisa bonita, tengas esa manera tan tuya de hacer que todo se sienta más ligero y especial."
  },
  milanesa: {
    icono: "🍗",
    titulo: "Milanesa de pollo",
    tema: "tema-milanesa",
    texto:
      "Pensé en la milanesa de pollo porque sé que te encanta el pollo y porque, a veces, los gustos favoritos dicen mucho de una persona. En ti me gusta esa mezcla tan bonita entre ternura y decisión: eres dulce, pero también sabes muy bien lo que quieres. Y no sé si lo notas, pero conmigo nace de verdad esa ganas de ser alguien tranquilo, alguien con quien puedas sentirte cuidada, escuchada y en paz."
  },
  pastas: {
    icono: "🍝",
    titulo: "Pastas",
    tema: "tema-pastas",
    texto:
      "La pasta porque sé que tu comida favorita es el fetuccini Alfredo, y de alguna forma eso también me hizo pensar en ti. Hay cosas que se disfrutan mejor sin apuro, y así siento los momentos contigo: cómodos, bonitos y de esos que uno quisiera repetir. Me gusta escucharte, prestarte atención y quedarme con cada detalle, porque cuando hablas siento que compartir tiempo contigo vale muchísimo."
  },
  mantra: {
    icono: "🌙",
    titulo: "Mantra",
    tema: "tema-mantra",
    texto:
      "Esa noche tiene que estar aquí porque ahí empezó todo. Entre música, luces y una noche que parecía una más, terminé conociendo a una chica dulce, divertida y con unos ojos realmente hermosos, de esos que llaman la atención sin siquiera intentarlo. Desde entonces me fui dando cuenta de que no solo me gusta pasar tiempo contigo, también me gusta la idea de hacerte sentir protegida, de verte sonreír y de seguir conociendo a esa persona tan linda que eres."
  }
};

window.addEventListener("load", () => {
  setTimeout(() => {
    pantallaCarga.classList.add("ocultar");
    contenidoPrincipal.classList.remove("oculto");
    contenidoPrincipal.classList.add("visible");
  }, 2200);
});

btnInicio.addEventListener("click", () => {
  seccionTarjetas.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

tarjetas.forEach((tarjeta) => {
  tarjeta.addEventListener("click", () => {
    const tipo = tarjeta.dataset.tipo;
    abrirTarjeta(tipo, tarjeta);
  });
});

function abrirTarjeta(tipo, tarjetaElemento) {
  const data = mensajes[tipo];
  if (!data) return;

  modal.classList.remove("tema-oreo", "tema-milanesa", "tema-pastas", "tema-mantra");
  modal.classList.add(data.tema);

  modalIcono.textContent = data.icono;
  tituloMensaje.textContent = data.titulo;
  textoMensaje.textContent = "";

  overlay.classList.add("activo");
  document.body.style.overflow = "hidden";

  escribirTexto(data.texto, textoMensaje, 16);

  tarjetasAbiertas.add(tipo);
  tarjetaElemento.classList.add("descubierta");

  actualizarProgreso();
}

function escribirTexto(texto, elemento, velocidad = 16) {
  clearInterval(intervaloEscritura);
  elemento.textContent = "";

  let i = 0;
  intervaloEscritura = setInterval(() => {
    elemento.textContent += texto.charAt(i);
    i++;

    if (i >= texto.length) {
      clearInterval(intervaloEscritura);
    }
  }, velocidad);
}

function actualizarProgreso() {
  const total = 4;
  const abiertas = tarjetasAbiertas.size;
  const porcentaje = (abiertas / total) * 100;

  progresoTexto.textContent = `${abiertas} de 4`;
  progresoBarra.style.width = `${porcentaje}%`;

  if (abiertas < 4) {
    progresoSubtexto.textContent = "Abre las 4 tarjetas para desbloquear la última parte.";
  } else {
    progresoSubtexto.textContent = "Ya descubriste todo. Solo falta abrir la última parte.";
  }
}

btnCerrar.addEventListener("click", cerrarModal);

overlay.addEventListener("click", (e) => {
  if (e.target === overlay) {
    cerrarModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    cerrarModal();
    cerrarModalFinal();
  }
});

function cerrarModal() {
  overlay.classList.remove("activo");
  clearInterval(intervaloEscritura);
  document.body.style.overflow = "auto";

  if (tarjetasAbiertas.size === 4 && !desbloqueoMostrado) {
    mostrarDesbloqueo();
  }
}

function mostrarDesbloqueo() {
  desbloqueoMostrado = true;
  document.body.style.overflow = "hidden";
  desbloqueoOverlay.classList.add("activo");

  setTimeout(() => {
    desbloqueoOverlay.classList.remove("activo");
    document.body.style.overflow = "auto";
    mostrarQuintaSeccion();
  }, 2200);
}

function mostrarQuintaSeccion() {
  seccionFinal.classList.remove("oculta");
  seccionFinal.classList.add("visible");
  finalCard.classList.add("desbloqueada");

  setTimeout(() => {
    seccionFinal.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 250);

  setTimeout(() => {
    finalCard.classList.remove("desbloqueada");
  }, 3000);
}

btnAbrirFinal.addEventListener("click", () => {
  overlayFinal.classList.add("activo");
  document.body.style.overflow = "hidden";
});

btnCerrarFinal.addEventListener("click", cerrarModalFinal);

overlayFinal.addEventListener("click", (e) => {
  if (e.target === overlayFinal) {
    cerrarModalFinal();
  }
});

function cerrarModalFinal() {
  overlayFinal.classList.remove("activo");
  document.body.style.overflow = "auto";
}