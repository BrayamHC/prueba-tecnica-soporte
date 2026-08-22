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
      />

      <!-- TODO: description, required. -->
      <q-input
        v-model="form.description"
        label="Descripcion"
        type="textarea"
        outlined
        class="q-mb-md"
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
      />

      <!-- TODO: loading state + disable while submitting, to prevent
           double-submit. -->
      <q-btn type="submit" color="primary" label="Crear ticket" :loading="submitting" />
    </q-form>
  </q-page>
</template>

<script>
import { getAgents } from '../services/agentService';
// import { createTicket } from '../services/ticketService';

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
      // TODO (enunciado 2.1):
      //   - validate the form (this.$refs.form.validate())
      //   - set this.submitting = true
      //   - call createTicket(this.form)
      //   - show a success Notify and reset the form, or an error Notify
      //     with the message from the failed request
      //   - always set this.submitting = false in a finally block
      throw new Error('TODO: implement onSubmit');
    }
  }
};
</script>
