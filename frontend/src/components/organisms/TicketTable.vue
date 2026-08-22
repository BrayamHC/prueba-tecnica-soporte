<template>
  <div>
    <!-- TODO (enunciado 2.2): wire :rows="rows" :loading="loading", and
         render distinct states for loading / empty / error using the
         `error` prop below (QTable's own loading slot covers loading). -->
    <q-table
      :columns="columns"
      row-key="ticket_id"
      :rows="[]"
    >
      <template #body-cell-priority="props">
        <q-td :props="props">
          <priority-badge :priority="props.row.priority" />
        </q-td>
      </template>
    </q-table>

    <!-- TODO: empty state (v-if rows.length === 0 && !loading && !error) -->
    <!-- TODO: error state (v-if error) -->
  </div>
</template>

<script>
import PriorityBadge from '../atoms/PriorityBadge.vue';

export default {
  name: 'TicketTable',
  components: { PriorityBadge },
  props: {
    rows: {
      type: Array,
      default: () => []
    },
    loading: {
      type: Boolean,
      default: false
    },
    error: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      columns: [
        { name: 'ticket_id', label: 'ID', field: 'ticket_id', align: 'left' },
        { name: 'title', label: 'Titulo', field: 'title', align: 'left' },
        { name: 'priority', label: 'Prioridad', field: 'priority', align: 'left' },
        { name: 'status', label: 'Estado', field: 'status', align: 'left' },
        { name: 'agent', label: 'Agente', field: (row) => (row.agent ? row.agent.full_name : '-'), align: 'left' },
        { name: 'created_at', label: 'Creado', field: 'created_at', align: 'left' }
      ]
    };
  }
};
</script>
