# Frontend — Prueba Tecnica

Vue 2 + Quasar 1.x skeleton.

## Setup

```sh
cp .env.example .env   # adjust the API base URL if needed
npm install
```

The backend must be running (`npm start` in `../backend`) for the app to
have data to display.

## Run locally

```sh
npm run dev
```

## Where to work

See [`../docs/enunciado.md`](../docs/enunciado.md). Reference component:
`src/components/atoms/PriorityBadge.vue` (resolved). Complete the `// TODO`
blocks in:

- `src/services/ticketService.js`
- `src/components/organisms/TicketTable.vue`
- `src/pages/TicketListPage.vue`
- `src/pages/TicketCreatePage.vue`
