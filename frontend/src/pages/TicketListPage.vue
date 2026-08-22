<template>
  <q-page class="q-pa-md">
    <h5 class="q-mt-none">Tickets</h5>

    <ticket-table :rows="tickets" :loading="loading" :error="error" />
  </q-page>
</template>

<script>
import TicketTable from '../components/organisms/TicketTable.vue';
// import { getTickets } from '../services/ticketService';

export default {
  name: 'TicketListPage',
  components: { TicketTable },
  data() {
    return {
      tickets: [],
      loading: false,
      error: null
    };
  },
  created() {
    // TODO (enunciado 2.2): call this.fetchTickets() here so the table
    // loads data on mount.
  },
  methods: {
    async fetchTickets() {
      // TODO (enunciado 2.2):
      //   - set this.loading = true, this.error = null
      //   - call getTickets()
      //   - on success, assign this.tickets
      //   - on failure, assign this.error with a user-friendly message
      //   - always set this.loading = false in a finally block
      throw new Error('TODO: implement fetchTickets');
    }
  }
};
</script>
