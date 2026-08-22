# Rubrica de Evaluacion

Cada bloque se califica de 1 a 4. El objetivo no es perfeccion sino evidenciar
seniority y buenas practicas aplicables al stack real del equipo.

| Nivel | Descripcion |
|-------|-------------|
| 1 | No resuelto o no funcional |
| 2 | Funciona el caso feliz, faltan validaciones/errores importantes |
| 3 | Funcional, con manejo de errores y validaciones razonables |
| 4 | Nivel produccion: manejo de errores completo, tests relevantes, decisiones justificadas |

## Backend (40%)

- **Patron Repository/Service/Handler**: separacion de responsabilidades
  respetada (el handler no contiene logica de negocio, el repository no
  contiene reglas de validacion).
- **Manejo de errores en integracion externa (1.2)**: el fallo del sistema
  externo simulado se traduce en una respuesta HTTP controlada, sin exponer
  stack traces ni detalles internos.
- **SQL seguro**: uso de placeholders parametrizados, sin concatenacion de
  strings en queries.
- **Transaccionalidad**: el UPDATE + INSERT en `ticket_status_history` ocurre
  atomicamente.
- **Tests**: cobertura de rutas felices y al menos un caso de error por
  endpoint.

## Frontend (30%)

- **Validaciones reactivas**: feedback inmediato al usuario, no solo al
  hacer submit.
- **Manejo de estados de UI**: carga, vacio, error — los tres cubiertos en la
  tabla de tickets.
- **Prevencion de doble-submit** y feedback de carga en el formulario.
- **Organizacion de componentes**: coherencia con la convencion
  atoms/molecules/organisms provista.
- **Consumo de API**: uso correcto de Axios via el cliente centralizado, sin
  URLs hardcodeadas fuera de configuracion.

## Base de datos (20%)

- **Stored procedure `reassign_ticket`**: transaccional, con rollback ante
  error.
- **Estilo SQL**: coherencia con el procedure `create_ticket` resuelto
  (nombres de parametros, manejo de errores).

## Observabilidad y criterio general (10%)

- **ENTREGA.md**: comunica claramente que se resolvio, que quedo pendiente,
  y las suposiciones tomadas.
- **Commits incrementales**: historial legible, no un solo commit monolitico.
- **Bonus resueltos**: suman puntos extra pero no son bloqueantes — incluyen
  logging estructurado (NotificationService), query de reporte con indices,
  y filtros reactivos en el listado.

## Senales de alerta (no descalificantes, pero se conversan en la entrevista tecnica)

- Silenciar errores (`catch` vacio o que solo hace `console.log`).
- Loguear datos sensibles (PII) sin necesidad.
- No usar transacciones donde claramente se necesitan.
- Validar solo en el frontend y confiar en el input del backend sin validar
  de nuevo server-side.
