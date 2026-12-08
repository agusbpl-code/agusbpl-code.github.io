'use strict';

const STORAGE_KEYS = {
  THEME: 'agusbpl_theme_v2',
  LANG: 'agusbpl_lang_v1',
};

const CONTACT = {
  email: 'agusplacenave@gmail.com',
  whatsappNumber: '5492241581038',
};

const TRANSLATIONS = {
  es: {
    'nav.builds': 'YouTube & Proyectos',
    'nav.services': 'Servicios',
    'nav.background': 'Stack & CV',
    'nav.contact': 'Contacto',
    'nav.cv': 'CV (PDF)',

    'hero.badge': 'YouTube @agusbpl · BI, Datos & IA',
    'hero.headline':
      'Construyo tableros de BI, sistemas de datos y herramientas con IA — y documento cómo funcionan en YouTube.',
    'hero.bio':
      'Creador técnico, Técnico en Informática y estudiante de 3.º año de Ciencia de Datos en Organizaciones (UNLP). Ayudo a negocios y equipos a ordenar sus datos y tomar decisiones claras con tableros y automatización, mientras comparto proyectos reales en mi canal.',
    'hero.ctaYoutube': 'Ver canal de YouTube',
    'hero.ctaWork': 'Trabajemos juntos',
    'hero.cardRole': 'Datos · BI · Agentes IA',
    'hero.statBuilds': 'Proyectos & Videos',
    'hero.statDegree': 'Ciencia de Datos',

    'builds.title': 'YouTube & Proyectos Destacados',
    'builds.subtitle':
      'Proyectos propios, tableros de BI y clases técnicas en @agusbpl. Haz clic en cualquier video para reproducirlo aquí mismo.',
    'builds.featuredBadge': '★ Destacado',
    'builds.watchOnYoutube': 'Ver en YouTube →',
    'builds.viewOnGithub': 'Ver GitHub →',
    'builds.playAria': 'Reproducir video:',

    'services.title': 'Servicios & Consultoría',
    'services.subtitle':
      'Soluciones concretas para negocios y equipos que necesitan visibilidad sobre sus números y menos trabajo manual.',
    'services.flagshipBadge': '★ Servicio Principal',
    'services.biTitle': 'BI & Tableros Interactivos',
    'services.biDesc':
      'Transformo planillas dispersas de Excel, Google Sheets o bases de datos en tableros claros y automatizados para seguir ventas, costos, stock y métricas clave en tiempo real.',
    'services.biPoint1': 'Modelado en PostgreSQL y consultas optimizadas',
    'services.biPoint2': 'Dashboards ejecutivos en Metabase o apps en Streamlit',
    'services.biPoint3': 'Documentación clara para que tu equipo lo use sin fricción',
    'services.biCta': 'Consultar por BI & Tableros →',

    'services.etlTitle': 'Limpieza de Datos & Pipelines',
    'services.etlDesc':
      'Ordeno, normalizo y valido datos crudos o inconsistentes antes de que arruinen tus reportes. Ideal si hoy pierdes horas copiando y pegando archivos cada semana.',
    'services.etlPoint1': 'Scripts reproducibles en Python para limpieza automática',
    'services.etlPoint2': 'Unificación de fuentes (CSV, Excel, Sheets, SQL)',
    'services.etlPoint3': 'Validaciones de calidad y reducción de errores manuales',
    'services.etlCta': 'Consultar por Limpieza de Datos →',

    'services.aiTitle': 'Automatización & Herramientas con IA',
    'services.aiDesc':
      'Desarrollo utilidades prácticas y flujos asistidos con LLMs para acelerar tareas repetitivas: análisis de documentos, clasificación de información y prototipos internos.',
    'services.aiPoint1': 'Agentes de IA aplicados a documentos y procesos reales',
    'services.aiPoint2': 'Despliegue limpio con Docker y entorno Linux',
    'services.aiPoint3': 'Enfoque práctico: herramientas que resuelven un cuello de botella',
    'services.aiCta': 'Consultar por Automatización IA →',

    'background.title': 'Stack Técnico, Formación & CV',
    'background.subtitle':
      'Base cuantitativa universitaria, experiencia técnica en sistemas y herramientas de producción para roles de Data, BI e IA.',
    'background.downloadCv': 'Imprimir / Guardar CV en PDF',

    'stack.dataTitle': 'Ciencia de Datos & ML',
    'stack.trees': 'Árboles de Decisión',
    'stack.stats': 'Estadística Inferencial',
    'stack.biTitle': 'BI, Datos & Ingeniería',
    'stack.aiTitle': 'IA & Prototipado',
    'stack.agents': 'Agentes de IA',
    'stack.aiDev': 'Desarrollo Asistido con IA',
    'stack.prototyping': 'Prototipado Rápido',

    'edu.unlpStatus': 'En curso · 3.º año',
    'edu.unlpDegree': 'Licenciatura en Ciencia de Datos en Organizaciones',
    'edu.unlpOrg': 'Facultad de Ciencias Económicas, Universidad Nacional de La Plata',
    'edu.unlpDesc':
      'Estadística, minería de datos, Machine Learning, bases de datos y gestión analítica orientada a organizaciones.',
    'edu.techStatus': 'Título Técnico',
    'edu.techMeta': 'Sistemas',
    'edu.techDegree': 'Técnico en Informática',
    'edu.techOrg': 'Formación técnica en sistemas, hardware y programación',
    'edu.techDesc':
      'Fundamentos sólidos en arquitectura de computadoras, sistemas operativos, redes, soporte técnico y lógica de programación.',
    'edu.langBadge': 'Idiomas',
    'edu.langTitle': 'Comunicación Técnica',
    'edu.esLabel': 'Español',
    'edu.esLevel': 'Nativo',
    'edu.enLabel': 'Inglés',
    'edu.enLevel': 'Intermedio (Lectura técnica fluida)',

    'contact.badge': 'Contacto Directo',
    'contact.title': '¿Tienes un proyecto de BI, datos o automatización en mente?',
    'contact.subtitle':
      'Escríbeme directo por WhatsApp o email. También estoy abierto a oportunidades laborales en Data Analytics, BI e IA.',
    'contact.waBtn': 'Escribir por WhatsApp',
    'contact.emailBtn': 'Enviar Email',
    'contact.copyEmail': 'Copiar email',
    'toast.emailCopied': 'Email copiado: agusplacenave@gmail.com',

    'wa.bi': 'Hola Agustín, me interesa consultar por un tablero de BI.',
    'wa.etl': 'Hola Agustín, necesito ordenar y automatizar datos en mi negocio.',
    'wa.ai': 'Hola Agustín, me gustaría consultar por automatización con IA.',

    'filter.all': 'Todos',
    'filter.ai': 'Proyectos & IA',
    'filter.bi': 'BI & Desarrollo',
    'filter.data': 'Ciencia de Datos',
  },

  en: {
    'nav.builds': 'YouTube & Builds',
    'nav.services': 'Services',
    'nav.background': 'Stack & CV',
    'nav.contact': 'Contact',
    'nav.cv': 'CV (PDF)',

    'hero.badge': 'YouTube @agusbpl · BI, Data & AI',
    'hero.headline':
      'I build BI dashboards, data systems, and practical AI tools — and document how they work on YouTube.',
    'hero.bio':
      'Technical creator, IT Technician, and 3rd-year Data Science in Organizations student (UNLP). I help businesses and teams turn messy data into clear dashboards and automation while sharing real builds on my channel.',
    'hero.ctaYoutube': 'Watch YouTube Channel',
    'hero.ctaWork': 'Work with me',
    'hero.cardRole': 'Data · BI · AI Agents',
    'hero.statBuilds': 'Projects & Videos',
    'hero.statDegree': 'Data Science',

    'builds.title': 'YouTube & Featured Builds',
    'builds.subtitle':
      'Original builds, BI dashboards, and deep-dive technical videos from @agusbpl. Click any video to play it inline.',
    'builds.featuredBadge': '★ Featured',
    'builds.watchOnYoutube': 'Watch on YouTube →',
    'builds.viewOnGithub': 'View GitHub →',
    'builds.playAria': 'Play video:',

    'services.title': 'Services & Consulting',
    'services.subtitle':
      'Concrete solutions for businesses and teams that need visibility over their numbers and less manual busywork.',
    'services.flagshipBadge': '★ Core Offer',
    'services.biTitle': 'BI & Interactive Dashboards',
    'services.biDesc':
      'I turn scattered Excel files, Google Sheets, and databases into clean, automated dashboards to track sales, costs, inventory, and core KPIs in real time.',
    'services.biPoint1': 'PostgreSQL data modeling and optimized SQL queries',
    'services.biPoint2': 'Executive dashboards in Metabase or custom Streamlit apps',
    'services.biPoint3': 'Clear documentation so your team can run it without friction',
    'services.biCta': 'Inquire about BI & Dashboards →',

    'services.etlTitle': 'Data Cleaning & ETL Pipelines',
    'services.etlDesc':
      'I clean, normalize, and validate messy raw data before it breaks your reports. Built for teams losing hours copy-pasting spreadsheets every week.',
    'services.etlPoint1': 'Reproducible Python scripts for automated data cleaning',
    'services.etlPoint2': 'Multi-source consolidation (CSV, Excel, Sheets, SQL)',
    'services.etlPoint3': 'Quality checks that eliminate manual reporting errors',
    'services.etlCta': 'Inquire about Data Cleaning →',

    'services.aiTitle': 'AI Workflow Automation',
    'services.aiDesc':
      'Practical LLM-powered tools and automations that speed up repetitive work: document analysis, data classification, and internal operational utilities.',
    'services.aiPoint1': 'Applied AI agents for real documents and workflows',
    'services.aiPoint2': 'Clean deployment with Docker and Linux',
    'services.aiPoint3': 'Pragmatic focus: tools built to remove real bottlenecks',
    'services.aiCta': 'Inquire about AI Automation →',

    'background.title': 'Technical Stack, Education & CV',
    'background.subtitle':
      'Quantitative university training, systems engineering fundamentals, and production tools for Data, BI, and AI roles.',
    'background.downloadCv': 'Print / Save CV as PDF',

    'stack.dataTitle': 'Data Science & ML',
    'stack.trees': 'Decision Trees',
    'stack.stats': 'Inferential Statistics',
    'stack.biTitle': 'BI, Data & Engineering',
    'stack.aiTitle': 'AI & Prototyping',
    'stack.agents': 'AI Agents',
    'stack.aiDev': 'AI-Assisted Development',
    'stack.prototyping': 'Rapid Prototyping',

    'edu.unlpStatus': 'In Progress · Year 3',
    'edu.unlpDegree': 'B.S. in Data Science in Organizations',
    'edu.unlpOrg': 'School of Economic Sciences, National University of La Plata (UNLP)',
    'edu.unlpDesc':
      'Statistics, data mining, Machine Learning, databases, and organizational analytics.',
    'edu.techStatus': 'Technical Degree',
    'edu.techMeta': 'Systems',
    'edu.techDegree': 'IT Technician (Técnico en Informática)',
    'edu.techOrg': 'Technical foundation in systems, hardware, and programming',
    'edu.techDesc':
      'Solid foundations in computer architecture, operating systems, networking, IT support, and programming logic.',
    'edu.langBadge': 'Languages',
    'edu.langTitle': 'Technical Communication',
    'edu.esLabel': 'Spanish',
    'edu.esLevel': 'Native',
    'edu.enLabel': 'English',
    'edu.enLevel': 'Intermediate (Fluent technical reading)',

    'contact.badge': 'Direct Contact',
    'contact.title': 'Have a BI, data, or automation project in mind?',
    'contact.subtitle':
      'Reach out directly on WhatsApp or by email. I am also open to Data Analytics, BI, and AI roles.',
    'contact.waBtn': 'Message on WhatsApp',
    'contact.emailBtn': 'Send Email',
    'contact.copyEmail': 'Copy email',
    'toast.emailCopied': 'Email copied: agusplacenave@gmail.com',

    'wa.bi': 'Hi Agustín, I would like to discuss a BI dashboard project.',
    'wa.etl': 'Hi Agustín, I need help cleaning and automating business data.',
    'wa.ai': 'Hi Agustín, I would like to discuss an AI automation project.',

    'filter.all': 'All',
    'filter.ai': 'Projects & AI',
    'filter.bi': 'BI & Engineering',
    'filter.data': 'Data Science',
  },
};

