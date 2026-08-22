<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated>
      <q-toolbar>
        <q-toolbar-title>Soporte</q-toolbar-title>
        <q-btn flat to="/" label="Tickets" />
        <q-btn flat to="/tickets/new" label="Nuevo ticket" />
      </q-toolbar>
    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script>
export default {
  name: 'MainLayout'
};
</script>
