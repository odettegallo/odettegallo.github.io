<template>
  <v-col cols="12" md="6" class="pr-md-8">
    <h2 class="text-h5 font-weight-bold mb-2 text-primary">Conversemos 👋</h2>
    <p class="text-body-2 mb-6 text-medium-emphasis">
      Disponible para proyectos y roles en Transformación Digital, IA Generativa y Desarrollo Full Stack. ¡Envíame un mensaje directo!
    </p>
    
    <v-form ref="formRef" @submit.prevent="submitForm">
      <v-text-field 
        v-model="formData.name"
        label="Nombre" 
        variant="outlined" 
        density="comfortable"
        prepend-inner-icon="mdi-account-outline"
        required
        :rules="[v => !!v || 'El nombre es obligatorio']"
        class="mb-3"
      ></v-text-field>
      
      <v-text-field 
        v-model="formData.email"
        label="Email" 
        variant="outlined" 
        density="comfortable"
        prepend-inner-icon="mdi-email-outline"
        type="email"
        required
        :rules="[v => !!v || 'El email es obligatorio', v => /.+@.+\..+/.test(v) || 'El email debe ser válido']"
        class="mb-3"
      ></v-text-field>

      <v-textarea
        v-model="formData.message"
        label="Tu Mensaje"
        variant="outlined"
        density="comfortable"
        rows="4"
        prepend-inner-icon="mdi-comment-text-outline"
        required
        :rules="[v => !!v || 'El mensaje es obligatorio']"
        class="mb-4"
      ></v-textarea>

      <v-btn 
        color="primary" 
        size="large" 
        type="submit" 
        :loading="loading"
        rounded="lg"
        block
        append-icon="mdi-send"
      >
        Enviar Mensaje
      </v-btn>
    </v-form>
    
    <v-snackbar v-model="snackbar.show" :color="snackbar.color" :timeout="3500">
      {{ snackbar.text }}
    </v-snackbar>
  </v-col>
</template>

<script setup>
import { ref } from 'vue';
import emailjs from '@emailjs/browser'; 

const formRef = ref(null);

const formData = ref({
  name: '',
  email: '',
  message: ''
});

const loading = ref(false);
const snackbar = ref({
  show: false,
  text: '',
  color: ''
});

const submitForm = async () => {
  if (!formData.value.name || !formData.value.email || !formData.value.message) {
    snackbar.value = {
      show: true,
      text: 'Por favor completa todos los campos.',
      color: 'error'
    };
    return;
  }
  
  loading.value = true;
  
  try {
    const serviceID = 'porta_service_8xlj3jl';
    const templateID = 'template_e2ci7o6';
    const publicKey = 'YzHZQfslTp3kfGvcw';
    await emailjs.send(serviceID, templateID, {
      from_name: formData.value.name,
      from_email: formData.value.email,
      message: formData.value.message
    }, publicKey);
    
    snackbar.value = {
      show: true,
      text: '¡Mensaje enviado con éxito!',
      color: 'success'
    };
    
    formRef.value.reset();
    
  } catch (error) {
    console.error('Error al enviar el formulario:', error);
    snackbar.value = {
      show: true,
      text: 'Hubo un error al enviar el mensaje. Intenta de nuevo.',
      color: 'error'
    };
  } finally {
    loading.value = false;
  }
};
</script>