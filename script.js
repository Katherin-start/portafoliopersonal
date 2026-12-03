/* =========================================================
   Katherin Leyva Calero — script
   ========================================================= */

/* ---------- MIS PROYECTOS (edita aquí) ----------
   Los 3 primeros se muestran siempre; el resto aparece con "Ver todos". */
const PROJECTS = [
  { img: "voyage", format: "png", tag: "Web · Turismo", name: "Voyage",
    desc: "Sitio de turismo para explorar destinos y paquetes de viaje.", url: "https://roaring-gumption-5f5689.netlify.app/" },
  { img: "vitalcare", format: "png", tag: "Web · Salud", name: "VitalCare",
    desc: "Prototipo de sistema integral de gestión clínica con panel administrativo.", url: "https://vitalcare-iota.vercel.app/vitalcare-login/InicioSesion.html" },
  { img: "sentinel-ai", format: "png", tag: "Seguridad · IA", name: "SENTINEL AI",
    desc: "Dashboard de videovigilancia con detecciones de IA y gestión de alertas.", url: "https://sentinel-ai-theta-ten.vercel.app/dashboard/Dashboard.html" },
  { img: "luzia-ai", tag: "Web · IA", name: "A·I·BOT",
    desc: "Asistente web de inteligencia artificial con interfaz conversacional.", url: "https://luziaia.netlify.app/" },
  { img: "estudio-juridico", format: "png", tag: "Web · Legal", name: "Morales & Asociados",
    desc: "Sitio web para estudio jurídico, con servicios, equipo y contacto.", url: "https://portafoliodeabogados.netlify.app/" },
  { img: "lexpanel", format: "png", tag: "Web · Administración", name: "LexPanel",
    desc: "Panel para abogados: clientes, casos, agenda de audiencias y notas.", url: "https://paneladmi.netlify.app/" },
  { img: "dentalcare", tag: "Web + Móvil", name: "DentalCare",
    desc: "Sistema web y móvil para la gestión de una clínica dental.", url: "https://dentalcare-panel-admin.vercel.app/" },
  { img: "logistix", tag: "Web · ERP", name: "Logistix",
    desc: "Control de inventario, almacenes y despachos en tiempo real.", url: "https://logistix-web-nine.vercel.app/index.html" },
  { img: "fitzone-m", tag: "App Móvil", name: "FitZone",
    desc: "App de entrenamiento con rutinas, progreso y membresías.", url: "https://fitzone-app-ten.vercel.app/" },
  { img: "academix", tag: "Plataforma Web", name: "Academix",
    desc: "Gestión escolar: matrículas, asistencias, notas y pagos.", url: "https://academix-web-psi.vercel.app/index.html" },
  { img: "fintrack-m", tag: "App Móvil", name: "FinTrack",
    desc: "Finanzas personales: balance, presupuestos y ahorros.", url: "https://fintrack-app-mocha.vercel.app/" },
  { img: "novastay-m", tag: "App Móvil", name: "NovaStay",
    desc: "Reservas para hoteles boutique con experiencia elegante.", url: "https://nova-stay-app.vercel.app/" },
];

/* ---------- TECNOLOGÍAS ---------- */
const DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons";
const TECH = [
  // Lenguajes
  ["JavaScript", "javascript/javascript-original"],
  ["Python", "python/python-original"],
  ["Java", "java/java-original"],
  ["Kotlin", "kotlin/kotlin-original"],
  ["Swift", "swift/swift-original"],
  ["Dart", "dart/dart-original"],
  ["C#", "csharp/csharp-original"],
  // Frontend
  ["React", "react/react-original"],
  ["Next.js", "nextjs/nextjs-original", "next"],
  ["Angular", "angular/angular-original"],
  // Móvil
  ["Flutter", "flutter/flutter-original"],
  ["React Native", "react/react-original"],
  ["Android", "android/android-original"],
  ["iOS", "apple/apple-original", "light"],
  // Backend
  ["Node.js", "nodejs/nodejs-original"],
  ["Express", "express/express-original", "light"],
  ["Django", "django/django-plain", "light"],
  ["Spring Boot", "spring/spring-original"],
  [".NET", "dot-net/dot-net-original"],
  // Bases de datos
  ["PostgreSQL", "postgresql/postgresql-original"],
  ["MySQL", "mysql/mysql-original"],
  ["SQL Server", "microsoftsqlserver/microsoftsqlserver-plain"],
  ["MongoDB", "mongodb/mongodb-original"],
  ["Firebase", "firebase/firebase-original"],
  // Herramientas
  ["Git", "git/git-original"],
  ["Docker", "docker/docker-original"],
];

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

const techItems = (hidden) => TECH.map(([n, p, cls = ""]) =>
  `<li${hidden ? ' aria-hidden="true"' : ""}><img class="${cls}" src="${DEV}/${p}.svg" alt="" />${n}</li>`).join("");
$("#tech").innerHTML = techItems(false) + techItems(true); // doble para el carrusel infinito

