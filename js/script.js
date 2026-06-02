// MENU HAMBURGUESA
const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav"); // <--- Cambiamos esto para seleccionar el contenedor total

hamburger.addEventListener("click", () => {
  nav.classList.toggle("active"); // <--- Ahora le pone la clase active a la etiqueta <nav>
});





// INTERACTIVIDAD DEL MENÚ DESPLEGABLE (CLICK TO TOGGLE)

const btnInmuebles = document.getElementById("btn-inmuebles");
const menuInmuebles = document.getElementById("menu-inmuebles");
const contenedorDropdown = document.querySelector(".dropdown");

if (btnInmuebles && menuInmuebles) {

  // Al hacer clic en la palabra "Inmuebles"
  btnInmuebles.addEventListener("click", (e) => {
    e.preventDefault(); // Evita que salte al inicio de la página por el #
    menuInmuebles.classList.toggle("active"); // Abre o cierra el menú verde agua
    contenedorDropdown.classList.toggle("open"); // Hace girar la flechita
  });

  // BONUS COMODIDAD: Si hacen clic en cualquier otra parte de la pantalla, el menú se cierra solo
  document.addEventListener("click", (e) => {
    if (!contenedorDropdown.contains(e.target)) {
      menuInmuebles.classList.remove("active");
      contenedorDropdown.classList.remove("open");
    }
  });
}



// ==========================================
// LÓGICA DE FILTRADO PARA LA PÁGINA INMUEBLES
// ==========================================

const gridPropiedades = document.getElementById("grid-propiedades");

if (gridPropiedades) {
  // 1. CAPTURAR ENLACE ORIENTADO (Venta / Alquiler)
  const txtTitulo = document.getElementById("titulo-propiedades");
  const params = new URLSearchParams(window.location.search);
  const tipoContratoUrl = params.get("tipo"); // Detecta '?tipo=venta' o 'alquiler'

  // Cambiamos el título dinámicamente estilo la captura de referencia
  if (tipoContratoUrl === "venta") {
    txtTitulo.innerHTML = 'Inmuebles en <span style="font-weight:700; color:#c9a96e;">Venta</span>';
  } else if (tipoContratoUrl === "alquiler") {
    txtTitulo.innerHTML = 'Inmuebles en <span style="font-weight:700; color:#c9a96e;">Alquiler</span>';
  }

  // Elementos de los filtros de la barra lateral
  const inpPrecioDesde = document.getElementById("precio-desde");
  const inpPrecioHasta = document.getElementById("precio-hasta");
  const inpAmbientesDesde = document.getElementById("ambientes-desde");
  const inpAmbientesHasta = document.getElementById("ambientes-hasta");
  const inpCalle = document.getElementById("filtro-calle");
  const inpCodigo = document.getElementById("filtro-codigo");
  const btnLimpiar = document.getElementById("btn-limpiar-filtros");
  const todasLasCards = document.querySelectorAll(".propiedad-card");

  // FUNCTION CENTRAL: Filtra las tarjetas según lo ingresado
  function filtrarPropiedades() {
    const pDesde = parseFloat(inpPrecioDesde.value) || 0;
    const pHasta = parseFloat(inpPrecioHasta.value) || Infinity;
    const aDesde = parseInt(inpAmbientesDesde.value) || 0;
    const aHasta = parseInt(inpAmbientesHasta.value) || Infinity;
    const txtCalle = inpCalle.value.toLowerCase().trim();
    const txtCodigo = inpCodigo.value.toLowerCase().trim();
    const txtSinResultados = document.getElementById("sin-resultados");

    let contadorVisibles = 0; // Iniciamos un contador en cero

    todasLasCards.forEach(card => {
      const cardContrato = card.getAttribute("data-contrato");
      const cardPrecio = parseFloat(card.getAttribute("data-precio"));
      const cardAmbientes = parseInt(card.getAttribute("data-ambientes"));
      const cardCalle = card.getAttribute("data-calle").toLowerCase();
      const cardCodigo = card.getAttribute("data-codigo").toLowerCase();

      let cumpleUrl = true;
      if (tipoContratoUrl && cardContrato !== tipoContratoUrl) {
        cumpleUrl = false;
      }

      const cumplePrecio = cardPrecio >= pDesde && cardPrecio <= pHasta;
      const cumpleAmbientes = cardAmbientes >= aDesde && cardAmbientes <= aHasta;
      const cumpleCalle = cardCalle.includes(txtCalle);
      const cumpleCodigo = cardCodigo.includes(txtCodigo);

      if (cumpleUrl && cumplePrecio && cumpleAmbientes && cumpleCalle && cumpleCodigo) {
        card.style.display = "block";
        setTimeout(() => card.style.opacity = "1", 10);
        contadorVisibles++; // Si la tarjeta se muestra, sumamos uno al contador
      } else {
        card.style.opacity = "0";
        card.style.display = "none";
      }
    });

    // EVALUACIÓN FINAL: Si el contador quedó en 0, activamos el mensaje
    if (txtSinResultados) {
      if (contadorVisibles === 0) {
        txtSinResultados.style.display = "block";
      } else {
        txtSinResultados.style.display = "none";
      }
    }
  }

  // ESCUCHADORES DE EVENTOS: Al escribir o cambiar cualquier input, se ejecuta el filtro
  inpPrecioDesde.addEventListener("input", filtrarPropiedades);
  inpPrecioHasta.addEventListener("input", filtrarPropiedades);
  inpAmbientesDesde.addEventListener("input", filtrarPropiedades);
  inpAmbientesHasta.addEventListener("input", filtrarPropiedades);
  inpCalle.addEventListener("input", filtrarPropiedades);
  inpCodigo.addEventListener("input", filtrarPropiedades);

  // BOTÓN LIMPIAR FILTROS
  if (btnLimpiar) {
    btnLimpiar.addEventListener("click", () => {
      document.getElementById("form-filtros").reset(); // Resetea el formulario HTML
      filtrarPropiedades(); // Vuelve a evaluar para mostrar todo lo que corresponda
    });
  }

  // Ejecución inicial automática al cargar la página por primera vez
  filtrarPropiedades();
}




