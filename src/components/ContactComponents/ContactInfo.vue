<template>
  <v-col cols="12" md="6" class="pl-md-8">
    <v-divider class="my-6 d-md-none"></v-divider>

    <h2 class="text-h5 font-weight-bold mb-2 text-primary">Información y Redes 🌐</h2>
    <p class="text-body-2 mb-5 text-medium-emphasis">
      Encuéntrame en línea o escríbeme directamente a cualquiera de estos canales.
    </p>
    
    <div class="d-flex flex-column ga-3">
      <v-list-item
        :href="`mailto:${store.contact.email}`"
        class="rounded-lg border pa-3 bg-grey-lighten-5"
        link
      >
        <template #prepend>
          <v-avatar color="primary" variant="tonal" size="40" class="mr-3">
            <v-icon color="primary">mdi-email-outline</v-icon>
          </v-avatar>
        </template>
        <v-list-item-title class="font-weight-semibold text-body-1">
          {{ store.contact.email }}
        </v-list-item-title>
        <v-list-item-subtitle class="text-caption">
          Correo electrónico directo
        </v-list-item-subtitle>
      </v-list-item>
      
      <v-list-item
        :href="store.contact.linkedin"
        target="_blank"
        rel="noopener noreferrer"
        class="rounded-lg border pa-3 bg-grey-lighten-5"
        link
      >
        <template #prepend>
          <v-avatar color="primary" variant="tonal" size="40" class="mr-3">
            <v-icon color="primary">mdi-linkedin</v-icon>
          </v-avatar>
        </template>
        <v-list-item-title class="font-weight-semibold text-body-1">
          LinkedIn
        </v-list-item-title>
        <v-list-item-subtitle class="text-caption text-truncate">
          Perfil profesional
        </v-list-item-subtitle>
        <template #append>
          <v-icon size="small" color="secondary">mdi-open-in-new</v-icon>
        </template>
      </v-list-item>
      
      <v-list-item
        :href="store.contact.github"
        target="_blank"
        rel="noopener noreferrer"
        class="rounded-lg border pa-3 bg-grey-lighten-5"
        link
      >
        <template #prepend>
          <v-avatar color="primary" variant="tonal" size="40" class="mr-3">
            <v-icon color="primary">mdi-github</v-icon>
          </v-avatar>
        </template>
        <v-list-item-title class="font-weight-semibold text-body-1">
          GitHub
        </v-list-item-title>
        <v-list-item-subtitle class="text-caption text-truncate">
          Repositorios
        </v-list-item-subtitle>
        <template #append>
          <v-icon size="small" color="secondary">mdi-open-in-new</v-icon>
        </template>
      </v-list-item>
    </div>

    <div class="mt-6">
      <v-chip
        color="success"
        variant="tonal"
        size="small"
        prepend-icon="mdi-map-marker-outline"
      >
        Quillota, Chile · Modalidad híbrida / remota
      </v-chip>
    </div>
  </v-col>
</template>

<script setup>
import { usePortfolioStore } from '../../stores/usePortfolioStore';

const store = usePortfolioStore();
</script>