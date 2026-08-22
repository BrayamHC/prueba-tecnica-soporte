# Enunciado — Sistema de Tickets de Soporte

## Contexto

Vas a completar un mini-sistema de gestion de tickets de soporte. Existen tres
entidades principales:

- **Ticket**: una solicitud de soporte (titulo, descripcion, prioridad, estado).
- **Agent**: la persona que puede quedar asignada a un ticket.
- **TicketStatusHistory**: bitacora de cambios de estado de un ticket.

El repositorio ya trae un skeleton funcional con un endpoint resuelto de
ejemplo (`listAgents`) para que uses como referencia de estilo y convenciones.
Tu trabajo es completar los `// TODO` siguiendo el mismo patron.

No necesitas AWS real: el backend corre localmente con `serverless-offline`,
la base de datos con Docker, y el frontend con el dev server de Quasar.

---

## Parte 1 — Backend (Node.js, patron Repository/Service/Handler)

Ubicacion: `backend/src/`

### 1.1 Crear ticket y listar tickets (obligatorio)

Completa `POST /tickets` y `GET /tickets` de punta a punta:

- `repository/TicketRepository.js`:
  - `createTicket(data)`: INSERT en la tabla `tickets` usando el stored
    procedure `create_ticket` (ver `database/schema.sql`).
  - `findTickets()`: SELECT de todos los tickets con join a `agents` (sin
    filtros por ahora — eso se cubre en el frontend con datos ya traidos).
- `services/TicketService.js`:
  - `createTicket(payload)`: valida el payload (titulo requerido, prioridad
    debe ser `low|medium|high`) y llama al repository.
  - `listTickets()`: delega a `findTickets()`.
- `handlers/ticketHandler.js` → conecta el evento HTTP con el service y responde
  usando el mismo formato de `utils/ResponseManager.js` (ya resuelto, no lo
  modifiques — usalo como esta).

### 1.2 Reasignar ticket + integracion externa simulada (obligatorio)

`PATCH /tickets/{id}/assign`:

- `services/AssignmentService.js` → `reassignTicket(ticketId, agentId)`:
  antes de reasignar, debe validar que el agente existe **consultando un
  "sistema externo" simulado** vía `services/external/AgentDirectoryClient.js`
  (ya provisto, simula latencia y puede fallar aleatoriamente — asi es como se
  comportan las integraciones reales con DMS/Salesforce/GDS). Maneja el error
  correctamente: si el sistema externo falla, el endpoint debe responder con
  un error controlado, **no** un 500 crudo ni un stack trace expuesto.
- Registra el cambio en `ticket_status_history` dentro de la misma
  transaccion que el UPDATE del ticket (ver `utils/DatabaseUtility.js`, ya
  provisto con soporte de transacciones).

### 1.3 Bonus (opcional)

- Notificacion asincrona: cuando se crea un ticket, "notifica" a un agente.
  Implementa `services/NotificationService.js` → `enqueueTicketCreated(ticket)`
  usando el mock `utils/QueueClient.js` (ya provisto) y loguea el evento en
  JSON estructurado con `config/Logger.js` (ya resuelto) — el patron que
  usamos con CloudWatch Logs en produccion.
- Agrega una metrica custom simulada: cada vez que una reasignacion falla por
  el sistema externo, incrementa un contador en `utils/MetricsClient.js`
  (mock ya provisto) y explica en tu PR como lo llevarias a CloudWatch
  Metrics/Alarms real.
- Escribe un query de CloudWatch Logs Insights (en un comentario o archivo
  `.txt`) que permita correlacionar todos los logs de un mismo `requestId`
  a traves de las distintas funciones invocadas.

### Tests

`__tests__/unit/agentHandler.test.js` es un ejemplo resuelto de como testear
un handler (mockeando el repository). `__tests__/unit/ticketHandler.test.js`
trae los casos esperados para tus TODOs marcados con `it.todo(...)` —
complementalos con tu implementacion. Corre:

```sh
npm test -- --coverage
```

Se espera cobertura razonable de las rutas felices y de los casos de error
mas importantes (no es necesario llegar a 100%).

---

## Parte 2 — Frontend (Vue 2 + Quasar 1.x)

Ubicacion: `frontend/src/`

### 2.1 Formulario de creacion de ticket (obligatorio)

`src/pages/TicketCreatePage.vue` (con TODOs):

