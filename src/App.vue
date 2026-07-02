<script setup>
const experiencia = [
  {
    periodo: 'Experiencia destacada',
    rol: 'Modernizacion de sistemas institucionales',
    descripcion:
      'Participacion en desarrollo y modernizacion de plataformas administrativas, tramites institucionales, reportes y alertamiento en tiempo real.',
  },
  {
    periodo: 'Proyecto reciente',
    rol: 'Migracion de infraestructura y despliegue',
    descripcion:
      'Migracion de aplicacion desde Windows Server con IIS hacia Debian con Docker y Nginx, incorporando HTTPS y WebSockets.',
  },
  {
    periodo: 'Enfoque actual',
    rol: 'Mejora continua y arquitectura',
    descripcion:
      'Fortalecimiento en pruebas automatizadas, CI/CD, arquitectura de software y servicios en la nube.',
  },
]

const tecnologiasUsoProfesional = [
  'PHP',
  'Laravel',
  'JavaScript',
  'Vue.js',
  'PostgreSQL',
  'MySQL',
  'HTML5',
  'CSS3',
  'Bootstrap',
  'Tailwind CSS',
  'Git',
]

const tecnologiasPractica = [
  'Docker',
  'Docker Compose',
  'Nginx',
  'Debian y Ubuntu',
  'WebSockets',
  'Django',
  'Django REST Framework',
  'SQL Server',
  'n8n',
  'JasperReports',
]

const tecnologiasAprendizaje = [
  'Pruebas automatizadas',
  'GitHub Actions',
  'CI/CD',
  'Arquitectura de software',
  'Observabilidad y monitoreo',
]

const proyectos = [
  {
    nombre: 'Sistema demostrativo de alertas en tiempo real',
    stack: 'Laravel, Vue.js, SQL Server, Docker, Nginx y WebSockets',
    detalle:
      'Aplicacion full stack para registrar, visualizar y atender alertas comerciales mediante comunicacion en tiempo real.',
    enlaceRepo: 'ENLACE_DEL_REPOSITORIO',
    enlaceDemo: 'ENLACE_DE_LA_DEMO',
  },
  {
    nombre: 'Plataforma para gestion de citas',
    stack: 'Laravel, Vue.js, PostgreSQL y Tailwind CSS',
    detalle:
      'Sistema web para administrar usuarios, expedientes, disponibilidad y citas mediante roles y permisos.',
    enlaceRepo: 'ENLACE_DEL_REPOSITORIO',
    enlaceDemo: 'ENLACE_DE_LA_DEMO',
  },
  {
    nombre: 'Generador automatizado de reportes',
    stack: 'n8n, JavaScript, SQL y generacion de documentos',
    detalle:
      'Flujo para consultar informacion, procesar registros y generar reportes descargables de manera automatizada.',
    enlaceRepo: 'ENLACE_DEL_REPOSITORIO',
    enlaceDemo: '',
  },
]

const casos = [
  {
    titulo: 'Migracion de entorno institucional',
    problema: 'Aplicacion operando en IIS con limitaciones de mantenimiento y escalabilidad.',
    solucion: 'Contenerizacion en Debian con Docker, Nginx, HTTPS y soporte de WebSockets.',
    resultado: 'Entorno mas estable, repetible y alineado con practicas modernas de despliegue.',
  },
  {
    titulo: 'Automatizacion de reportes',
    problema: 'Procesos manuales con alto consumo de tiempo para consolidar informacion.',
    solucion: 'Integracion de fuentes de datos y generacion automatizada de reportes.',
    resultado: 'Menor esfuerzo operativo y mejor velocidad para la toma de decisiones.',
  },
]

const anioActual = new Date().getFullYear()
</script>

