// chatbot.js — versión corregida + botones con acciones reales
(() => {

  // === CONFIG GENERAL ===
  const ENABLE_REMOTE = false;   // lo dejamos apagado porque no usas backend
  const BACKEND_CHAT_ENDPOINT = "";


  // === INTENTS LOCALES ===
  const INTENTS = [
    {
      id: "saludo",
      examples: ["hola", "buenas", "que tal", "buenos dias"],
      response: "¡Hola! 👋 ¿Qué te gustaría consultar?",
      quick_replies: [
        "Ver Biografías",
        "Ver Valores",
        "Misión",
        "Visión",
        "Contacto"
      ]
    },

    {
      id: "biografias",
      examples: ["biografias", "ver biografias", "estudiantes"],
      response: "Aquí tienes las biografías disponibles:",
      quick_replies: [
        "Biografía: Michael",
        "Biografía: Joel",
        "Abrir página completa"
      ]
    },

    {
      id: "valores",
      examples: ["valores", "valor", "principios"],
      response: "Estos son algunos valores institucionales:",
      quick_replies: [
        "Responsabilidad",
        "Colaboración",
        "Respeto",
        "Transparencia"
      ]
    },

    {
      id: "mision",
      examples: ["mision", "cual es la mision"],
      response: "Esta es la misión institucional:",
      quick_replies: ["Ver Misión"]
    },

    {
      id: "vision",
      examples: ["vision", "cual es la vision"],
      response: "Esta es la visión institucional:",
      quick_replies: ["Ver Visión"]
    },

    {
      id: "contacto",
      examples: ["contacto", "correo", "telefono"],
      response: "¿Qué deseas abrir?",
      quick_replies: ["Ir a Contacto", "Correo institucional"]
    },

    {
      id: "despedida",
      examples: ["gracias", "nos vemos"],
      response: "¡Con gusto! Si necesitas algo más aquí estaré 😊"
    }
  ];


  // === ELEMENTOS UI ===
  const toggleBtn = document.getElementById("chat-toggle");
  const windowEl = document.getElementById("chat-window");
  const closeBtn = document.getElementById("chat-close");
  const messagesEl = document.getElementById("chatMessages");
  const inputEl = document.getElementById("chatInput");
  const sendBtn = document.getElementById("chatSend");
  const typingEl = document.getElementById("chatTyping");
  const quickEl = document.getElementById("quickReplies");

  if (!toggleBtn || !windowEl) return console.warn("Chatbot: no se encontró HTML.");

  let history = [];


  // === FUNCIONES UI ===

  function openChat() {
    windowEl.setAttribute("aria-hidden", "false");
    windowEl.style.display = "flex";
  }

  function closeChat() {
    windowEl.setAttribute("aria-hidden", "true");
    windowEl.style.display = "none";
  }

  function appendMessage(role, text) {
    const div = document.createElement("div");
    div.className = "msg " + (role === "user" ? "user" : "bot");
    div.innerHTML = text;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function showTyping(on) {
    typingEl.style.display = on ? "block" : "none";
  }

  function showQuick(options) {
    quickEl.innerHTML = "";
    if (!options) return;

    options.forEach(opt => {
      const b = document.createElement("button");
      b.className = "quick-btn";
      b.textContent = opt;
      b.onclick = () => handleQuickAction(opt);
      quickEl.appendChild(b);
    });
  }

  // === ACCIONES REALES DE BOTONES ===
  function handleQuickAction(text) {

    // Navegación interna REAL
    const actions = {
      "Ver Biografías": () => window.location.href = "bios.html",
      "Abrir página completa": () => window.location.href = "bios.html",

      "Biografía: Michael": () => window.location.href = "bios.html#story-a-1",
      "Biografía: Joel": () => window.location.href = "bios.html#story-b-1",

      "Ver Misión": () => document.querySelector("#card-mision")?.scrollIntoView({ behavior:"smooth" }),
      "Ver Visión": () => document.querySelector("#card-vision")?.scrollIntoView({ behavior:"smooth" }),

      "Ir a Contacto": () => window.location.href = "about.html#contact",
      "Correo institucional": () => appendMessage("bot", "📧 contacto@ejemplo.com"),

      // Valores → abre el modal del glosario
      "Responsabilidad": () => openGlossary("Responsabilidad"),
      "Colaboración": () => openGlossary("Colaboración"),
      "Respeto": () => openGlossary("Respeto"),
      "Transparencia": () => openGlossary("Transparencia")
    };

    if (actions[text]) {
      actions[text]();
      appendMessage("user", text);
      return;
    }

    // Si no es acción → procesarlo como mensaje
    processUserMessage(text);
  }


  // === ABRIR MODAL DE GLOSARIO ===
  function openGlossary(term) {
    const modal = new bootstrap.Modal(document.getElementById("glossaryModal"));
    document.getElementById("glossaryTitle").textContent = term;

    const defs = {
      "Responsabilidad": "Cumplir con compromisos…",
      "Colaboración": "Trabajo conjunto…",
      "Respeto": "Reconocer la dignidad…",
      "Transparencia": "Actuar con claridad…"
    };

    document.getElementById("glossaryBody").textContent = defs[term] || "Sin definición.";
    modal.show();
  }


  // === PROCESAR MENSAJE DE USUARIO ===
  async function processUserMessage(text) {
    if (!text) return;

    appendMessage("user", text);
    inputEl.value = "";
    showQuick([]);

    const found = findIntent(text);

    if (found) {
      showTyping(true);
      await wait(500);
      showTyping(false);
      appendMessage("bot", found.response);
      showQuick(found.quick_replies);
      return;
    }

    appendMessage("bot", "No entendí bien 🤔 ¿Puedes intentar de nuevo?");
    showQuick(["Ver Biografías", "Contacto"]);
  }

  function findIntent(text) {
    const t = text.toLowerCase();
    let best = null;
    let score = 0;

    for (const intent of INTENTS) {
      for (const ex of intent.examples) {
        if (t.includes(ex)) {
          if (ex.length > score) {
            best = intent;
            score = ex.length;
          }
        }
      }
    }

    return best;
  }

  function wait(ms) {
    return new Promise(res => setTimeout(res, ms));
  }


  // === EVENTOS ===
  toggleBtn.onclick = openChat;
  closeBtn.onclick = closeChat;

  sendBtn.onclick = () => processUserMessage(inputEl.value.trim());
  inputEl.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      processUserMessage(inputEl.value.trim());
    }
  });

  // Mensaje inicial
  appendMessage("bot", "Hola 👋 Soy el asistente de UTELVT. ¿Qué deseas consultar?");
  showQuick(["Ver Biografías", "Ver Valores", "Contacto"]);

})();
