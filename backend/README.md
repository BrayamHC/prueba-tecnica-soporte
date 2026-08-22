# Backend — Prueba Tecnica

Node.js + Serverless Framework skeleton (Repository / Service / Handler pattern).

## Setup

```sh
cp .env.example .env   # adjust if your local MySQL differs
npm install
```

Make sure the database is running first (`docker compose up -d` from the repo root).

## Run locally

```sh
npm start
```

Starts `serverless-offline` on `http://localhost:3000/dev`.

## Test

```sh
npm test
npm run test:coverage
```

## Where to work

See [`../docs/enunciado.md`](../docs/enunciado.md). Start from
`src/handlers/agentHandler.js` (resolved, GET /agents) to understand the
expected style, then complete the `// TODO` blocks in:

- `src/repository/TicketRepository.js`
- `src/services/TicketService.js`
- `src/services/AssignmentService.js`
- `src/handlers/ticketHandler.js`

Bonus (opcional): `src/services/NotificationService.js`.
