<template>
  <div>
    <q-list v-if="rows.length > 0" bordered class="q-mt-md">
      <q-item class="bg-grey-2 q-py-sm">
        <q-item-section style="width: 60px" class="text-weight-bold">ID</q-item-section>
        <q-item-section class="text-weight-bold">Titulo</q-item-section>
        <q-item-section style="width: 100px" class="text-weight-bold">Prioridad</q-item-section>
        <q-item-section style="width: 100px" class="text-weight-bold">Estado</q-item-section>
        <q-item-section style="width: 150px" class="text-weight-bold">Agente</q-item-section>
        <q-item-section side style="width: 120px" class="text-weight-bold">Creado</q-item-section>
        <q-item-section side style="width: 100px" class="text-weight-bold">Acciones</q-item-section>
      </q-item>

      <q-item v-for="ticket in rows" :key="ticket.ticket_id" class="q-py-xs">
        <q-item-section style="width: 60px">{{ ticket.ticket_id }}</q-item-section>
        <q-item-section>{{ ticket.title }}</q-item-section>
        <q-item-section style="width: 100px">
          <priority-badge :priority="ticket.priority" />
        </q-item-section>
        <q-item-section style="width: 100px">{{ ticket.status }}</q-item-section>
        <q-item-section style="width: 150px">{{ ticket.agent_name || '-' }}</q-item-section>
        <q-item-section side style="width: 120px" class="text-caption">
          {{ new Date(ticket.created_at).toLocaleDateString() }}
        </q-item-section>
        <q-item-section side style="width: 100px">
          <q-btn flat dense color="primary" label="Reasignar" @click="$emit('reassign', ticket.ticket_id)" />
        </q-item-section>
      </q-item>
    </q-list>

    <div v-if="rows.length === 0 && !loading && !error" class="q-pa-md text-center text-grey">
      No hay tickets registrados.
    </div>

    <div v-if="error" class="q-pa-md text-center text-negative">
      {{ error }}
    </div>
  </div>
</template>

<script>
import PriorityBadge from '../atoms/PriorityBadge.vue';

export default {
  name: 'TicketTable',
  components: { PriorityBadge },
  props: {
    rows: { type: Array, default: () => [] },
    loading: { type: Boolean, default: false },
    error: { type: String, default: null }
  }
};
</script>