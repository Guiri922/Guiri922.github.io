const { useState, useEffect } = React;

const PORTFOLIO_ITEMS = [
  {
    id: 'volleyball-scouting',
    type: 'Proyecto',
    category: 'Machine Learning',
    badge: 'Python, ML, LaTeX',
    title: 'Volleyball Scouting: Preprocesamiento, Clasificación y Regresión',
    shortDesc:
      'Limpieza de datos ruidosos de scouting deportivo y modelado supervisado para predecir posiciones y rendimiento futuro de jugadores.',
    fullDesc:
      'Proyecto académico enfocado en transformar conjuntos de datos inconsistentes y ruidosos de scouting de voleibol en variables confiables listas para modelado estadístico y Machine Learning.',
    highlights: [
      'Preprocesamiento y limpieza avanzada de datos en Python utilizando Pandas y NumPy.',
      'Flujos de reducción de dimensionalidad combinados con modelos de clasificación supervisada para predecir posiciones de juego.',
      'Modelos de regresión para pronosticar el rendimiento futuro de los jugadores.',
      'Documentación reproducible de metodologías, pipelines y resultados mediante LaTeX y cuadernos Jupyter/Jupytext.',
    ],
    stack: [
      'Python',
      'Pandas',
      'NumPy',
      'Clasificación Supervisada',
      'Regresión',
      'Reducción de Dimensionalidad',
      'LaTeX',
      'Jupyter/Jupytext',
    ],
    context: 'Proyecto Académico, Licenciatura en Ciencia de Datos (UNAM)',
  },
  {
    id: 'film-festival-olap',
    type: 'Proyecto',
    category: 'SQL & OLAP',
    badge: 'PostgreSQL, DuckDB, OLAP',
    title: 'Film Festival: Data Warehouse OLAP, DuckDB y Consultas Predictivas',
    shortDesc:
      'Esquema Copo de Nieve de 12 tablas en PostgreSQL migrado a base de datos columnar con DuckDB para optimizar el rendimiento OLAP, más dos consultas predictivas.',
    fullDesc:
      'Diseño e implementación de un Data Warehouse teórico orientado al análisis multidimensional de taquilla, regiones y géneros cinematográficos, posteriormente convertido a almacenamiento columnar en DuckDB para acelerar las consultas analíticas y predictivas.',
    highlights: [
      'Modelado de un Snowflake Schema (Esquema Copo de Nieve) de 12 tablas: 6 dimensiones y 1 tabla central de hechos con integridad referencial e índices en PostgreSQL.',
      'Conversión a base de datos columnar con DuckDB para mejorar drásticamente el rendimiento de las consultas OLAP analíticas.',
      'Generación reproducible de dataset sintético en Python (1,640 registros de hechos, 410 títulos y 3 ediciones) con carga masiva vía CSV UTF-8.',
      'Consultas OLAP multidimensionales (ROLL-UP, DRILL-DOWN, DICE/PIVOT) y desarrollo de dos consultas predictivas sobre tendencias y desempeño de taquilla.',
    ],
    stack: ['DuckDB', 'PostgreSQL', 'SQL', 'Snowflake Schema', 'OLAP', 'Consultas Predictivas', 'Python'],
    context: 'Proyecto Académico, Bases de Datos Multidimensionales y Columnar Analytics',
  },
  {
    id: 'google-ambassador-cert',
    type: 'Certificado',
    category: 'Certificados',
    badge: 'Liderazgo, IA, Google',
    title: 'Certificado de Estudiante Embajador de Google',
    shortDesc:
      'Reconocimiento oficial por liderazgo estudiantil, mentoría en grupos de estudio de IA y aplicación práctica de Google Gemini.',
    fullDesc:
      'Acreditación como Google Student Ambassador en la Ciudad de México (Agosto 2026 – Presente), impulsando la adopción responsable y técnica de herramientas de IA generativa en la comunidad universitaria.',
    highlights: [
      'Dirección de grupos de estudio y sesiones sobre prompt engineering avanzado y programación asistida por IA.',
      'Aplicación de LLMs en flujos reales de Ciencia de Datos y cohortes de aprendizaje interactivo.',
      'Diseño de una iniciativa de liderazgo basada en Google Gemini para optimizar la organización de equipos, seguimiento de tareas y documentación colaborativa.',
    ],
    stack: ['Google Gemini', 'Gemini Canvas', 'Gemini Live', 'Prompt Engineering', 'Liderazgo Técnico'],
    context: 'Google Student Ambassadors, Ciudad de México (Ago 2026 – Presente)',
  },
  {
    id: 'english-b1-cert',
    type: 'Certificado',
    category: 'Certificados',
    badge: 'Idiomas, Comunicación',
    title: 'Certificación de Inglés B1 (en progreso hacia B2)',
    shortDesc:
      'Competencia certificada en inglés técnico y profesional para documentación científica, lectura de papers y colaboración internacional.',
    fullDesc:
      'Certificación nivel B1 con formación continua hacia B2, complementando el dominio nativo del español para la redacción de reportes técnicos y trabajo colaborativo en Ciencia de Datos.',
    highlights: [
      'Lectura fluida de documentación técnica, artículos de Machine Learning y recursos oficiales.',
      'Redacción de resúmenes ejecutivos, documentación en repositorios GitHub y reportes en inglés.',
      'Preparación activa para alcanzar el nivel B2 en entornos profesionales y académicos.',
    ],
    stack: ['Inglés B1 Certificado', 'Avanzando a B2', 'Español Nativo', 'Documentación Técnica'],
    context: 'Habilidades Lingüísticas y Comunicación Técnica',
  },
];

