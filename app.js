const { useState, useEffect } = React;

const PORTFOLIO_ITEMS = [
  {
    id: 'volleyball-scouting',
    type: 'Proyecto',
    category: 'Machine Learning',
    badge: 'Python · ML · LaTeX',
    title: 'Volleyball Scouting — Preprocesamiento, Clasificación y Regresión',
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
    stack: ['Python', 'Pandas', 'NumPy', 'Clasificación Supervisada', 'Regresión', 'Reducción de Dimensionalidad', 'LaTeX', 'Jupyter/Jupytext'],
    context: 'Proyecto Académico · Licenciatura en Ciencia de Datos (UNAM)',
  },
  {
    id: 'film-festival-olap',
    type: 'Proyecto',
    category: 'SQL & OLAP',
    badge: 'PostgreSQL · DuckDB · OLAP',
    title: 'Film Festival — Data Warehouse OLAP, DuckDB y Consultas Predictivas',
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
    context: 'Proyecto Académico · Bases de Datos Multidimensionales y Columnar Analytics',
  },
  {
    id: 'google-ambassador-cert',
    type: 'Certificado',
    category: 'Certificados',
    badge: 'Liderazgo · IA · Google',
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
    context: 'Google Student Ambassadors · Ciudad de México (Ago 2026 – Presente)',
  },
  {
    id: 'english-b1-cert',
    type: 'Certificado',
    category: 'Certificados',
    badge: 'Idiomas · Comunicación',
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
    items: ['PostgreSQL', 'Diseño Relacional y Snowflake Schema', 'OLAP (ROLL-UP, DRILL-DOWN, DICE/PIVOT)', 'Calidad y Preprocesamiento de Datos', 'BPMN'],
  },
  {
    title: 'Machine Learning e Inteligencia Artificial',
    items: ['Clasificación Supervisada', 'Modelado de Regresión', 'Reducción de Dimensionalidad', 'Clasificadores Discriminantes Simbólicos', 'Prompt Engineering'],
  },
  {
    title: 'Ecosistema IA y Control de Versiones',
    items: ['Google Gemini (Canvas y Live)', 'Desarrollo Asistido por IA', 'Git y GitHub', 'Liderazgo Técnico y Mentoría', 'Español (Nativo) · Inglés (B1 → B2)'],
  },
];

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#embajador', label: 'Embajador Google' },
  { href: '#proyectos', label: 'Proyectos y Certificados' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#contacto', label: 'Contacto' },
];

