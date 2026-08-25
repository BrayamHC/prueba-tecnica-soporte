-- Schema for the support-ticket exercise (MySQL/MariaDB 5.7+ compatible)

CREATE TABLE IF NOT EXISTS agents (
    agent_id     INT AUTO_INCREMENT PRIMARY KEY,
    full_name    VARCHAR(120) NOT NULL,
    email        VARCHAR(160) NOT NULL UNIQUE,
    is_active    TINYINT(1) NOT NULL DEFAULT 1,
    created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS tickets (
    ticket_id    INT AUTO_INCREMENT PRIMARY KEY,
    title        VARCHAR(160) NOT NULL,
    description  TEXT NOT NULL,
    priority     ENUM('low', 'medium', 'high') NOT NULL DEFAULT 'medium',
    status       ENUM('open', 'in_progress', 'closed') NOT NULL DEFAULT 'open',
    agent_id     INT NULL,
    created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_tickets_agent FOREIGN KEY (agent_id) REFERENCES agents(agent_id)
);

CREATE TABLE IF NOT EXISTS ticket_status_history (
    history_id     INT AUTO_INCREMENT PRIMARY KEY,
    ticket_id      INT NOT NULL,
    previous_status VARCHAR(20) NULL,
    new_status     VARCHAR(20) NOT NULL,
    agent_id       INT NULL,
    changed_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_history_ticket FOREIGN KEY (ticket_id) REFERENCES tickets(ticket_id),
    CONSTRAINT fk_history_agent FOREIGN KEY (agent_id) REFERENCES agents(agent_id)
);

CREATE INDEX idx_tickets_status ON tickets(status);
CREATE INDEX idx_tickets_priority ON tickets(priority);
CREATE INDEX idx_tickets_agent ON tickets(agent_id);
CREATE INDEX idx_history_ticket ON ticket_status_history(ticket_id);

DELIMITER //

DROP PROCEDURE IF EXISTS create_ticket //
CREATE PROCEDURE create_ticket (
    IN p_title VARCHAR(160),
    IN p_description TEXT,
    IN p_priority VARCHAR(10),
    IN p_agent_id INT
)
BEGIN
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        RESIGNAL;
    END;

    START TRANSACTION;

    INSERT INTO tickets (title, description, priority, status, agent_id)
    VALUES (p_title, p_description, p_priority, 'open', p_agent_id);

    INSERT INTO ticket_status_history (ticket_id, previous_status, new_status, agent_id)
    VALUES (LAST_INSERT_ID(), NULL, 'open', p_agent_id);

    COMMIT;

    SELECT LAST_INSERT_ID() AS ticket_id;
END //

DROP PROCEDURE IF EXISTS reassign_ticket //
CREATE PROCEDURE reassign_ticket (
    IN p_ticket_id INT,
    IN p_new_agent_id INT
)
BEGIN
    DECLARE v_current_status VARCHAR(20);

    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        RESIGNAL;
    END;

    START TRANSACTION;

    SELECT status INTO v_current_status
    FROM tickets
    WHERE ticket_id = p_ticket_id
    FOR UPDATE;

    UPDATE tickets
    SET agent_id = p_new_agent_id,
        updated_at = CURRENT_TIMESTAMP
    WHERE ticket_id = p_ticket_id;

    INSERT INTO ticket_status_history (ticket_id, previous_status, new_status, agent_id)
    VALUES (p_ticket_id, v_current_status, v_current_status, p_new_agent_id);

    COMMIT;

    SELECT p_ticket_id AS ticket_id, p_new_agent_id AS agent_id;
END //

DELIMITER ;