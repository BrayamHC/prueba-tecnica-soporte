<template>
  <q-page class="q-pa-md" style="max-width: 480px">
    <h5 class="q-mt-none">Nuevo ticket</h5>

    <q-form ref="form" @submit.prevent="onSubmit">
      <!-- TODO (enunciado 2.1): title, required, min 5 characters. -->
      <q-input
        v-model="form.title"
        label="Titulo"
        outlined
        class="q-mb-md"
        :rules="[
          (val) => !!val || 'El titulo es requerido',
          (val) => (val && val.length >= 5) || 'Minimo 5 caracteres'
        ]"
      />

      <!-- TODO: description, required. -->
      <q-input
        v-model="form.description"
        label="Descripcion"
        type="textarea"
        outlined
        class="q-mb-md"
        :rules="[(val) => !!val || 'La descripcion es requerida']"
      />

      <!-- TODO: priority select (low/medium/high), required. -->
      <q-select
        v-model="form.priority"
        :options="priorityOptions"
        label="Prioridad"
        outlined
        emit-value
        map-options
        class="q-mb-md"
        :rules="[(val) => !!val || 'La prioridad es requerida']"
      />


      <!-- TODO: agentId select, populated from GET /agents (see created()). -->
     <q-select
        v-model="form.agentId"
        :options="agents"
        option-label="full_name"
        option-value="agent_id"
        label="Agente"
        outlined
        emit-value
        map-options
        class="q-mb-md"
        :rules="[(val) => !!val || 'Selecciona un agente']"
      />


      <!-- TODO: loading state + disable while submitting, to prevent
           double-submit. -->
      <q-btn
        type="submit"
        color="primary"
        label="Crear ticket"
        :loading="submitting"
        :disable="submitting"
      />
    </q-form>
  </q-page>
</template>

<script>
import { getAgents } from '../services/agentService';
import { createTicket } from '../services/ticketService';

export default {
  name: 'TicketCreatePage',
  data() {
    return {
      form: {
        title: '',
        description: '',
        priority: 'medium',
        agentId: null
      },
      agents: [],
      submitting: false,
      priorityOptions: [
        { label: 'Baja', value: 'low' },
        { label: 'Media', value: 'medium' },
        { label: 'Alta', value: 'high' }
      ]
    };
  },
  async created() {
    this.agents = await getAgents();
  },
  methods: {
    async onSubmit() {
      const isValid = await this.$refs.form.validate();
      if (!isValid) return;

      this.submitting = true;
      try {
        await createTicket(this.form);
        this.$q.notify({ type: 'positive', message: 'Ticket creado correctamente' });
        this.form = { title: '', description: '', priority: 'medium', agentId: null };
        this.$refs.form.resetValidation();
      } catch (err) {
        this.$q.notify({ type: 'negative', message: err.message || 'No se pudo crear el ticket' });
      } finally {
        this.submitting = false;
      }
    }
  }
};
</script>