$("#projects").innerHTML = PROJECTS.map((p, i) => `
  <a class="proj" href="${p.url}" target="_blank" rel="noopener" ${i > 2 ? "hidden" : ""}>
    <div class="proj__img"><img src="assets/${p.img}.${p.format || "jpg"}" alt="${p.name}" loading="lazy" /><span class="proj__tag">${p.tag}</span></div>
    <div class="proj__body">
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <span class="proj__go"><svg><use href="#i-right"/></svg></span>
    </div>
  </a>`).join("");

const more = $("#more");
more.addEventListener("click", () => {
  const hidden = $$(".proj[hidden]");
  if (hidden.length) {
    hidden.forEach((el) => el.removeAttribute("hidden"));
    more.firstChild.textContent = "Ver menos ";
  } else {
    $$(".proj").slice(3).forEach((el) => el.setAttribute("hidden", ""));
    more.firstChild.textContent = "Ver todos los proyectos ";
    $("#proyectos").scrollIntoView({ behavior: "smooth" });
  }
});

/* ---------- NAV ---------- */
const nav = $("#nav");
$("#burger").addEventListener("click", () => nav.classList.toggle("open"));
$$("[data-link]").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));
const onScroll = () => nav.classList.toggle("scrolled", scrollY > 20);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

// enlace activo según la sección visible
const links = $$(".nav__links a");
const spy = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
["inicio", "habilidades", "proyectos", "sobre-mi", "servicios", "proceso", "contacto"].forEach((id) => spy.observe(document.getElementById(id)));

/* ---------- FOTO: movimiento suave con el mouse ---------- */
(function tilt() {
  const el = $("#visual");
  if (!matchMedia("(hover: hover)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  el.addEventListener("animationend", (e) => { if (e.target === el) { el.classList.remove("in"); el.style.opacity = 1; } });
  addEventListener("pointermove", (e) => {
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    el.style.transform = `perspective(1200px) rotateY(${x * 5}deg) rotateX(${-y * 4}deg)`;
  });
})();

/* ---------- CONTADORES + REVEAL ---------- */
function countUp(el) {
  const to = +el.dataset.count, pre = el.dataset.pre || "", suf = el.dataset.suf || "", t0 = performance.now();
  (function f(t) {
    const p = Math.min(1, (t - t0) / 1400);
    el.textContent = pre + Math.round((1 - Math.pow(1 - p, 4)) * to) + suf;
    if (p < 1) requestAnimationFrame(f);
  })(t0);
}
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add("show");
  $$("[data-count]", e.target).forEach(countUp);
  io.unobserve(e.target);
}), { threshold: 0.12 });
$$(".reveal").forEach((el) => io.observe(el));

$("#yr").textContent = new Date().getFullYear();

/* ---------- CHAT DEL PORTAFOLIO ---------- */
const chatToggle = $("#chat-toggle");
const chatPanel = $("#chat-panel");
const chatClose = $("#chat-close");
const chatMessages = $("#chat-messages");
const chatForm = $("#chat-form");
const chatInput = $("#chat-input");
const chatSend = $("#chat-send");
const chatStatus = $("#chat-status");
let conversation = [];

function setChatOpen(open) {
  chatPanel.hidden = !open;
  chatToggle.setAttribute("aria-expanded", String(open));
  if (open) chatInput.focus();
  else chatToggle.focus();
}

function appendChatMessage(role, text) {
  const message = document.createElement("p");
  message.className = `chat-message chat-message--${role}`;
  message.textContent = text;
  chatMessages.append(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

chatToggle.addEventListener("click", () => setChatOpen(chatPanel.hidden));
chatClose.addEventListener("click", () => setChatOpen(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !chatPanel.hidden) setChatOpen(false);
});

chatForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const text = chatInput.value.trim();
  if (!text || chatSend.disabled) return;

  appendChatMessage("user", text);
  chatInput.value = "";
  chatInput.disabled = true;
  chatSend.disabled = true;
  chatStatus.textContent = "Escribiendo...";

  const messages = [...conversation, { role: "user", content: text }].slice(-8);
  try {
    const response = await fetch("/.netlify/functions/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages })
    });
    let data;
    try {
      data = await response.json();
    } catch {
      throw new Error("El asistente devolvió una respuesta inválida. Intenta de nuevo.");
    }
    if (!response.ok) throw new Error(data.error || "No se pudo obtener una respuesta.");
    if (typeof data.reply !== "string" || !data.reply.trim()) {
      throw new Error("El asistente no devolvió una respuesta. Intenta de nuevo.");
    }

    const reply = data.reply.trim();
    appendChatMessage("assistant", reply);
    conversation = [...messages, { role: "assistant", content: reply }].slice(-8);
    chatStatus.textContent = "";
  } catch (error) {
    chatStatus.textContent = error instanceof TypeError
      ? "No se pudo conectar con el asistente. Intenta de nuevo en unos momentos."
      : error.message;
  } finally {
    chatInput.disabled = false;
    chatSend.disabled = false;
    chatInput.focus();
  }
});
