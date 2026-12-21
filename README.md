# 🌐 Portafolio Vue 3 - Odette Gallo

📄 This README is in Spanish. For the English version, click [here](README.en.md).

Este repositorio contiene el código fuente del portafolio profesional desarrollado con Vue 3, Pinia, Vuetify y Vue Router (`createWebHashHistory`), actualizado para presentar mi enfoque en Transformación Digital, IA Generativa con gobernanza, desarrollo Full Stack (Java / Vue) y base en Administración Pública.

Puedes ver la versión publicada aquí:

🔗 [Ver Portafolio](https://odettegallo.github.io/#/)

---

## 🛠️ Explicación Técnica y de Proceso del Portafolio

### 1. Justificación de la Elección de Herramientas (El Stack)

La elección del stack tecnológico se centró en la eficiencia, la mantenibilidad y la separación clara entre presentación, estado y servicios externos.

- **Vue.js 3 (Composition API)**
  - *Motivo:* Curva de aprendizaje suave, excelente rendimiento y capacidad reactiva.
  - *Ventaja Técnica:* El Composition API permite organizar la lógica de los componentes de forma más legible y modular, facilitando la reutilización del código.

- **Pinia (Gestión de Estado)**
  - *Motivo:* Gestor de estado recomendado para Vue 3.
  - *Ventaja Técnica:* Sintaxis ligera y manejo centralizado del estado global (`usePortfolioStore.js`) para proyectos, habilidades, trayectoria y contacto.

- **Vuetify (Componentes UI)**
  - *Motivo:* Framework basado en Material Design para lograr un diseño profesional y consistente.
  - *Ventaja Técnica:* Responsividad automática, coherencia visual y personalización del tema (`primary: '#1B3A5A'`, `secondary: '#0e5385ff'`) para una identidad sobria.

- **Vue Router (Hash History)**
  - *Motivo:* Navegación fluida tipo SPA compatible con despliegues estáticos en GitHub Pages (`createWebHashHistory`).
  - *Ventaja Técnica:* Manejo claro de rutas (`/`, `/experience`, `/projects`, `/contact`) y retorno automático al tope en cada navegación.

- **EmailJS (`@emailjs/browser`)**
  - *Motivo:* Envío directo de mensajes desde `ContactForm.vue` sin requerir un backend propio para el formulario.

---

### 2. Proceso de Desarrollo y Estructura

El proyecto se construyó siguiendo principios de diseño modular y actualización incremental sin romper componentes existentes.

#### A. Estructura y Organización

- **Vistas (`views/`)**

  Orquestan cada sección principal (`HomeView.vue`, `ExperienceView.vue`, `ProjectsView.vue`, `ContactView.vue` y `NotFoundView.vue`).

- **Componentes Reutilizables (`components/`)**

  Separados por dominio (`HomeComponents/`, `ExperienceComponents/`, `ProjectsComponents/`, `ContactComponents/`).

- **Ejemplo Clave de Modularidad:**

  `ProjectCard.vue` encapsula la tarjeta de cada proyecto (con soporte para demos condicionales y enlaces a repositorio), mientras `SkillSetCard.vue`, `ProfessionalTimeline.vue` y `AdditionalExperienceExpansion.vue` estructuran el perfil técnico y documental.

- **Transiciones y Chrome:**

  `NavBar_2.vue` y `FooterP_2.vue` mantienen la navegación y redes sincronizadas con el store, junto con transiciones de vista en `App.vue`.

#### B. Flujo de Datos (Pinia)

Toda la información del portafolio (resumen, categorías técnicas, certificaciones, proyectos y canales de contacto) se centraliza en `usePortfolioStore.js`.

- *Ventaja:*

  Desacopla los datos de la interfaz: al actualizar el store, todas las vistas y componentes reflejan el cambio de forma consistente.

---

### 3. Conclusión (El Valor del Proyecto)

> En resumen, este portafolio es una demostración de la capacidad de:
>
> - Dominar Vue 3 y su ecosistema (Pinia, Vuetify, Router) para construir aplicaciones mantenibles.
> - Comunicar un perfil híbrido de Transformación Digital, IA Generativa con gobernanza, desarrollo Full Stack y gestión pública con evidencia verificable.
> - Mantener una interfaz limpia, accesible y coherente mediante componentes reutilizables y cambios incrementales.

---

## 🚀 Ver el Portafolio en Línea

🔗 [Visitar Portafolio](https://odettegallo.github.io/#/)

---

## 🛡️ Licencia

Este proyecto está licenciado bajo los términos de la [GNU GPL v3](https://www.gnu.org/licenses/gpl-3.0.html), lo que significa que puedes usarlo, modificarlo y redistribuirlo, siempre que mantengas esta misma licencia y atribuyas al autor original.