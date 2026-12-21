<template>
  <v-row justify="center">
    <v-col cols="12" md="10" lg="8">
      <v-card class="pa-6 pa-md-8 elevation-8" rounded="xl" border>
        <v-row align="center">
          <v-col cols="12" sm="4" class="text-center">
            <v-avatar size="180" color="primary" class="elevation-4">
              <v-img :src="imageSrc" :alt="name" cover></v-img>
            </v-avatar>
            <h1 class="text-h5 text-md-h4 mt-4 mb-1 text-primary font-weight-bold">
              {{ name }}
            </h1>
            <h2 class="text-subtitle-1 text-secondary font-weight-medium">
              {{ title }}
            </h2>
          </v-col>

          <v-col cols="12" sm="8">
            <v-chip
              size="default"
              color="success"
              variant="tonal"
              class="mb-4 font-weight-medium"
            >
              <v-icon start size="small">mdi-sparkles</v-icon>
              {{ tagline }}
            </v-chip>

            <p class="text-body-1 mb-6 text-grey-darken-3" style="line-height: 1.7;">
              {{ summary }}
            </p>

            <div class="d-flex flex-wrap gap-3">
              <v-btn
                color="primary"
                size="large"
                to="/projects"
                prepend-icon="mdi-rocket-launch-outline"
              >
                Ver Proyectos
              </v-btn>
              <v-btn
                color="secondary"
                variant="outlined"
                size="large"
                to="/experience"
                append-icon="mdi-arrow-right"
              >
                Trayectoria &amp; Stack
              </v-btn>
            </div>
          </v-col>
        </v-row>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup>
defineProps({
  name: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  tagline: {
    type: String,
    required: true,
  },
  summary: {
    type: String,
    required: true,
  },
  imageSrc: {
    type: String,
    required: true,
  },
});
</script>