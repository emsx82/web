/* ==========================================================
   CHANGUINOLA TECH SOLUTIONS - Funciones interactivas
   Para editar productos, servicios, promociones o galería,
   cambia solo los arreglos de abajo.
   ========================================================== */

// ---------- 1. CONFIGURACIÓN ----------
const CONFIG = {
  // Número de WhatsApp en formato internacional: 507 + número (sin guiones).
  // ⚠️ Verifica que 6885-6789 sea el número de WhatsApp del negocio.
  whatsapp: "50768856789",
  businessName: "Changuinola Tech Solutions"
};

// Mensajes predefinidos según el botón presionado
const MESSAGES = {
  general: "Hola, quisiera información sobre los servicios y productos de Changuinola Tech Solutions.",
  productos: "Hola, quisiera consultar sobre este producto:",
  servicios: "Hola, quisiera solicitar este servicio:",
  promociones: "Hola, quiero información sobre esta promoción:"
};

// Crea el enlace de WhatsApp con el mensaje ya escrito
function waLink(text) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
}

// ---------- 2. ICONOS SVG ----------
const ICONS = {
  laptop: '<svg class="icon" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/></svg>',
  pc: '<svg class="icon" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="13" rx="2"/><path d="M8 21h8M12 16v5"/></svg>',
  keyboard: '<svg class="icon" viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/></svg>',
  usb: '<svg class="icon" viewBox="0 0 24 24"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M10 7h4M10 11h4"/></svg>',
  cable: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 4h4v4H4zM16 16h4v4h-4z"/><path d="M8 6h4a4 4 0 0 1 4 4v4a4 4 0 0 0 4 4"/></svg>',
  wrench: '<svg class="icon" viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0 5 5L11 20a2.1 2.1 0 0 1-3-3l8.7-8.7z"/></svg>',
  install: '<svg class="icon" viewBox="0 0 24 24"><path d="M12 3v12m0 0l-4-4m4 4l4-4"/><rect x="3" y="17" width="18" height="4" rx="1"/></svg>',
  clean: '<svg class="icon" viewBox="0 0 24 24"><path d="M12 2v6M8 8h8l-1 6H9z"/><path d="M7 14l-2 8M12 14v8M17 14l2 8"/></svg>',
  tag: '<svg class="icon" viewBox="0 0 24 24"><path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>'
};

// ---------- 3. CONTENIDO (EDITABLE) ----------

// Productos: precios referenciales. "img" es opcional; si no existe, se muestra el icono.
const PRODUCTS = [
  { name: "Teclados, mouse y audífonos", icon: "keyboard", price: "B/. 8.00 – B/. 25.00",
    desc: "Periféricos con conexión USB o inalámbrica para trabajo, estudio y entretenimiento.",
    img: "img/teclado.jpg.jpg" },
  { name: "Memorias USB", icon: "usb", price: "B/. 5.00 – B/. 12.00",
    desc: "Almacenamiento portátil de distintas capacidades para respaldar tus archivos.",
    img: "img/ubb.jpg" },
  { name: "Cargadores, cables y adaptadores", icon: "cable", price: "B/. 6.00 – B/. 15.00",
    desc: "Accesorios de carga y conexión compatibles con tus dispositivos.",
    img: "img/cargador.jpg" }
];

// Servicios con precios referenciales
const SERVICES = [
  { name: "Reparación de laptops y PC", icon: "laptop", price: "B/. 15.00 – B/. 60.00",
    desc: "Diagnóstico y reparación de laptops y computadoras de escritorio.",
    img: "img/reparacion.jpg" },
  { name: "Mantenimiento preventivo y correctivo", icon: "wrench", price: "B/. 15.00 – B/. 25.00",
    desc: "Revisión periódica para prevenir fallas y corrección de problemas existentes.",
    img: "img/mantenimiento.jpg" },
  { name: "Instalación de programas y sistemas", icon: "install", price: "B/. 20.00 – B/. 30.00",
    desc: "Instalación de programas y sistemas operativos, listos para usar.",
    img: "img/intalacion.jpg" },
  { name: "Limpieza interna y optimización", icon: "clean", price: "B/. 15.00 – B/. 20.00",
    desc: "Limpieza interna y ajustes para que tu equipo recupere velocidad.",
    img: "img/optimizacion.jpg" }
];

