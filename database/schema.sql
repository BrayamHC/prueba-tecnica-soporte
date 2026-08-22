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

-- Indexes for the agents join (part 1.1) and for the optional filters you
-- can add to GET /tickets if you resolve the bonus filtering exercise (2.3)
CREATE INDEX idx_tickets_status ON tickets(status);
CREATE INDEX idx_tickets_priority ON tickets(priority);
CREATE INDEX idx_tickets_agent ON tickets(agent_id);
CREATE INDEX idx_history_ticket ON ticket_status_history(ticket_id);

DELIMITER //

-- Resolved example: reference for SQL style, parameter naming and error handling.
DROP PROCEDURE IF EXISTS create_ticket //
CREATE PROCEDURE create_ticket (
    IN p_title VARCHAR(160),
    IN p_description TEXT,
    IN p_priority VARCHAR(10)
)
BEGIN
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        RESIGNAL;
    END;

    START TRANSACTION;

    INSERT INTO tickets (title, description, priority, status)
    VALUES (p_title, p_description, p_priority, 'open');

    INSERT INTO ticket_status_history (ticket_id, previous_status, new_status)
    VALUES (LAST_INSERT_ID(), NULL, 'open');

    COMMIT;

    SELECT LAST_INSERT_ID() AS ticket_id;
END //

-- TODO (part 3.1): implement reassign_ticket.
-- Requirements:
--   - Parameters: p_ticket_id INT, p_new_agent_id INT
--   - Update tickets.agent_id and tickets.updated_at
--   - Insert a row into ticket_status_history capturing previous/new status
--     (status itself does not change on reassignment, but you still need to
--     record the agent change — decide how you represent that and justify it
--     in ENTREGA.md)
--   - Wrap everything in a transaction with rollback on error, following the
--     same style as create_ticket above.
--
-- DROP PROCEDURE IF EXISTS reassign_ticket //
-- CREATE PROCEDURE reassign_ticket (
--     IN p_ticket_id INT,
--     IN p_new_agent_id INT
-- )
-- BEGIN
--     -- your implementation here
-- END //

DELIMITER ;
