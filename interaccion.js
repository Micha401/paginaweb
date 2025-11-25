// interaccion.js — control de modales, glosario y contenido dinámico
document.addEventListener('DOMContentLoaded', function(){
  // Year in footers
  document.querySelectorAll('#year,#yearA,#yearB').forEach(el=> el && (el.textContent = new Date().getFullYear()));

  // Glossary modal population
  const glossaryModal = document.getElementById('glossaryModal');
  if (glossaryModal) {
    glossaryModal.addEventListener('show.bs.modal', function (event) {
      const button = event.relatedTarget;
      const term = button ? button.getAttribute('data-term') : 'Término';
      const title = glossaryModal.querySelector('#glossaryTitle');
      const body = glossaryModal.querySelector('#glossaryBody');

      const defs = {
        'Responsabilidad':'Cumplir con los compromisos asumidos, actuar con ética y asumir las consecuencias de nuestras decisiones. En la universidad significa entregar trabajos a tiempo, respetar normas y contribuir al bienestar común.',
        'Colaboración':'Trabajar en conjunto para alcanzar objetivos compartidos, valorando las ideas y aportes de los demás. En el ámbito académico se refleja en proyectos grupales, investigación interdisciplinaria y apoyo mutuo entre estudiantes y docentes.',
        'Respeto':'Reconocer la dignidad de cada persona, aceptar la diversidad y mantener relaciones basadas en consideración y empatía. En la vida universitaria implica escuchar opiniones distintas, cuidar el trato y valorar la pluralidad cultural. ',
        'Transparencia':'Actuar con honestidad y claridad, compartiendo información de manera abierta y accesible. En la universidad se traduce en procesos justos, comunicación clara y rendición de cuentas en la gestión académica y administrativa.  '
      };

      title.textContent = term;
      body.textContent = defs[term] || 'Definición no disponible.';
    });
  }

  // Biografías: contenido de ejemplo
  window.storyData = {
    'story-a-1':{title:'Infancia — Michael Gomez', text:'Durante mi infancia viví un tiempo en Quito. Recuerdo con alegría las tardes en el barrio, cuando el sol caía y las calles se llenaban de risas. Me gustaba mucho jugar fútbol con mis amigos; armábamos partidos improvisados con piedras como arcos y la emoción era siempre la misma: correr, competir y celebrar cada gol como si fuera el más importante del mundo. Aquellos momentos sencillos marcaron mi niñez y me dejaron recuerdos que aún me acompañan.', images:['niñomicha.jpg','infamicha.jpg']},
    'story-a-2':{title:'Educación inicial — Michael Gomez', text:'Gran parte de mi formación escolar y colegial la viví en un colegio particular llamado Braian Young School. Era una institución con un estilo muy marcado, casi militar, parecido al Cotac, donde la disciplina y la organización eran parte del día a día. Entre uniformes, marchas y reglas estrictas, aprendí a valorar la constancia y el esfuerzo, aunque también encontraba momentos para compartir con mis compañeros y darle un toque más humano a esa rutina tan estructurada.  ', images:['colemicha.jpg','colemicha2.jpg']},
    'story-a-3':{title:'Universidad — Michael Gomez', text:'Tras la pandemia mi camino tomó un nuevo rumbo. Me mudé a La Concordia para continuar mis estudios universitarios en la Luis Vargas Torres, extensión Santo Domingo, donde inicié una nueva etapa académica. Allí decidí estudiar otra carrera: la de paramédico, una elección que reflejaba mi interés por el cuidado y la salud. Además, en Santo Domingo me formé en el Instituto CGE, lo que me permitió fortalecer aún más mi preparación y abrir nuevas oportunidades en el ámbito profesional. ', images:['uni.jpg','unimicha.jpg']},
    'story-a-4':{title:'Proyección — Michael Gomez', text:'Mi proyección es culminar la carrera y ejercer cualquiera de las dos profesiones que he logrado obtener. Ya sea en el ámbito universitario o en la formación técnica como paramédico, mi objetivo es poner en práctica lo aprendido y construir un futuro sólido. Aspiro a alcanzar una estabilidad económica suficiente que me permita vivir con tranquilidad y seguir creciendo, tanto en lo personal como en lo profesional. ', images:['futumicha.jpg']},

    'story-b-1':{title:'Infancia — Joel Cabrera', text:'Mi infancia fue tranquila, marcada por momentos sencillos y felices. Desde pequeño le llamó mucho la atención el fútbol, un deporte que lo acompañó en sus juegos y en sus primeras amistades. Las tardes se llenaban de partidos improvisados, donde la diversión y la pasión por la pelota eran protagonistas de su infancia.  ', images:['ninñojoe.jpg']},
    'story-b-2':{title:'Educación inicial— Joel Cabrera', text:'realize mis estudios en Santo Domingo de los Tsáchilas, Ecuador. Allí asistió a la Unidad Educativa Alessandro Volta, donde culminó su formación primaria. Fue una etapa tranquila y significativa, en la que además de aprender lo académico, fortaleció su gusto por el fútbol y compartió momentos importantes con sus amigos.', images:['colegiojoel.jpg']},
    'story-b-3':{title:'Universidad — Joel Cabrera', text:'Después de culminar la primaria en la Unidad Educativa Alessandro Volta, decidí continuar su formación superior. Ingresó a la Universidad Técnica Luis Vargas Torres de Esmeraldas, donde eligí estudiar Ingeniería, motivado por su gusto en el ámbito tecnológico. Esta carrera representa para mi una oportunidad de crecer en un campo que siempre le ha llamado la atención, combinando disciplina con curiosidad por la innovación.  ', images:['unijoel.jpg', 'uni.jpg']},
    'story-b-4':{title:'Proyección — Joel Cabrera', text:'A futuro, sueño con ejercer en el ámbito de la tecnología práctica, dedicándome a las reparaciones de teléfonos y laptops. Este camino me permitirá unir mi interés por la ingeniería con un trabajo concreto y útil para la comunidad. Mi objetivo es alcanzar una buena estabilidad económica, construyendo un futuro seguro y sostenible gracias a las habilidades que eh ido desarrollando.', images:['repajoel.jpg']}
  };

  // Cargar noticias (si existe)
  const newsList = document.getElementById('newsList');
  if (newsList) {
    fetch('assets/data/news.json')
      .then(r => {
        if (!r.ok) throw new Error('No se encontró news.json');
        return r.json();
      })
      .then(items => {
        items.slice(0,4).forEach(n => {
          const col = document.createElement('div'); col.className = 'col-md-6';
          const article = document.createElement('article');
          article.className = 'card p-3 h-100';
          article.innerHTML = `
            <h5>${escapeHtml(n.title)}</h5>
            <small class="text-muted">${new Date(n.date).toLocaleDateString()}</small>
            <p>${escapeHtml(n.excerpt)}</p>
            ${n.url ? `<a href="${n.url}" class="stretched-link">Leer más</a>` : ''}
          `;
          col.appendChild(article);
          newsList.appendChild(col);
        });
      })
      .catch(err => {
        const errEl = document.getElementById('newsError');
        if (errEl) { errEl.classList.remove('visually-hidden'); }
        console.warn('No se pudieron cargar noticias:', err);
      });
  }
});