const BUILDS = [
  {
    id: 'yt-lumbre',
    featured: true,
    category: 'ai',
    youtubeId: 'PvcemzHbUaE',
    meta: { es: 'Dic 2026 · 3:21', en: 'Dec 2026 · 3:21' },
    title: {
      es: 'Lumbre: Lector de PDFs en voz alta con Agentes de IA',
      en: 'Lumbre: Read-Aloud PDF Reader with Embedded AI Agents',
    },
    description: {
      es: 'Aplicación propia creada para potenciar la concentración en lectura técnica. Integra modo Focus con resaltado sincronizado y un agente de IA embebido para consultar el documento en tiempo real. Demo en Linux con distribución vía Docker.',
      en: 'Custom desktop utility built to improve focus during technical reading. Combines synchronized Focus Mode highlighting with an embedded AI agent to query documents in real time. Demoed on Linux with Docker packaging.',
    },
    tags: ['AI Agents', 'Docker', 'Linux', 'PDF', 'Python'],
  },
  {
    id: 'bi-dashboards',
    featured: false,
    category: 'bi',
    youtubeId: null,
    githubUrl: 'https://github.com/agusbpl-code',
    meta: { es: 'BI End-to-End', en: 'End-to-End BI' },
    title: {
      es: 'Dashboards y Analítica con PostgreSQL, Metabase y Streamlit',
      en: 'Analytics & KPI Dashboards with PostgreSQL, Metabase & Streamlit',
    },
    description: {
      es: 'Diseño de pipelines de consulta y modelado en PostgreSQL conectados a tableros interactivos en Metabase y aplicaciones analíticas en Streamlit para seguimiento de KPIs y exploración de datos organizacionales.',
      en: 'SQL query pipelines and PostgreSQL data models connected to interactive Metabase dashboards and Streamlit analytics apps for KPI tracking and organizational data exploration.',
    },
    tags: ['PostgreSQL', 'Metabase', 'Streamlit', 'Python', 'BI'],
  },
  {
    id: 'yt-mineria',
    featured: false,
    category: 'data',
    youtubeId: 'F2EUV7c0TKU',
    meta: { es: 'Nov 2026 · 1:41:58', en: 'Nov 2026 · 1:41:58' },
    title: {
      es: 'Minería de Datos Completa: de CRISP-DM a Redes Neuronales',
      en: 'Complete Data Mining: From CRISP-DM to Neural Networks',
    },
    description: {
      es: 'Recorrido técnico integral de Machine Learning y Minería de Datos: CRISP-DM, preprocesamiento, KNN, árboles de decisión, ROC/AUC, ensambles (Bagging, Boosting, Stacking), SMOTE, clustering (K-Means, DBSCAN) y redes neuronales (MLP/CNN).',
      en: 'Comprehensive Machine Learning & Data Mining walkthrough: CRISP-DM, preprocessing, KNN, decision trees, ROC/AUC, ensembles (Bagging, Boosting, Stacking), SMOTE, clustering (K-Means, DBSCAN), and neural networks (MLP/CNN).',
    },
    tags: ['Machine Learning', 'CRISP-DM', 'Deep Learning', 'SMOTE'],
  },
  {
    id: 'yt-dataviz',
    featured: false,
    category: 'data',
    youtubeId: 'QVhpC1CE9dc',
    meta: { es: 'Nov 2026 · 41:17', en: 'Nov 2026 · 41:17' },
    title: {
      es: 'Visualización de Grandes Volúmenes de Datos (Síntesis)',
      en: 'Large-Scale Data Visualization (Synthesis)',
    },
    description: {
      es: 'Síntesis sobre principios de visualización de datos a escala, selección de representaciones gráficas, marcas y canales visuales para comunicar insights claros.',
      en: 'Structured synthesis on data visualization principles at scale—choosing visual encodings, marks, and channels to communicate actionable insights clearly.',
    },
    tags: ['Data Viz', 'Big Data', 'Storytelling', 'BI'],
  },
  {
    id: 'yt-johnsnow',
    featured: false,
    category: 'data',
    youtubeId: 'YqZx1nbJ7fA',
    meta: { es: 'Nov 2026 · 0:53 (Short)', en: 'Nov 2026 · 0:53 (Short)' },
    title: {
      es: 'El Mapa que Detuvo el Cólera (Caso John Snow, 1854)',
      en: 'The Map That Stopped Cholera (John Snow Case, 1854)',
    },
    description: {
      es: 'Cápsula de divulgación sobre historia de la visualización de datos y cómo el análisis geoespacial permitió identificar la causa raíz de un problema real.',
      en: 'Short-form storytelling on the history of data visualization and how geospatial analysis uncovered the root cause of a real-world crisis.',
    },
    tags: ['Data Storytelling', 'Geospatial Analysis'],
  },
  {
    id: 'yt-limpieza',
    featured: false,
    category: 'bi',
    youtubeId: 'oWSpOLBDecs',
    meta: { es: 'Sep 2025 · 2:04:04', en: 'Sep 2025 · 2:04:04' },
    title: {
      es: 'Programa para Limpieza de Datos en Python',
      en: 'Data Cleaning Pipeline in Python (Step-by-Step)',
    },
    description: {
      es: 'Implementación práctica paso a paso de un script en Python para limpieza, transformación y preparación reproducible de conjuntos de datos.',
      en: 'Hands-on implementation of a reproducible Python script for cleaning, transforming, and preparing raw datasets for analysis.',
    },
    tags: ['Python', 'Data Cleaning', 'ETL'],
  },
];

