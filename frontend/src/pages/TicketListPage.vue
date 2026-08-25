<template>
  <q-page class="q-pa-md">
    <h5 class="q-mt-none">Tickets</h5>

    <q-card class="q-mb-md">
      <q-card-section>
        <div class="row q-col-gutter-md">
          <div class="col-12 col-md-3">
            <q-select
              v-model="filters.status"
              :options="statusOptions"
              label="Estado"
              outlined
              clearable
              emit-value
              map-options
            />
          </div>
          <div class="col-12 col-md-3">
            <q-select
              v-model="filters.priority"
              :options="priorityOptions"
              label="Prioridad"
              outlined
              clearable
              emit-value
              map-options
            />
          </div>
          <div class="col-12 col-md-4">
            <q-select
              v-model="filters.agentId"
              :options="agents"
              option-label="full_name"
              option-value="agent_id"
              label="Agente"
              outlined
              clearable
              emit-value
              map-options
            />
          </div>
          <div class="col-12 col-md-2">
            <q-btn color="primary" label="Filtrar" @click="fetchTickets" class="full-width" />
          </div>
        </div>
      </q-card-section>
    </q-card>

    <ticket-table :rows="tickets" :loading="loading" :error="error" @reassign="openReassignDialog" />

    <q-dialog v-model="reassignDialog" persistent>
      <q-card style="min-width: 350px">
        <q-card-section>
          <div class="text-h6">Reasignar ticket #{{ selectedTicketId }}</div>
        </q-card-section>

        <q-card-section class="q-pt-none">
          <q-select
            v-model="selectedAgentId"
            :options="agents"
            option-label="full_name"
            option-value="agent_id"
            label="Agente"
            outlined
            emit-value
            map-options
            :rules="[(val) => !!val || 'Selecciona un agente']"
          />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancelar" color="grey" v-close-popup />
          <q-btn label="Reasignar" color="primary" @click="confirmReassign" :loading="reassigning" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script>
import TicketTable from '../components/organisms/TicketTable.vue';
import { getTickets, reassignTicket } from '../services/ticketService';
import { getAgents } from '../services/agentService';

export default {
  name: 'TicketListPage',
  components: { TicketTable },
  data() {
    return {
      tickets: [],
      loading: false,
      error: null,
      filters: {
        status: null,
        priority: null,
        agentId: null
      },
      statusOptions: [
        { label: 'Abierto', value: 'open' },
        { label: 'En progreso', value: 'in_progress' },
        { label: 'Cerrado', value: 'closed' }
      ],
      priorityOptions: [
        { label: 'Baja', value: 'low' },
        { label: 'Media', value: 'medium' },
        { label: 'Alta', value: 'high' }
      ],
      agents: [],
      reassignDialog: false,
      selectedTicketId: null,
      selectedAgentId: null,
      reassigning: false
    };
  },
  async created() {
    this.agents = await getAgents();
    this.fetchTickets();
  },
  methods: {
    async fetchTickets() {
      this.loading = true;
      this.error = null;
      try {
        const params = {};
        if (this.filters.status) params.status = this.filters.status;
        if (this.filters.priority) params.priority = this.filters.priority;
        if (this.filters.agentId) params.agentId = this.filters.agentId;

        this.tickets = await getTickets(params);
      } catch (err) {
        this.error = err.message || 'No se pudieron cargar los tickets';
      } finally {
        this.loading = false;
      }
    },
    openReassignDialog(ticketId) {
      this.selectedTicketId = ticketId;
      this.selectedAgentId = null;
      this.reassignDialog = true;
    },
    async confirmReassign() {
      if (!this.selectedAgentId) return;

      this.reassigning = true;
      try {
        await reassignTicket(this.selectedTicketId, this.selectedAgentId);
        this.$q.notify({ type: 'positive', message: 'Ticket reasignado correctamente' });
        this.reassignDialog = false;
        this.fetchTickets();
      } catch (err) {
        this.$q.notify({ type: 'negative', message: err.message || 'No se pudo reasignar el ticket' });
      } finally {
        this.reassigning = false;
      }
    }
  }
};
</script>