// Promociones: edítalas aquí. Si pones price: "" se muestra "Consultar precio".
const PROMOS = [
  { name: "Descuento en mantenimiento", icon: "wrench", price: "",
    desc: "Promoción especial en mantenimiento preventivo de computadoras. Consulta las condiciones.",
    img: "img/descuento.png" },
  { name: "Limpieza interna de laptops", icon: "clean", price: "",
    desc: "Ofertas en limpieza interna para laptops. Mejora la temperatura y el rendimiento.",
    img: "img/interna.png" },
  { name: "Ofertas en accesorios", icon: "tag", price: "",
    desc: "Descuentos en teclados, mouse, memorias USB, cargadores y cables.",
    img: "img/Designer.png" }
];

// Galería: fotos de laptops, accesorios, reparaciones, herramientas y productos
const GALLERY = [
  { src: "img/laptop.jpg.jpg", caption: "Laptops y computadoras" },
  { src: "img/acesoriopc.jpg.jpg", caption: "Accesorios tecnológicos" },
  { src: "img/reparacion.jpg.jpg", caption: "Reparación de equipos" },
  { src: "img/herramientas.jpg.jpg", caption: "Herramientas de mantenimiento" },
  { src: "img/otro.jpg.jpg", caption: "Productos disponibles" },
  { src: "img/limpiesainterna.jpg.jpg", caption: "Limpieza interna" }
];

// ---------- 4. GENERAR TARJETAS ----------

// Plantilla común para productos, servicios y promociones
function card({ name, icon, price, desc, img }, msgKey, buttonText, isPromo = false) {
  const priceHTML = price
    ? `<span class="price">${price}</span>`
    : `<span class="price">Consultar precio</span>`;
  const badge = isPromo ? `<span class="badge">OFERTA</span>` : "";
  return `
    <article class="card reveal">
      <div class="card-media">
        ${badge}
        ${ICONS[icon] || ""}
        <img src="${img}" alt="${name}" loading="lazy" onerror="this.remove()">
      </div>
      <div class="card-body">
        <h3>${name}</h3>
        <p>${desc}</p>
        ${priceHTML}
        <a class="btn btn-whatsapp btn-sm" href="${waLink(MESSAGES[msgKey] + " " + name)}" target="_blank" rel="noopener">${buttonText}</a>
      </div>
    </article>`;
}

function renderSections() {
  const put = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  put("productsGrid", PRODUCTS.map(p => card(p, "productos", "Consultar por WhatsApp")).join(""));
  put("servicesGrid", SERVICES.map(s => card(s, "servicios", "Solicitar servicio")).join(""));
  put("promosGrid", PROMOS.map(p => card(p, "promociones", "Aprovechar oferta", true)).join(""));
  put("galleryGrid", GALLERY.map(g => `
    <figure>
      <img src="${g.src}" alt="${g.caption}" loading="lazy" onerror="this.remove()">
      <figcaption>${g.caption}</figcaption>
    </figure>`).join(""));
}

// ---------- 5. FUNCIONES INTERACTIVAS ----------

function setupWhatsAppLinks() {
  // Enlaces con data-wa="general" (encabezado, hero, botón flotante, contacto)
  document.querySelectorAll("[data-wa]").forEach(a => {
    a.href = waLink(MESSAGES[a.dataset.wa] || MESSAGES.general);
    a.target = "_blank";
    a.rel = "noopener";
  });
}

function setupHeader() {
  const header = document.getElementById("header");
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  // Fondo del encabezado al hacer scroll
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  });

  // Menú para celulares
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  // Cierra el menú al elegir una opción
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));
}