- Campos: `title` (requerido, min 5 caracteres), `description` (requerido),
  `priority` (select: low/medium/high), `agentId` (select poblado desde
  `GET /agents`).
- Validaciones **reactivas** usando las reglas de Quasar (`:rules`), no solo
  al enviar.
- Al enviar, llama al servicio `src/services/ticketService.js` (con Axios,
  ya tiene el cliente base configurado en `src/services/apiClient.js`) y
  muestra un `Notify` de exito/error.
- Mientras la peticion esta en curso, el boton de submit debe mostrar estado
  de carga y quedar deshabilitado (evitar doble-submit).

### 2.2 Tabla de tickets (obligatorio)

`src/pages/TicketListPage.vue` (con TODOs):

- `QTable` que consuma `GET /tickets` y muestre todos los tickets.
- Maneja los tres estados de UI: cargando, vacio, y error de red.

### 2.3 Bonus (opcional)

- Filtros de estado/prioridad/agente (`TicketFiltersBar.vue`, no incluido en
  el skeleton — creala tu si decides resolver este bonus) que vuelvan a
  consultar `GET /tickets` de forma reactiva. Si lo resuelves, tambien
  necesitas volver a agregar los filtros a `TicketRepository.findTickets` en
  el backend (parametrizados, sin concatenacion insegura de strings).
- Un dialogo (`QDialog`) para reasignar un ticket a otro agente desde la
  tabla, consumiendo `PATCH /tickets/{id}/assign`, mostrando el error
  controlado del backend (parte 1.2) de forma legible para el usuario.

### Convenciones a seguir

- Sigue la organizacion atoms/molecules/organisms de `src/components/`
  (`atoms/` y `organisms/` ya tienen ejemplos; `molecules/` esta vacia —
  usala si creas un componente intermedio, por ejemplo en el bonus 2.3).
- No uses Vuex/Pinia para este ejercicio — el estado de las paginas es local
  (`data()`), consistente con el alcance acotado del ejercicio.
- Usa SCSS para estilos especificos de componente (ver
  `src/css/` como referencia).

---

## Parte 3 — Base de datos (MySQL/MariaDB)

Ubicacion: `database/`

`database/schema.sql` ya contiene las tablas `agents`, `tickets`,
`ticket_status_history` y el stored procedure `create_ticket` (resuelto,
usalo de referencia de estilo SQL).

### 3.1 Stored procedure de reasignacion (obligatorio)

Completa el procedure `reassign_ticket` (TODO en `database/schema.sql`):

- Recibe `ticket_id`, `new_agent_id`.
- Actualiza `tickets.agent_id` y `tickets.updated_at`.
- Inserta una fila en `ticket_status_history` con el estado anterior/nuevo.
- Debe ejecutarse dentro de una transaccion (`START TRANSACTION` / `COMMIT` /
  `ROLLBACK` en caso de error).

### 3.2 Bonus (opcional)

- Query de reporte: escribe en `database/reports.sql` un query que devuelva,
  por agente, cantidad de tickets abiertos, cantidad de tickets cerrados, y
  tiempo promedio de resolucion en horas (usa `ticket_status_history` para
  calcular el tiempo entre `open` y `closed`). Debe usar `JOIN`s explicitos,
  evitar subqueries correlacionadas innecesarias, y estar pensado para
  funcionar bien con indices (agrega al final los `CREATE INDEX` que
  consideres necesarios y explica por que en un comentario).
- Agrega un `TRIGGER` que impida insertar un `ticket_status_history` con el
  mismo `status` que el registro anterior para el mismo ticket (evita
  duplicados de auditoria).
- Explica, en un comentario en `database/reports.sql`, como usarias
  `EXPLAIN` para diagnosticar si tu query de reporte esta usando indices
  correctamente en una tabla con millones de filas.

---

## Entrega

1. Haz commits incrementales con mensajes descriptivos (no un solo commit
   gigante al final).
2. Documenta en un archivo `ENTREGA.md` en la raiz:
   - Que resolviste y que dejaste pendiente (y por que).
   - Suposiciones que tomaste ante cualquier ambiguedad.
   - Si hicieras esto en produccion con AWS real, que cambiarias
     (Lambda config, IAM, alarmas, etc.).
3. Empaqueta el repo (zip o link a un fork/branch privado, segun te indiquen)
   y envialo dentro del plazo acordado.

Consulta **[rubrica-evaluacion.md](rubrica-evaluacion.md)** para entender
como se evaluara cada parte.