const SKILL_GROUPS = [
  {
    title: 'Lenguajes y Reporteo Reproducible',
    items: ['Python (Pandas, NumPy, SymPy)', 'SQL', 'LaTeX (Reportes Técnicos)', 'Jupyter Notebooks', 'VS Code (Jupytext)'],
  },
  {
    title: 'Bases de Datos e Ingeniería de Datos',
    items: [
      'PostgreSQL',
      'Diseño Relacional y Snowflake Schema',
      'OLAP (ROLL-UP, DRILL-DOWN, DICE/PIVOT)',
      'Calidad y Preprocesamiento de Datos',
      'BPMN',
    ],
  },
  {
    title: 'Machine Learning e Inteligencia Artificial',
    items: [
      'Clasificación Supervisada',
      'Modelado de Regresión',
      'Reducción de Dimensionalidad',
      'Clasificadores Discriminantes Simbólicos',
      'Prompt Engineering',
    ],
  },
  {
    title: 'Ecosistema IA y Control de Versiones',
    items: [
      'Google Gemini (Canvas y Live)',
      'Desarrollo Asistido por IA',
      'Git y GitHub',
      'Liderazgo Técnico y Mentoría',
      'Español (Nativo) e Inglés (B1 a B2)',
    ],
  },
];

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#embajador', label: 'Embajador Google' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#contacto', label: 'Contacto' },
];

const FILTER_CATEGORIES = ['Todos', 'Machine Learning', 'SQL & OLAP', 'Certificados'];

const AMBASSADOR_PILLARS = [
  {
    title: 'Grupos de Estudio en IA y LLMs',
    accent: 'border-t-cobalt',
    body: (
      <>
        Lidero grupos de estudio y sesiones de divulgación estudiantil enfocadas en <em>prompt engineering</em> avanzado, programación asistida por IA y aplicación de modelos de lenguaje en Ciencia de Datos.
      </>
    ),
  },
  {
    title: 'Iniciativa de Liderazgo con Gemini',
    accent: 'border-t-botanical',
    body: (
      <>
        Diseñé y ejecuté una iniciativa utilizando <strong className="font-semibold text-ink">Google Gemini</strong> (incluyendo Gemini Canvas y Gemini Live) para agilizar la organización de equipos, el seguimiento de tareas y la documentación colaborativa.
      </>
    ),
  },
  {
    title: 'Cohortes de Aprendizaje Activo',
    accent: 'border-t-slate-700',
    body: (
      <>
        Colaboro con pares en cohortes interactivas para traducir capacidades complejas de inteligencia artificial en flujos de trabajo prácticos, reproducibles y accesibles.
      </>
    ),
  },
];