// Utility: safe text
function escapeHtml(s){ return (s+'').replace(/[&<>"']/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[c]); }

// Toggle subs used both as click and keyboard friendly
function toggleSubs(id){
  const el = document.getElementById(id);
  if(!el) return;
  const bs = new bootstrap.Collapse(el, {toggle:false});
  if (el.classList.contains('show')) {
    bs.hide();
    el.setAttribute('aria-hidden','true');
  } else {
    bs.show();
    el.setAttribute('aria-hidden','false');
  }
}

// Open story modal
function openStory(key){
  const data = window.storyData && window.storyData[key];
  if(!data) return;
  const modalEl = document.getElementById('storyModal');
  const modal = new bootstrap.Modal(modalEl);
  document.getElementById('storyTitle').textContent = data.title;
  document.getElementById('storyText').textContent = data.text;

  const inner = document.getElementById('carouselInner');
  inner.innerHTML = '';
  if(data.images && data.images.length){
    data.images.forEach((src,i)=>{
      const div = document.createElement('div');
      div.className = 'carousel-item' + (i===0? ' active':'');
      div.innerHTML = `<img src="${src}" class="d-block w-100 rounded" alt="imagen">`;
      inner.appendChild(div);
    });
  } else {
    inner.innerHTML = '<div class="carousel-item active"><div class="p-5 text-center">Sin fotografías disponibles</div></div>';
  }

  modal.show();
}

// Bootstrap form validation (client-side)
(function () {
  'use strict'
  document.addEventListener('submit', function(e){
    const form = e.target;
    if (form && form.classList && form.classList.contains('needs-validation')) {
      if (!form.checkValidity()) {
        e.preventDefault();
        e.stopPropagation();
      }
      form.classList.add('was-validated');
    }
  }, true);
})();

// --- código anterior de interaccion.js se mantiene arriba ---
// A continuación añadimos la lógica para los toggles de misión/visión y accesibilidad

document.addEventListener('DOMContentLoaded', function(){
  // (la parte anterior ya establece year, storyData, carga de noticias, glossary, etc.)

  // --- Toggle expand/collapse para tarjetas (Misión, Visión) ---
  const toggles = document.querySelectorAll('.btn-toggle');
  toggles.forEach(btn => {
    const targetSelector = btn.getAttribute('data-target');
    const target = document.querySelector(targetSelector);
    const card = btn.closest('.interactive-card');

    // click normal
    btn.addEventListener('click', (e) => {
      const isExpanded = card.getAttribute('aria-expanded') === 'true';
      card.setAttribute('aria-expanded', (!isExpanded).toString());
      target.setAttribute('aria-hidden', isExpanded ? 'true' : 'false');
      btn.setAttribute('aria-expanded', (!isExpanded).toString());
      // ajusta el texto del botón
      btn.textContent = !isExpanded ? 'Cerrar' : 'Más';
    });

    // soporte teclado (Enter / Space) sobre la tarjeta
    if (card) {
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          btn.click();
        }
      });
      // click sobre la tarjeta también activa el toggle (mejora UX)
      card.addEventListener('click', (e) => {
        // prevenir doble disparo si clic fue en botón
        if (e.target.closest('.btn-toggle') ) return;
        btn.click();
      });
    }
  });

  // --- Animación sutil al enfocar tarjetas (accesibilidad visual) ---
  const interactiveCards = document.querySelectorAll('.interactive-card');
  interactiveCards.forEach(c => {
    c.addEventListener('focus', () => c.classList.add('focused'));
    c.addEventListener('blur', () => c.classList.remove('focused'));
  });

  // --- Extender definiciones del glosario con términos nuevos ---
  // si interaccion.js ya tiene defs, añadimos/actualizamos entradas
  if (window.storyData) {
    // no hacemos nada aquí con storyData; usamos defs del bloque original
  }

  // --- Mejora: cuando un valor es pulsado se asegura que el modal reciba el botón como relatedTarget ---
  // Bootstrap automáticamente pasa el botón como relatedTarget cuando usamos data-bs-toggle, así que no se requiere JS adicional.
});