const CATEGORIES = ['all', 'ai', 'bi', 'data'];

let currentLang = 'es';
let activeCategory = 'all';
let toastTimer = null;

function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || key;
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  if (!toast || !toastText) return;

  toastText.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function applyTheme(theme) {
  document.documentElement.classList.toggle('dark', theme !== 'light');
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch (_) {}
}

function updateServiceWhatsAppLinks() {
  const map = [
    ['waServiceBi', 'wa.bi'],
    ['waServiceEtl', 'wa.etl'],
    ['waServiceAi', 'wa.ai'],
  ];

  map.forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.href = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(t(key))}`;
  });
}

function applyLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'es';
  document.documentElement.lang = currentLang;

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    if (key) node.textContent = t(key);
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const isActive = btn.getAttribute('data-lang') === currentLang;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  updateServiceWhatsAppLinks();
  renderFilters();
  renderBuilds();

  try {
    localStorage.setItem(STORAGE_KEYS.LANG, currentLang);
  } catch (_) {}
}

function renderFilters() {
  const bar = document.getElementById('buildFilterBar');
  if (!bar) return;

  bar.innerHTML = CATEGORIES.map((cat) => {
    const isActive = activeCategory === cat;
    return `
      <button
        type="button"
        role="tab"
        aria-selected="${isActive}"
        data-category="${cat}"
        class="filter-btn ${isActive ? 'is-active' : ''}"
      >
        ${escapeHtml(t(`filter.${cat}`))}
      </button>
    `;
  }).join('');
}

function renderBuilds() {
  const grid = document.getElementById('buildsGrid');
  const stat = document.getElementById('buildCountStat');
  if (stat) stat.textContent = String(BUILDS.length);
  if (!grid) return;

  const visible =
    activeCategory === 'all'
      ? BUILDS
      : BUILDS.filter((item) => item.category === activeCategory);

  grid.innerHTML = visible
    .map((item) => {
      const isFeatured = Boolean(item.featured) && activeCategory === 'all';
      const title = item.title[currentLang];
      const description = item.description[currentLang];
      const meta = item.meta[currentLang];
      const categoryLabel = t(`filter.${item.category}`);

      const tagsHtml = item.tags
        .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
        .join('');

      const mediaHtml = item.youtubeId
        ? `
          <div class="build-media" data-media-id="${escapeHtml(item.id)}">
            <img
              src="https://img.youtube.com/vi/${escapeHtml(item.youtubeId)}/hqdefault.jpg"
              alt="${escapeHtml(title)}"
              loading="lazy"
            />
            <div class="play-overlay no-print">
              <button
                type="button"
                class="play-btn"
                data-play-id="${escapeHtml(item.id)}"
                data-yt-id="${escapeHtml(item.youtubeId)}"
                aria-label="${escapeHtml(t('builds.playAria'))} ${escapeHtml(title)}"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </button>
            </div>
            ${
              item.featured
                ? `<span class="media-badge-left">${escapeHtml(t('builds.featuredBadge'))}</span>`
                : ''
            }
            <span class="media-badge-right">${escapeHtml(meta)}</span>
          </div>
        `
        : '';

      const footerLinkHtml = item.youtubeId
        ? `
          <div class="build-links">
            <a
              href="https://www.youtube.com/watch?v=${escapeHtml(item.youtubeId)}"
              target="_blank"
              rel="noopener noreferrer"
              class="yt-link"
            >
              ${escapeHtml(t('builds.watchOnYoutube'))}
            </a>
            <span class="print-only mono-muted">youtu.be/${escapeHtml(item.youtubeId)}</span>
          </div>
        `
        : item.githubUrl
          ? `
            <div class="build-links">
              <a
                href="${escapeHtml(item.githubUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                class="yt-link"
              >
                ${escapeHtml(t('builds.viewOnGithub'))}
              </a>
              <span class="mono-muted">${escapeHtml(meta)}</span>
            </div>
          `
          : '';

      return `
        <article class="build-card ${isFeatured ? 'build-card--featured' : ''}">
          ${mediaHtml}
          <div class="build-body">
            <div>
              <div class="service-top">
                <span class="tag tag--indigo">${escapeHtml(categoryLabel)}</span>
                <span class="mono-muted">${escapeHtml(meta)}</span>
              </div>
              <h3>${escapeHtml(title)}</h3>
              <p>${escapeHtml(description)}</p>
            </div>

            <div class="build-footer">
              <div class="tag-cloud">${tagsHtml}</div>
              ${footerLinkHtml}
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function mountYouTubeEmbed(mediaId, ytId) {
  const container = document.querySelector(`[data-media-id="${CSS.escape(mediaId)}"]`);
  if (!container) return;

  container.innerHTML = `
    <iframe
      src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(ytId)}?autoplay=1&rel=0"
      title="YouTube video player"
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
    ></iframe>
  `;
}