function setupReveal() {
  // Anima elementos al entrar en pantalla
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

function setupLightbox() {
  if (!document.getElementById("galleryGrid")) return;
  const box = document.getElementById("lightbox");
  const boxImg = document.getElementById("lightboxImg");

  // Abre la imagen al hacer clic en la galería
  document.getElementById("galleryGrid").addEventListener("click", e => {
    const fig = e.target.closest("figure");
    if (!fig) return;
    const img = fig.querySelector("img");
    if (!img) return;
    boxImg.src = img.src;
    boxImg.alt = img.alt;
    box.classList.add("open");
    box.setAttribute("aria-hidden", "false");
  });

  const close = () => {
    box.classList.remove("open");
    box.setAttribute("aria-hidden", "true");
  };
  document.getElementById("lightboxClose").addEventListener("click", close);
  box.addEventListener("click", e => { if (e.target === box) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
}

// Configuración de música: cambia el nombre o la ruta del archivo aquí.
// Coloca el archivo dentro de la carpeta "musica/".
const MUSIC_FILE = "musica/fondo.mp3.mp3";

// Música ambiental generada (respaldo si no hay archivo de música).
function startSynth() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 900;
  filter.connect(master);

  const nodes = [];
  [110, 164.81, 220, 277.18].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    osc.type = i % 2 ? "sawtooth" : "sine";
    osc.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.value = 0.04;
    osc.connect(g);
    g.connect(filter);
    osc.start();
    nodes.push(osc);
  });

  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.08;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 400;
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  lfo.start();
  nodes.push(lfo);

  master.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 2);

  return {
    stop() {
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 1);
      setTimeout(() => { nodes.forEach(n => n.stop()); ctx.close(); }, 1100);
    }
  };
}

function setupMusic() {
  const btn = document.getElementById("musicBtn");
  const label = btn.querySelector("span");
  const audio = new Audio(MUSIC_FILE);
  audio.loop = true;
  audio.volume = 0.4;

  let playing = false;
  let synth = null;

  function setUI(on) {
    btn.classList.toggle("on", on);
    btn.setAttribute("aria-pressed", on);
    label.textContent = on ? "Desactivar música" : "Activar música";
  }

  // Inicia la música (archivo de musica/, o música generada si no hay archivo)
  function startNow() {
    audio.play()
      .then(() => { playing = true; setUI(true); })
      .catch(() => {
        // No hay archivo o no se puede reproducir: usa la música generada
        if (!synth) synth = startSynth();
        playing = true;
        setUI(true);
      });
  }

  function stop() {
    audio.pause();
    if (synth) { synth.stop(); synth = null; }
    playing = false;
    setUI(false);
  }

  // 1) Al entrar a la página: intenta reproducir sin que el visitante haga nada.
  //    Algunos navegadores lo bloquean; en ese caso pasa al paso 2.
  audio.play()
    .then(() => { playing = true; setUI(true); })
    .catch(() => {
      // 2) Primer toque, clic o tecla en la página: inicia la música.
      const firstInteraction = () => {
        ["pointerdown", "keydown", "touchstart"].forEach(ev =>
          document.removeEventListener(ev, firstInteraction));
        if (!playing) startNow();
      };
      ["pointerdown", "keydown", "touchstart"].forEach(ev =>
        document.addEventListener(ev, firstInteraction));
    });

  // 3) El botón sigue sirviendo para activar o desactivar la música
  btn.addEventListener("click", () => {
    playing ? stop() : startNow();
  });
}

// Formulario: arma el mensaje y lo envía por WhatsApp (sin servidor)
function setupForm() {
  if (!document.getElementById("contactForm")) return;
  const form = document.getElementById("contactForm");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(form);
    const text =
      `Hola, soy ${d.get("nombre")} (tel: ${d.get("telefono")}).\n` +
      `Necesito: ${d.get("interes")}.\n` +
      `${d.get("mensaje") || ""}`.trim();
    window.open(waLink(text), "_blank", "noopener");
    form.reset();
  });
}

// ---------- 6. INICIO ----------
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  renderSections();
  setupWhatsAppLinks();
  setupHeader();
  setupReveal();
  setupLightbox();
  setupMusic();
  setupForm();
});
