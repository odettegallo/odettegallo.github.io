import { defineStore } from 'pinia';

export const usePortfolioStore = defineStore('portfolio', {
  state: () => ({
    // --- Datos Principales ---
    name: 'Odette Gallo Martínez',
    title: 'Especialista en Transformación Digital, IA Generativa & Full Stack',
    tagline: 'Arquitectura RAG & LangGraph · Full Stack (Java / Vue) · GobTech',
    summary: '¡Hola! Soy Odette Gallo Martínez, Administradora Pública (Universidad de Valparaíso) y desarrolladora con base en Java/Spring Boot y Vue.js. Hoy enfoco mi trabajo en Transformación Digital e IA Generativa aplicada (RAG, LangGraph, gobernanza, trazabilidad y automatización de procesos), combinando criterio institucional del sector público con ingeniería de software de extremo a extremo.',
    
    // --- Habilidades Técnicas ---
    technicalSkills: [
      { category: 'IA Generativa, RAG & Gobernanza', items: ['Arquitectura RAG y agentes con LangGraph', 'Trazabilidad, evaluación y observabilidad LLM', 'Gobernanza de datos y enfoque Ley N° 21.719', 'Automatización de flujos y APIs'] },
      { category: 'Ecosistema Java & Backend', items: ['Java (POO, Colecciones, Excepciones)', 'Spring Boot (APIs REST)', 'Bases de Datos Relacionales (SQL / MySQL / PostgreSQL)', 'JPA / Hibernate'] },
      { category: 'Vue & Front-End Ecosystem', items: ['Vue.js (Composition API)', 'Pinia (manejo de estado)', 'Vue-Router (navegación)', 'Vuetify y Bootstrap (UI)', 'Integración con Firebase'] },
      { category: 'Herramientas, QA & Conectividad', items: ['Docker Compose y despliegue', 'Pruebas automatizadas (pytest / APIs)', 'Git, GitHub y Postman', 'Axios para consumo de APIs'] },
    ],
    
    // --- Experiencia Adicional y Certificaciones ---
    additionalExperience: [
      {
        title: 'CV Profesional', 
        details: [
          'Administradora Pública - Universidad de Valparaíso',
          'Profesional Certificada en Soporte de Tecnologías de la Información - Google',
          'Transformación Digital, IA Generativa & Desarrollo Full Stack Java',
          'Reducción de tiempos/SLA en soporte y gestión pública con base operativa comprobable'
        ],
        cvUrl: [
          'https://drive.google.com/file/d/1fKtekDNv8yphcmZwXeA1ZY4R3G9grhUV/view?usp=drive_link',
        ],
      },
      {
        title: 'Diplomados', 
        details: ['Marketing Digital y Gestión Estratégica', 'Comunicación en la Era Digital', 'Emprendimiento Social y Marketing Personal', 'Diseño y Programación Web'],
        diplomadosUrls: [
          'https://drive.google.com/file/d/1npz6bx-Bc-wO_o2ai1NJKyXCvo5D8L4k/view?usp=drive_link',
        ],
      },
      {
        title: 'Cursos Destacados en Tecnología, IA y Ciberseguridad', 
        details: [
          'Transformación Digital con IA y Automatización - Academia Desafío Latam',
          'Fundamentos de Test Automation Engineer - Academia Desafío Latam',
          'MSC LINUX 101 & Pentesting 101 - 8dot8 Academy / TTPSEC',
          'MSC Rol del Analista SOC y Ciberseguridad (Phishing y Fraude Digital) - Contraloría General / 8dot8'
        ],
        coursesUrls: [
          'https://drive.google.com/file/d/10Xc_IkLR_4bSYe7aw8O5K_nwgTOjCBjH/view?usp=sharing',
        ],
      },
      {
        title: 'Gestión, Procesos y Especializaciones del Estado', 
        details: [
          'Certificación de Competencias en Compras Públicas (Nivel Avanzado e Intermedio) - Dirección ChileCompra',
          'Administración Financiera del Estado y Estatuto Administrativo - Contraloría General de la República',
          'Excel Aplicado a los Negocios (Nivel Avanzado) - Universidad Austral',
          'Gestión de Proyectos y Resolución de Conflictos - University of California Irvine'
        ],
         coursesUrls: [
          'https://drive.google.com/file/d/10Xc_IkLR_4bSYe7aw8O5K_nwgTOjCBjH/view?usp=sharing',
          'https://drive.google.com/file/d/1wJt7if6DrToGMkqtAZTJSLW5vG6K6DDl/view?usp=sharing',
          'https://drive.google.com/file/d/1WviRsGUJrb9aKrfi4dFW_SMo9jBLyzju/view?usp=drive_link'
        ],
      },
    ],
    
    // --- Proyectos ---
    projects: [
      {
        id: 0,
        name: 'CredIA — Asistente / Arquitectura IA con Gobernanza',
        description: 'Proyecto enfocado en flujos asistidos por IA con criterios de trazabilidad, validación y control operativo para procesos exigentes.',
        technologies: ['Python', 'LangGraph', 'RAG', 'Docker Compose', 'pytest'],
        repoUrl: 'https://github.com/odettegallo/skillnest_1.git',
      },
      {
        id: 1,
        name: 'Sistema de Gestión de Biblioteca (Java Web & Servlets)',
        description: 'Aplicación web monolítica desarrollada en Java (Servlets y JSP) para la gestión integral de préstamos de libros, usuarios y catálogo bibliográfico. Implementa persistencia con H2 Database y MySQL, conectividad JDBC y ejecución sobre Apache Tomcat.',
        technologies: ['Java 21', 'Servlets', 'JSP', 'Apache Tomcat', 'MySQL', 'H2 Database', 'Eclipse / STS'],
        repoUrl: 'https://github.com/odettegallo/ProyectoBiblioteca',
      },
      {
        id: 2,
        name: 'SpringEduManager (Java & Spring Boot)',
        description: 'Proyecto integrador backend desarrollado con Spring Boot y persistencia de datos relacional, implementando arquitectura limpia y buenas prácticas para servicios web.',
        technologies: ['Java', 'Spring Boot', 'SQL', 'Maven', 'Git'],
        repoUrl: 'https://github.com/odettegallo/SpringEduManager',
      },
      {
        id: 3,
        name: 'Crypto Portal - Aplicación Web con Firebase',
        description: 'Aplicación web interactiva que ejemplifica el manejo de estado, rutas y despliegue integrado con servicios de autenticación y hosting cloud.',
        technologies: ['Vue', 'Vue-Router', 'Firebase Hosting/Auth'],
        demoUrl: 'https://cripto-vue.web.app/login',
        repoUrl: 'https://github.com/odettegallo/cripto-vue.git',
      },
      {
        id: 4,
        name: 'ADWEB Online - Plataforma de Cursos',
        description: 'Aplicación web colaborativa orientada a la gestión y visualización de recursos educativos con diseño responsivo y control de navegación.',
        technologies: ['Vue', 'Vue-Router', 'Firebase Hosting/Auth'],
        demoUrl: 'https://cursos-adweb-online.web.app/login',
        repoUrl: 'https://github.com/odettegallo/adweb-online-cursos.git',
      }
    ],

    // --- Contacto/Social ---
    contact: {
      email: 'odettegallo@outlook.es', 
      linkedin: 'https://www.linkedin.com/in/odette-gallo-mart%C3%ADnez-35913b271/',   
      github: 'https://github.com/odettegallo',
    }
  }),
  
  getters: {
    getSummary: (state) => state.summary,
  },
});
