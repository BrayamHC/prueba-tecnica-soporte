# Entrega — Prueba Técnica Soporte

## Lo que entregué

### Backend

- **POST /tickets** — crea un ticket validando que el título sea obligatorio y que la prioridad sea `low`, `medium` o `high`.
- **GET /tickets** — lista todos los tickets con la información del agente asignado, y permite filtrar por estado, prioridad o agente.
- **PATCH /tickets/{id}/assign** — reasigna un ticket validando que el nuevo agente exista en el directorio externo, usando transaccionalidad en la base de datos y registrando métricas si falla esa validación.
- **Autenticación** — agregué un middleware que valida un token `Bearer` en cada petición entrante. Si el token falta o es inválido, la API responde 401 Unauthorized.
- **Notificaciones y métricas** — cada vez que se crea un ticket se enqueuea un evento en formato JSON, y si falla la consulta al directorio externo de agentes se incrementa un contador de fallos.

### Frontend

- **Formulario de creación** — con validaciones reactivas (título obligatorio, prioridad requerida) y estado de carga mientras se guarda.
- **Tabla de tickets** — lista los tickets con filtros por estado, prioridad y agente. Los filtros son opcionales y se pueden limpiar.
- **Reasignación** — desde la tabla se puede reasignar un ticket, abriendo un diálogo para elegir el nuevo agente y confirmando la acción.
- **Cliente de API** — configuré el cliente para que automáticamente incluya el header `Authorization: Bearer {token}` leyendo el valor de variables de entorno.
- **Mejoras de UI** — usé `q-list` en vez de `q-table` porque en la versión actual de Quasar (1.22.10) había un bug de render que hacía que la tabla no se actualizara correctamente.

### Base de datos

- **Stored procedure `create_ticket`** — recibe 4 parámetros (incluye `agent_id`) y crea el ticket en una sola llamada.
- **Stored procedure `reassign_ticket`** — hace la reasignación de forma transaccional, con rollback si algo falla.

## Pendiente

- **Query de reportes con EXPLAIN** —prioricé que el token funcionara en todas las peticiones.
- **Pruebas E2E** — las dejé para una segunda iteración.

## Si esto se fuera a producción en AWS

- Configuraría alarmas en CloudWatch para monitorear fallos del directorio externo, duración de las Lambdas y tasa de errores.
- Migraría el frontend a Quasar 2 + Vue 3, porque la versión 1.x + Vue 2 ya no tiene soporte desde y cuenta con algunos bugs que me tope en la práctica.
- Agregaría más capas de abstracción en el backend para tener un código más limpio y alineado con principios SOLID: separaría handlers de la lógica de negocio, usaría inyección de dependencias para los servicios (NotificationService, MetricsClient, AgentDirectoryClient), y crearía interfaces explícitas para cada repositorio. Esto facilitaría hacer testing unitario, cambiar la implementación de la base de datos sin tocar los handlers, y mantener cada clase con una única responsabilidad.

## Notas finales

Prioricé que el manejo del token funcionara correctamente en cada petición entrante a la API, porque era el requisito más crítico para la seguridad. El resto de la funcionalidad (creación, listado, filtrado y reasignación) ya está completa y probada localmente.