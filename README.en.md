# 🌐 Vue 3 Portfolio - Odette Gallo

📄 This README is in English. For the Spanish version, click [here](README.md).

This repository contains the source code for my professional portfolio, built with Vue 3, Pinia, Vuetify, and Vue Router (`createWebHashHistory`).

The portfolio showcases my professional focus on Digital Transformation, Generative AI Governance, Full Stack Development (Java / Vue), and Public Administration.

You can explore the live version here:

🔗 [View Portfolio](https://odettegallo.github.io/#/)

---

## 🛠️ Technical Overview and Development Process

### 1. Technology Stack and Design Decisions

The technology stack was selected with a focus on efficiency, maintainability, and a clear separation of concerns between presentation, state management, and external services.

- **Vue.js 3 (Composition API)**
  - *Reason:* Gentle learning curve, excellent performance, and powerful reactivity.
  - *Technical Advantage:* The Composition API enables developers to organize component logic in a more readable and modular way, improving code reusability and maintainability.

- **Pinia (State Management)**
  - *Reason:* Recommended state management solution for Vue 3.
  - *Technical Advantage:* Lightweight syntax and centralized global state management through `usePortfolioStore.js`, handling projects, skills, professional experience, and contact information.

- **Vuetify (UI Components)**
  - *Reason:* Material Design-based framework that provides a professional and consistent user interface.
  - *Technical Advantage:* Responsive layouts, visual consistency, and theme customization (`primary: '#1B3A5A'`, `secondary: '#0e5385ff'`) to establish a clean and professional visual identity.

- **Vue Router (Hash History)**
  - *Reason:* Seamless Single Page Application (SPA) navigation compatible with static deployments on GitHub Pages using `createWebHashHistory`.
  - *Technical Advantage:* Clear route management (`/`, `/experience`, `/projects`, `/contact`) and automatic scrolling to the top when navigating between views.

- **EmailJS (`@emailjs/browser`)**
  - *Reason:* Enables direct message delivery from `ContactForm.vue` without requiring a dedicated backend for the contact form.

---

### 2. Development Process and Project Structure

The project was developed following modular design principles and an incremental approach, allowing improvements without disrupting existing components.

#### A. Project Structure and Organization

- **Views (`views/`)**

  Manage the main application sections (`HomeView.vue`, `ExperienceView.vue`, `ProjectsView.vue`, `ContactView.vue`, and `NotFoundView.vue`).

- **Reusable Components (`components/`)**

  Organized by functional domain (`HomeComponents/`, `ExperienceComponents/`, `ProjectsComponents/`, `ContactComponents/`).

- **Key Example of Modular Architecture:**

  `ProjectCard.vue` encapsulates individual project cards, supporting conditional demo links and repository references.

  Meanwhile, `SkillSetCard.vue`, `ProfessionalTimeline.vue`, and `AdditionalExperienceExpansion.vue` organize technical skills, professional experience, and additional career information.

- **Navigation, Layout, and Transitions:**

  `NavBar_2.vue` and `FooterP_2.vue` maintain navigation elements and social media links synchronized with the global store.

  View transitions are managed through `App.vue`, providing a consistent navigation experience.

#### B. Data Flow (Pinia)

All portfolio information, including professional summaries, technical categories, certifications, projects, and contact channels, is centralized in `usePortfolioStore.js`.

- *Technical Advantage:*

  Separating application data from the user interface improves maintainability and consistency.

  When the store is updated, the corresponding views and components automatically reflect those changes.

---

### 3. Conclusion: Project Value

> In summary, this portfolio demonstrates my ability to:

> - Build maintainable applications using Vue 3 and its ecosystem (Pinia, Vuetify, and Vue Router).
> - Communicate a multidisciplinary professional profile combining Digital Transformation, Generative AI Governance, Full Stack Development, and Public Administration, supported by verifiable experience.
> - Develop clean, accessible, and consistent user interfaces through reusable components and incremental improvements.

---

## 🚀 View the Live Portfolio

🔗 [Visit My Portfolio](https://odettegallo.github.io/#/)

---

## 🛡️ License

This project is licensed under the terms of the [GNU General Public License v3.0](https://www.gnu.org/licenses/gpl-3.0.html).

You are free to use, modify, and redistribute the source code, provided that you comply with the terms of the license, including its copyleft requirements and applicable attribution and notice obligations.