// REVEAL ANIMATION

function reveal() {

  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach((element) => {

    const windowHeight = window.innerHeight;
    const revealTop = element.getBoundingClientRect().top;
    const revealPoint = 100;

    if (revealTop < windowHeight - revealPoint) {
      element.classList.add("active");
    }

  });

}

window.addEventListener("scroll", reveal);



// VALIDACION FORMULARIO (Manejo de Éxito y Errores con el mismo Modal)

const form = document.getElementById("form");
const modalExito = document.getElementById("modal-exito");
const btnModalAceptar = document.getElementById("btn-modal-aceptar");
const modalMensajeTexto = document.getElementById("modal-mensaje-texto");

if (form && modalExito && btnModalAceptar) {

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    // 1. CONTROL DE ERROR: Si falta algún campo vacío
    if (nombre === "" || telefono === "" || email === "" || mensaje === "") {
      // Cambiamos el texto del modal por el mensaje de error
      modalMensajeTexto.innerText = "Por favor, completá todos los campos antes de enviar la consulta.";
      // Abrimos el cartel
      modalExito.classList.add("active");
      return; // Frena el envío
    }

    // 2. CONTROL DE ERROR: Si el formato del correo está mal
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      // Cambiamos el texto por el error de email
      modalMensajeTexto.innerText = "El correo electrónico ingresado no es válido. Por favor, revisalo.";
      // Abrimos el cartel
      modalExito.classList.add("active");
      return; // Frena el envío
    }

    // 3. CASO DE ÉXITO: Si todo está perfecto
    modalMensajeTexto.innerText = `¡Muchas gracias, ${nombre}! Tu consulta fue enviada con éxito. Nos comunicaremos a la brevedad.`;
    modalExito.classList.add("active");

    // Limpiamos los campos del formulario
    form.reset();
  });

  // Funcionalidad para CERRAR el modal al hacer clic en "Aceptar" (Sirve para errores y éxito)
  btnModalAceptar.addEventListener("click", () => {
    modalExito.classList.remove("active");
  });
}





// INTERACTIVIDAD DE LA GALERÍA

// Buscamos los elementos en la página
const fotos = document.querySelectorAll(".gallery img");
const visor = document.getElementById("lightbox");
const visorImg = document.getElementById("lightbox-img");
const botonCerrar = document.querySelector(".lightbox-close");

// Si estamos en la página de galería y existen las fotos...
if (fotos.length > 0 && visor) {

  // Al hacer clic en cualquier foto de la grilla
  fotos.forEach(foto => {
    foto.addEventListener("click", () => {
      visorImg.src = foto.src; // Le pasa la foto al visor grande
      visor.classList.add("active"); // Muestra el visor
    });
  });

  // Al hacer clic en la X
  botonCerrar.addEventListener("click", () => {
    visor.classList.remove("active"); // Oculta el visor
  });

  // Si hacen clic en el fondo negro (afuera de la foto), también se cierra
  visor.addEventListener("click", (e) => {
    if (e.target === visor) {
      visor.classList.remove("active");
    }
  });
}