function init() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  let savedTheme = 'light';
  let savedLang = 'es';
  try {
    savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
    savedLang = localStorage.getItem(STORAGE_KEYS.LANG) || 'es';
  } catch (_) {}

  applyTheme(savedTheme);
  applyLanguage(savedLang);

  document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
    const nextTheme = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
    applyTheme(nextTheme);
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      if (lang) applyLanguage(lang);
    });
  });

  document.getElementById('buildFilterBar')?.addEventListener('click', (event) => {
    const btn = event.target.closest('.filter-btn');
    if (!btn) return;
    activeCategory = btn.getAttribute('data-category') || 'all';
    renderFilters();
    renderBuilds();
  });

  document.getElementById('buildsGrid')?.addEventListener('click', (event) => {
    const btn = event.target.closest('.play-btn');
    if (!btn) return;
    const mediaId = btn.getAttribute('data-play-id');
    const ytId = btn.getAttribute('data-yt-id');
    if (mediaId && ytId) mountYouTubeEmbed(mediaId, ytId);
  });

  const triggerPrint = () => window.print();
  document.getElementById('printCvBtn')?.addEventListener('click', triggerPrint);
  document.getElementById('printCvBtnSecondary')?.addEventListener('click', triggerPrint);

  document.getElementById('copyEmailBtn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      showToast(t('toast.emailCopied'));
    } catch (_) {
      showToast(CONTACT.email);
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
