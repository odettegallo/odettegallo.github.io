<template>
  <v-row justify="center" class="my-10">
    <v-col cols="12" md="10" lg="8">
      <v-card class="pa-6 pa-md-8 elevation-2" rounded="xl" color="background">
        
        <div class="text-center mb-6">
          <v-chip color="primary" label class="text-uppercase font-weight-bold">
            <v-icon start icon="mdi-cogs"></v-icon>
            Servicios y Competencias Principales
          </v-chip>
        </div>

        <v-expansion-panels variant="accordion" class="elevation-0">
          <v-expansion-panel
            v-for="(service, index) in services"
            :key="index"
            rounded="lg"
            class="mb-3 border"
          >
            <v-expansion-panel-title class="font-weight-medium text-primary">
              <v-icon color="primary" :icon="service.icon" class="mr-3"></v-icon>
              {{ service.title }}
            </v-expansion-panel-title>
            <v-expansion-panel-text class="text-body-2 text-grey-darken-3 pt-2">
              {{ service.description }}
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>

      </v-card>
    </v-col>
  </v-row>
</template>

<script setup>
const services = [
  { 
    title: 'IA Generativa, RAG & Orquestación con LangGraph', 
    icon: 'mdi-robot-outline', 
    description: 'Diseño de asistentes y flujos inteligentes con recuperación de información (RAG), trazabilidad, evaluación y control operativo.' 
  },
  { 
    title: 'Transformación Digital & Automatización de Procesos', 
    icon: 'mdi-autorenew', 
    description: 'Levantamiento y optimización de flujos administrativos y técnicos con enfoque en eficiencia, gobernanza y reducción de tiempos.' 
  },
  { 
    title: 'Desarrollo Back-End con Java y Spring Boot', 
    icon: 'mdi-server', 
    description: 'Creación de lógica de servidor robusta, arquitectura limpia y desarrollo de APIs REST escalables con Java y Spring Boot.' 
  },
  { 
    title: 'Diseño y Gestión de Bases de Datos Relacionales', 
    icon: 'mdi-database', 
    description: 'Modelado de datos, consultas SQL eficientes y persistencia mediante JPA/Hibernate para MySQL y PostgreSQL.' 
  },
  { 
    title: 'Desarrollo Front-End Moderno (Vue.js & Vuetify)', 
    icon: 'mdi-vuejs', 
    description: 'Interfaces web responsivas, interactivas y modulares utilizando Vue.js, Vue Router, Pinia y Bootstrap / Vuetify.' 
  },
  { 
    title: 'QA, Contenedores & Soporte TI', 
    icon: 'mdi-docker', 
    description: 'Entornos reproducibles con Docker Compose, pruebas automatizadas, control de versiones con Git/GitHub y resolución de incidencias.' 
  },
];
</script>