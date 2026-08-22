-- Synthetic seed data for local development and manual testing.

INSERT INTO agents (full_name, email, is_active) VALUES
    ('Ana Torres', 'ana.torres@example.com', 1),
    ('Luis Ramirez', 'luis.ramirez@example.com', 1),
    ('Maria Gomez', 'maria.gomez@example.com', 1),
    ('Carlos Diaz', 'carlos.diaz@example.com', 0);

INSERT INTO tickets (title, description, priority, status, agent_id) VALUES
    ('No puedo iniciar sesion', 'El usuario reporta error 401 al iniciar sesion desde la app movil.', 'high', 'open', 1),
    ('Solicitud de reembolso', 'Cliente solicita reembolso de su ultima compra.', 'medium', 'in_progress', 2),
    ('Actualizar datos de contacto', 'El cliente quiere actualizar su telefono de contacto.', 'low', 'closed', 3),
    ('Error al generar reporte', 'El reporte mensual no se genera correctamente.', 'high', 'open', NULL);

INSERT INTO ticket_status_history (ticket_id, previous_status, new_status, agent_id) VALUES
    (1, NULL, 'open', 1),
    (2, NULL, 'open', 2),
    (2, 'open', 'in_progress', 2),
    (3, NULL, 'open', 3),
    (3, 'open', 'in_progress', 3),
    (3, 'in_progress', 'closed', 3),
    (4, NULL, 'open', NULL);