function App() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      {/* 1. Barra de navegación fija */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-slate-950/85 border-b border-slate-800/80">
        <nav
          aria-label="Navegación principal"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
        >
          <a
            href="#inicio"
            className="font-mono text-sm sm:text-base font-semibold tracking-tight text-white flex items-center gap-2"
          >
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
            <span>Guillermo Rivas</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="hover:text-cyan-400 transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contacto"
              className="px-4 py-2 rounded-lg text-sm font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-colors"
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
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-slate-950/95 backdrop-blur-md px-4 py-4">
            <ul className="flex flex-col gap-1 text-sm font-medium text-slate-300">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-3 px-3 rounded-lg hover:text-cyan-400 active:bg-slate-800/80 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contacto"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 w-full inline-flex items-center justify-center px-4 py-3 rounded-xl text-sm font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400 active:bg-cyan-400 transition-colors"
            >
              Contactar
            </a>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* 2. Hero Section */}
        <section
          id="inicio"
          className="relative overflow-hidden bg-grid-pattern border-b border-slate-800/70 scroll-mt-20"
        >
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[20rem] sm:w-[36rem] h-[14rem] sm:h-[20rem] bg-cyan-500/10 blur-3xl rounded-full pointer-events-none"></div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24 lg:py-28 relative">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs font-mono text-cyan-300 mb-5 sm:mb-6 leading-snug max-w-full">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
                <span>UNAM · Ciencia de Datos · Google Student Ambassador</span>
              </div>

              <h1 className="font-extrabold tracking-tight text-white leading-[1.15]">
                <span className="block text-3xl sm:text-5xl lg:text-6xl">Guillermo Rivas</span>
                <span className="block text-xl sm:text-4xl lg:text-5xl mt-1.5 text-slate-100">
                  Ciencia de Datos, Machine Learning y Analítica SQL
                </span>
              </h1>

              <p className="mt-5 sm:mt-6 text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Estudiante de la Licenciatura en Ciencia de Datos en la UNAM y{' '}
                <strong className="text-white font-semibold">Google Student Ambassador</strong>.
                Especializado en Python, PostgreSQL, modelado estadístico, diseño de bases de datos multidimensionales (OLAP) y desarrollo asistido por LLMs con reportes reproducibles en LaTeX.
              </p>

              {/* Botones de contacto */}
              <div className="mt-7 sm:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="mailto:rivas.guillermo6426@gmail.com"
                  className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm hover:bg-cyan-400 active:bg-cyan-400 transition-colors shadow-lg shadow-cyan-500/20"
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>Correo electrónico</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/guillermorivas-lcd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 sm:px-5 py-3 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 font-semibold text-sm hover:border-cyan-400/60 hover:text-cyan-300 active:border-cyan-400/60 transition-colors"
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
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 sm:px-5 py-3 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 font-semibold text-sm hover:border-cyan-400/60 hover:text-cyan-300 active:border-cyan-400/60 transition-colors"
                >
                  <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Sobre mí y Formación */}
        <section id="sobre-mi" className="py-12 sm:py-20 border-b border-slate-800/70 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
              <div className="lg:col-span-7">
                <p className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2">Perfil Profesional</p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  Sobre mí: Formación en Ciencia de Datos (UNAM)
                </h2>
                <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                  Soy Guillermo Abraham Rivas Moguel, estudiante de la{' '}
                  <strong className="text-white">Licenciatura en Ciencia de Datos en la UNAM</strong> (Ciudad de México, graduación esperada en junio de 2028). Mi enfoque combina el rigor estadístico con la ingeniería práctica de datos: desde el preprocesamiento de datasets complejos hasta el diseño de esquemas multidimensionales y la construcción de modelos supervisados.
                </p>
                <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                  Integro modelos de lenguaje (LLMs) y herramientas como <strong className="text-white">LaTeX</strong> y{' '}
                  <strong className="text-white">Jupyter/Jupytext</strong> para generar análisis reproducibles, documentación técnica clara y soluciones colaborativas de alto impacto.
                </p>
              </div>

              <div className="lg:col-span-5 bg-slate-900/70 border border-slate-800 rounded-2xl p-4 sm:p-6">
                <h3 className="text-base font-semibold text-white flex items-center justify-between gap-2">
                  <span>Formación Académica · Plan 2300</span>
                  <span className="text-xs font-mono text-cyan-400 shrink-0">2028</span>
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  Universidad Nacional Autónoma de México (UNAM)
                </p>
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
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-800/90 text-slate-300 border border-slate-700/70"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Sección destacada: Estudiante Embajador Google */}
        <section
          id="embajador"
          className="py-12 sm:py-20 bg-gradient-to-b from-slate-900/60 to-slate-950 border-b border-slate-800/70 scroll-mt-20"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-10">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-2">
                  Liderazgo y Comunidad
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  Liderazgo Tecnológico: Google Student Ambassador
                </h2>
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 w-fit">
                Agosto 2026 – Presente · Ciudad de México
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              <article className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-6 hover:border-emerald-500/40 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono text-sm font-bold mb-4">
                  01
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Grupos de Estudio en IA y LLMs
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Lidero grupos de estudio y sesiones de divulgación estudiantil enfocadas en <em>prompt engineering</em> avanzado, programación asistida por IA y aplicación de modelos de lenguaje en Ciencia de Datos.
                </p>
              </article>

              <article className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-6 hover:border-cyan-500/40 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-mono text-sm font-bold mb-4">
                  02
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Iniciativa de Liderazgo con Gemini
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Diseñé y ejecuté una iniciativa utilizando <strong>Google Gemini</strong> (incluyendo Gemini Canvas y Gemini Live) para agilizar la organización de equipos, el seguimiento de tareas y la documentación colaborativa.
                </p>
              </article>

              <article className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-6 hover:border-blue-500/40 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-mono text-sm font-bold mb-4">
                  03
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Cohortes de Aprendizaje Activo
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Colaboro con pares en cohortes interactivas para traducir capacidades complejas de inteligencia artificial en flujos de trabajo prácticos, reproducibles y accesibles.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 4. Cuadrícula interactiva de Proyectos y Certificados */}
        <section id="proyectos" className="py-12 sm:py-20 border-b border-slate-800/70 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6 sm:mb-10">
              <p className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2">
                Portafolio Técnico y Acreditaciones
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Proyectos de Ciencia de Datos y Certificados
              </h2>
            </div>

            {/* Grid de tarjetas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {PORTFOLIO_ITEMS.map((item) => (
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
                  className="group cursor-pointer bg-slate-900/70 border border-slate-800 rounded-2xl p-4 sm:p-6 flex flex-col justify-between hover:border-cyan-400/60 hover:-translate-y-0.5 active:scale-[0.99] active:border-cyan-400/60 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4">
                      <span
                        className={`px-2.5 py-1 rounded-md text-xs font-mono font-medium ${
                          item.type === 'Proyecto'
                            ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                            : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                        }`}
                      >
                        {item.type === 'Certificado' ? item.type : `${item.type} · ${item.category}`}
                      </span>
                      <span className="text-xs font-mono text-slate-400">{item.badge}</span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 sm:mt-3 text-sm text-slate-300 leading-relaxed">
                      {item.shortDesc}
                    </p>
                  </div>

                  <div className="mt-5 sm:mt-6 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {item.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-xs font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-cyan-400 shrink-0 group-hover:translate-x-0.5 transition-transform">
                      Ver detalles →
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Stack Tecnológico */}
        <section id="habilidades" className="py-12 sm:py-20 border-b border-slate-800/70 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2">
              Competencias Técnicas
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-10">
              Stack Tecnológico, Modelado y Herramientas de IA
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.title}
                  className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 sm:p-6"
                >
                  <h3 className="text-base font-semibold text-white mb-4">{group.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-950 text-slate-200 border border-slate-800"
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

        {/* Contacto */}
        <section id="contacto" className="py-12 sm:py-20 scroll-mt-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2">
              Contacto Directo
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-white">Conectemos</h2>
            <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
              Abierto a colaboraciones en proyectos de Ciencia de Datos, analítica SQL, Machine Learning e iniciativas estudiantiles de Inteligencia Artificial.
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap justify-center gap-3 sm:gap-4">
              <a
                href="mailto:rivas.guillermo6426@gmail.com"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm hover:bg-cyan-400 active:bg-cyan-400 transition-colors break-all"
              >
                rivas.guillermo6426@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/guillermorivas-lcd"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 font-semibold text-sm hover:border-cyan-400/60 hover:text-cyan-300 active:border-cyan-400/60 transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/Guiri922"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 font-semibold text-sm hover:border-cyan-400/60 hover:text-cyan-300 active:border-cyan-400/60 transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer semántico */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-8 pb-[calc(2rem+env(safe-area-inset-bottom))]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} Guillermo Abraham Rivas Moguel · Ciudad de México, México.
          </p>
          <p className="font-mono text-slate-500">
            Ciencia de Datos (UNAM) · Google Student Ambassador
          </p>
        </div>
      </footer>

      {/* Modal de detalles */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-t-2xl sm:rounded-2xl p-5 sm:p-8 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:pb-8 shadow-2xl max-h-[88vh] sm:max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Cerrar ventana modal"
              onClick={() => setSelectedItem(null)}
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 active:bg-slate-800"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="pr-10 mb-3">
              <span className="inline-block px-2.5 py-1 rounded-md text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 leading-snug">
                {selectedItem.type} · {selectedItem.context}
              </span>
            </div>

            <h3 id="modal-title" className="text-lg sm:text-2xl font-bold text-white pr-8">
              {selectedItem.title}
            </h3>

            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              {selectedItem.fullDesc}
            </p>

            <div className="mt-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                Logros y Aspectos Clave
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-200">
                {selectedItem.highlights.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0"></span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-800">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                Tecnologías y Competencias
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedItem.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-800 text-cyan-200 border border-slate-700"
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