<template>
  <div class="page-bg" aria-hidden="true"></div>

  <header class="topbar">
    <a href="#inicio" class="brand">Jose Adrian Hernandez Larios</a>
    <nav class="nav">
      <a href="#inicio">Inicio</a>
      <a href="#sobre-mi">Sobre mi</a>
      <a href="#experiencia">Experiencia</a>
      <a href="#habilidades">Habilidades</a>
      <a href="#casos">Casos de estudio</a>
      <a href="#proyectos">Proyectos publicos</a>
      <a href="#curriculum">Curriculum</a>
      <a href="#contacto">Contacto</a>
    </nav>
  </header>

  <main>
    <section id="inicio" class="hero reveal">
      <p class="kicker">Portafolio profesional</p>
      <h1>
        Ingeniero en Sistemas Inteligentes y desarrollador Full Stack enfocado en aplicaciones web
        modernas.
      </h1>
      <p class="lead">
        Desarrollo, mantengo y modernizo sistemas web institucionales, APIs, plataformas
        administrativas y soluciones con comunicacion en tiempo real.
      </p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#proyectos">Ver proyectos</a>
        <a class="btn btn-outline" href="mailto:adrianlasa914@gmail.com">Contactar</a>
      </div>
    </section>

    <section id="sobre-mi" class="panel reveal">
      <h2>Sobre mi</h2>
      <ul class="bullets">
        <li>Desarrollo aplicaciones con Laravel, PHP, Vue.js y JavaScript.</li>
        <li>Trabajo con PostgreSQL, MySQL y SQL Server.</li>
        <li>Experiencia practica con Linux, Docker, Nginx y WebSockets.</li>
        <li>Desarrollo APIs REST, modulos administrativos y sistemas con roles y permisos.</li>
        <li>Me enfoco en mantenimiento, modernizacion y escalabilidad de plataformas web.</li>
      </ul>
    </section>

    <section id="experiencia" class="panel reveal">
      <h2>Experiencia</h2>
      <div class="timeline">
        <article v-for="item in experiencia" :key="item.rol" class="timeline-item">
          <p class="periodo">{{ item.periodo }}</p>
          <h3>{{ item.rol }}</h3>
          <p>{{ item.descripcion }}</p>
        </article>
      </div>
    </section>

    <section id="habilidades" class="panel reveal">
      <h2>Tecnologias principales</h2>
      <div class="tech-grid">
        <article class="card">
          <h3>Uso profesional</h3>
          <ul class="tags">
            <li v-for="skill in tecnologiasUsoProfesional" :key="skill">{{ skill }}</li>
          </ul>
        </article>

        <article class="card">
          <h3>Experiencia practica</h3>
          <ul class="tags">
            <li v-for="skill in tecnologiasPractica" :key="skill">{{ skill }}</li>
          </ul>
        </article>

        <article class="card">
          <h3>En aprendizaje y consolidacion</h3>
          <ul class="tags">
            <li v-for="skill in tecnologiasAprendizaje" :key="skill">{{ skill }}</li>
          </ul>
        </article>
      </div>
    </section>

    <section id="casos" class="panel reveal">
      <h2>Casos de estudio</h2>
      <div class="cards two-col">
        <article v-for="caso in casos" :key="caso.titulo" class="card">
          <h3>{{ caso.titulo }}</h3>
          <p><strong>Problema:</strong> {{ caso.problema }}</p>
          <p><strong>Solucion:</strong> {{ caso.solucion }}</p>
          <p><strong>Resultado:</strong> {{ caso.resultado }}</p>
        </article>
      </div>
    </section>

    <section id="proyectos" class="panel reveal">
      <h2>Proyectos</h2>
      <div class="cards">
        <article v-for="proyecto in proyectos" :key="proyecto.nombre" class="card project-card">
          <p class="stack">{{ proyecto.stack }}</p>
          <h3>{{ proyecto.nombre }}</h3>
          <p>{{ proyecto.detalle }}</p>
          <!-- <div class="project-links">
            <a :href="proyecto.enlaceRepo" target="_blank" rel="noreferrer">Ver repositorio</a>
            <a
              v-if="proyecto.enlaceDemo"
              :href="proyecto.enlaceDemo"
              target="_blank"
              rel="noreferrer"
            >
              Ver demostracion
            </a>
          </div> -->
        </article>
      </div>
    </section>

    <section id="curriculum" class="panel reveal">
      <h2>Curriculum</h2>
      <p>
        Perfil disponible para colaboraciones remotas por proyecto, contratos de medio tiempo y
        esquemas de trabajo asincronico.
      </p>
      <a
        class="btn btn-primary cv-download"
        href="/CV_Jose_Adrian_Hernandez_Larios.pdf"
        download
        aria-label="Descargar curriculum en PDF"
      >
        Descargar CV
      </a>
    </section>

    <section id="contacto" class="panel reveal">
      <h2>Contacto</h2>
      <p>
        Por seguridad y confidencialidad, los proyectos institucionales privados no se publican. Los
        repositorios demostrativos de este perfil usan codigo propio y datos ficticios.
      </p>
      <div class="contact-grid">
        <a href="mailto:adrianlasa914@gmail.com">adrianlasa914@gmail.com</a>
        <a href="ENLACE_DEL_PORTAFOLIO" target="_blank" rel="noreferrer">Portafolio</a>
        <!-- <a href="ENLACE_DE_LINKEDIN" target="_blank" rel="noreferrer">
          LinkedIn
        </a> -->
      </div>
    </section>
  </main>

  <footer>
    <p>© {{ anioActual }} Jose Adrian Hernandez Larios. Desarrollado con Vue + Vite.</p>
  </footer>
</template>
