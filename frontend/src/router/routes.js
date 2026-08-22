const routes = [
  {
    path: '/',
    component: () => import('../layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('../pages/TicketListPage.vue') },
      { path: 'tickets/new', component: () => import('../pages/TicketCreatePage.vue') }
    ]
  }
];

export default routes;
