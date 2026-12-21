<template>
  <v-row justify="center" class="my-10">
    <v-col cols="12" md="10" lg="8">
      <v-card class="pa-6 pa-md-8 elevation-2" rounded="xl" color="background">
        
        <div class="text-center mb-6">
          <v-chip color="primary" label class="text-uppercase font-weight-bold">
            <v-icon start icon="mdi-account-star"></v-icon>
            Enfoque Profesional
          </v-chip>
        </div>

        <v-row justify="center">
          <v-col 
            cols="12" 
            sm="6" 
            md="4" 
            v-for="focus in professionalFocus" 
            :key="focus.title"
          >
            <v-card 
              class="pa-5 text-center transition-swing h-100" 
              hover
              flat
              border
              color="white"
              rounded="lg"
            >
              <v-avatar color="primary" variant="tonal" size="56" class="mb-3">
                <v-icon color="primary" size="large">{{ focus.icon }}</v-icon>
              </v-avatar>
              <v-card-title class="text-subtitle-1 font-weight-bold text-primary pb-1 px-0">
                {{ focus.title }}
              </v-card-title>
              <v-card-text class="text-body-2 text-grey-darken-2 px-1 pb-0">
                {{ focus.description }}
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup>
const professionalFocus = [
  {
    title: 'IA con Gobernanza',
    icon: 'mdi-shield-check-outline',
    description: 'Diseño de flujos RAG y agentes con trazabilidad, validación y resguardo de datos.',
  },
  {
    title: 'Impacto Operativo',
    icon: 'mdi-chart-line-variant',
    description: 'Automatización y mejora de procesos orientada a reducir tiempos y SLA en soporte y gestión.',
  },
  {
    title: 'Criterio Institucional',
    icon: 'mdi-domain',
    description: 'Base en Administración Pública integrada con desarrollo Full Stack para soluciones reales.',
  },
];
</script>