function App() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('Todos');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (selectedItem) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedItem]);

  const filteredItems =
    activeFilter === 'Todos'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-vellum text-ink">
      {/* 1. Barra de navegación */}
      <header className="sticky top-0 z-40 bg-vellum/90 backdrop-blur-md border-b border-slate-200">
        <nav
          aria-label="Navegación principal"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
        >
          <a
            href="#inicio"
            className="font-display text-lg sm:text-xl font-semibold tracking-tight text-ink hover:text-cobalt transition-colors"
          >
            Guillermo Rivas
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-7 text-sm font-medium text-slateink">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-cobalt transition-colors duration-150">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center">
            <a
              href="#contacto"
              className="px-4 py-2 rounded-md text-sm font-medium bg-cobalt text-white hover:bg-cobalt-hover transition-colors"
            >
              Contactar
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label="Abrir menú de navegación"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-md text-slateink hover:text-ink hover:bg-mineral"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4">
            <ul className="flex flex-col gap-1 text-sm font-medium text-slateink">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2.5 px-3 rounded-md hover:text-cobalt hover:bg-mineral transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contacto"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 w-full inline-flex items-center justify-center px-4 py-2.5 rounded-md text-sm font-medium bg-cobalt text-white hover:bg-cobalt-hover transition-colors"
            >
              Contactar
            </a>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* 2. Hero Section */}
        <section id="inicio" className="bg-vellum-dots border-b border-slate-200 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start hero-reveal">
              <div className="lg:col-span-7">
                <p className="text-sm font-medium text-botanical mb-4 flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-botanical shrink-0"></span>
                  <span>Ciencia de Datos (UNAM) y Google Student Ambassador</span>
                </p>

                <h1 className="font-display font-semibold tracking-[-0.025em] text-ink leading-[1.08]">
                  <span className="block text-4xl sm:text-5xl lg:text-[3.5rem]">Guillermo Rivas</span>
                  <span className="block text-xl sm:text-2xl lg:text-[1.9rem] mt-2.5 text-slateink font-normal tracking-[-0.015em] leading-snug">
                    Ciencia de Datos, Machine Learning y Analítica SQL
                  </span>
                </h1>

                <p className="mt-6 text-base sm:text-lg text-slateink leading-relaxed max-w-[62ch]">
                  Estudiante de la Licenciatura en Ciencia de Datos en la UNAM y{' '}
                  <strong className="text-ink font-semibold">Google Student Ambassador</strong>. Especializado en Python, PostgreSQL, modelado estadístico, diseño de bases de datos multidimensionales (OLAP) y desarrollo asistido por LLMs con reportes reproducibles en LaTeX.
                </p>

                {/* Botones de contacto */}
                <div className="mt-8 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3">
                  <a
                    href="mailto:rivas.guillermo6426@gmail.com"
                    className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-cobalt text-white font-medium text-sm hover:bg-cobalt-hover transition-colors"
                  >
                    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span>Enviar correo</span>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/guillermorivas-lcd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 sm:px-5 py-2.5 rounded-md bg-white border border-slate-300 text-ink font-medium text-sm hover:border-cobalt hover:text-cobalt transition-colors"
                  >
                    <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href="https://github.com/Guiri922"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 sm:px-5 py-2.5 rounded-md bg-white border border-slate-300 text-ink font-medium text-sm hover:border-cobalt hover:text-cobalt transition-colors"
                  >
                    <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              {/* Notebook Cell Focal Element */}
              <aside
                aria-label="Resumen técnico del perfil"
                className="lg:col-span-5 bg-white border border-slate-300 rounded-lg overflow-hidden shadow-sm"
              >
                <div className="px-4 py-2.5 bg-mineral border-b border-slate-200 flex items-center justify-between text-xs font-mono text-slateink">
                  <span>perfil_academico.ipynb</span>
                  <span className="text-cobalt font-medium">In [1]</span>
                </div>
                <dl className="divide-y divide-slate-200 text-xs sm:text-sm font-mono">
                  <div className="px-4 py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-slateink shrink-0">institucion</dt>
                    <dd className="text-ink font-medium text-right">UNAM, Plan 2300</dd>
                  </div>
                  <div className="px-4 py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-slateink shrink-0">graduacion</dt>
                    <dd className="text-ink font-medium text-right">Junio 2028</dd>
                  </div>
                  <div className="px-4 py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-slateink shrink-0">liderazgo</dt>
                    <dd className="text-botanical font-medium text-right">Google Student Ambassador</dd>
                  </div>
                  <div className="px-4 py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-slateink shrink-0">nucleo_tecnico</dt>
                    <dd className="text-ink font-medium text-right">Python, SQL/OLAP, ML, LaTeX</dd>
                  </div>
                  <div className="px-4 py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-slateink shrink-0">ubicacion</dt>
                    <dd className="text-ink font-medium text-right">Ciudad de México, MX</dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </section>

        {/* 3. Sobre mí y Formación */}
        <section id="sobre-mi" className="py-14 sm:py-20 border-b border-slate-200 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-7">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink tracking-[-0.02em]">
                  Sobre mí y formación en Ciencia de Datos
                </h2>
                <p className="mt-5 text-base text-slateink leading-relaxed max-w-[65ch]">
                  Soy Guillermo Abraham Rivas Moguel, estudiante de la{' '}
                  <strong className="text-ink font-semibold">Licenciatura en Ciencia de Datos en la UNAM</strong> (Ciudad de México, graduación esperada en junio de 2028). Mi enfoque combina el rigor estadístico con la ingeniería práctica de datos: desde el preprocesamiento de datasets complejos hasta el diseño de esquemas multidimensionales y la construcción de modelos supervisados.
                </p>
                <p className="mt-4 text-base text-slateink leading-relaxed max-w-[65ch]">
                  Integro modelos de lenguaje (LLMs) y herramientas como{' '}
                  <strong className="text-ink font-semibold">LaTeX</strong> y{' '}
                  <strong className="text-ink font-semibold">Jupyter/Jupytext</strong> para generar análisis reproducibles, documentación técnica clara y soluciones colaborativas de alto impacto.
                </p>
              </div>

              <div className="lg:col-span-5 bg-mineral border border-slate-200 rounded-lg p-5 sm:p-6">
                <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-slate-300/80">
                  <div>
                    <h3 className="text-base font-semibold text-ink">Formación Académica, Plan 2300</h3>
                    <p className="text-xs sm:text-sm text-slateink mt-0.5">
                      Universidad Nacional Autónoma de México (UNAM)
                    </p>
                  </div>
                  <span className="text-xs font-mono font-medium text-cobalt shrink-0">2028</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    'Machine Learning',
                    'Big Data I–II',
                    'Data Mining',
                    'Natural Language Processing',
                    'Pattern Recognition',
                    'Statistical Methods',
                    'Applied Probability',
                    'Data Quality & Processing',
                    'Structured & Unstructured DBs',
                    'Concurrent Computing',
                  ].map((course) => (
                    <span
                      key={course}
                      className="px-2.5 py-1 rounded text-xs font-mono bg-white text-ink border border-slate-200"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Sección destacada: Estudiante Embajador Google */}
        <section id="embajador" className="py-14 sm:py-20 bg-cobalt-soft/50 border-b border-cobalt-border/70 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink tracking-[-0.02em]">
                  Liderazgo Tecnológico: Google Student Ambassador
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slateink max-w-[60ch]">
                  Impulsando el aprendizaje técnico en inteligencia artificial generativa y flujos reproducibles dentro de la comunidad universitaria.
                </p>
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-mono bg-white text-botanical border border-botanical-border w-fit shrink-0">
                Agosto 2026 – Presente, Ciudad de México
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {AMBASSADOR_PILLARS.map((pillar) => (
                <article
                  key={pillar.title}
                  className={`bg-white border border-slate-200 border-t-2 ${pillar.accent} rounded-lg p-5 sm:p-6`}
                >
                  <h3 className="text-base sm:text-lg font-semibold text-ink mb-2.5">{pillar.title}</h3>
                  <p className="text-sm text-slateink leading-relaxed">{pillar.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Cuadrícula interactiva de Proyectos y Certificados */}
        <section id="proyectos" className="py-14 sm:py-20 border-b border-slate-200 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink tracking-[-0.02em]">
                  Proyectos de Ciencia de Datos y Certificados
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slateink">
                  Selecciona cualquier registro para consultar su metodología, arquitectura y tecnologías.
                </p>
              </div>

              {/* Filter tabs */}
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar proyectos y certificados">
                {FILTER_CATEGORIES.map((category) => {
                  const isActive = activeFilter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveFilter(category)}
                      aria-pressed={isActive}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-cobalt text-white'
                          : 'bg-mineral text-slateink hover:text-ink border border-slate-200'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Grid de tarjetas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedItem(item);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Ver detalles de ${item.title}`}
                  className="group cursor-pointer bg-white border border-slate-300/90 rounded-lg p-5 sm:p-6 flex flex-col justify-between hover:border-cobalt transition-colors"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                      <span
                        className={`px-2.5 py-0.5 rounded text-xs font-mono font-medium ${
                          item.type === 'Proyecto'
                            ? 'bg-cobalt-soft text-cobalt border border-cobalt-border'
                            : 'bg-botanical-soft text-botanical border border-botanical-border'
                        }`}
                      >
                        {item.type === 'Certificado' ? item.type : `${item.type}: ${item.category}`}
                      </span>
                      <span className="text-xs font-mono text-slateink">{item.badge}</span>
                    </div>

                    <h3 className="font-display text-lg sm:text-[1.25rem] font-semibold text-ink group-hover:text-cobalt transition-colors leading-snug tracking-[-0.015em]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm text-slateink leading-relaxed">{item.shortDesc}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {item.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded bg-mineral text-ink border border-slate-200 text-xs font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-cobalt shrink-0 underline underline-offset-4 decoration-cobalt/40 group-hover:decoration-cobalt">
                      Explorar ficha
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Stack Tecnológico */}
        <section id="habilidades" className="py-14 sm:py-20 border-b border-slate-200 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink tracking-[-0.02em] mb-8 sm:mb-10">
              Stack Tecnológico, Modelado y Herramientas de IA
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
              {SKILL_GROUPS.map((group) => (
                <div key={group.title} className="border-t border-slate-300 pt-5">
                  <h3 className="text-base font-semibold text-ink mb-4">{group.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded text-xs font-mono bg-white text-ink border border-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Contacto */}
        <section id="contacto" className="py-14 sm:py-20 bg-mineral/70 scroll-mt-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white border border-slate-300 rounded-lg p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-lg">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink tracking-[-0.02em]">
                  Conectemos
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-slateink leading-relaxed">
                  Abierto a colaboraciones en proyectos de Ciencia de Datos, analítica SQL, Machine Learning e iniciativas estudiantiles de Inteligencia Artificial.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
                <a
                  href="mailto:rivas.guillermo6426@gmail.com"
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-cobalt text-white font-medium text-sm hover:bg-cobalt-hover transition-colors break-all"
                >
                  rivas.guillermo6426@gmail.com
                </a>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href="https://www.linkedin.com/in/guillermorivas-lcd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-md bg-white border border-slate-300 text-ink font-medium text-sm hover:border-cobalt hover:text-cobalt transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="https://github.com/Guiri922"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-md bg-white border border-slate-300 text-ink font-medium text-sm hover:border-cobalt hover:text-cobalt transition-colors"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer semántico */}
      <footer className="border-t border-slate-200 bg-vellum py-8 pb-[calc(2rem+env(safe-area-inset-bottom))]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs text-slateink">
          <p>© {new Date().getFullYear()} Guillermo Abraham Rivas Moguel, Ciudad de México.</p>
          <p className="font-mono text-slateink">Ciencia de Datos (UNAM) y Google Student Ambassador</p>
        </div>
      </footer>

      {/* Modal de detalles */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-ink/45 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-white border border-slate-300 rounded-t-xl sm:rounded-xl p-5 sm:p-8 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:pb-8 shadow-2xl max-h-[88vh] sm:max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Cerrar ventana modal"
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 p-2 rounded-md text-slateink hover:text-ink hover:bg-mineral transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="pr-10 mb-3">
              <span
                className={`inline-block px-2.5 py-1 rounded text-xs font-mono leading-snug ${
                  selectedItem.type === 'Proyecto'
                    ? 'bg-cobalt-soft text-cobalt border border-cobalt-border'
                    : 'bg-botanical-soft text-botanical border border-botanical-border'
                }`}
              >
                {selectedItem.type}: {selectedItem.context}
              </span>
            </div>

            <h3 id="modal-title" className="font-display text-xl sm:text-2xl font-semibold text-ink pr-8 leading-snug tracking-[-0.015em]">
              {selectedItem.title}
            </h3>

            <p className="mt-4 text-sm sm:text-base text-slateink leading-relaxed">{selectedItem.fullDesc}</p>

            <div className="mt-6">
              <h4 className="text-xs font-semibold text-ink mb-3">Logros y aspectos clave</h4>
              <ul className="space-y-2.5 text-sm text-ink">
                {selectedItem.highlights.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cobalt shrink-0"></span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200">
              <h4 className="text-xs font-semibold text-ink mb-3">Tecnologías y competencias</h4>
              <div className="flex flex-wrap gap-2">
                {selectedItem.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded text-xs font-mono bg-mineral text-ink border border-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
