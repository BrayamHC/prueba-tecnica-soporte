const { executeQuery, executeProcedure } = require('../utils/DatabaseUtility');

/**
 * TODO (enunciado 1.1): implement createTicket.
 * Should call the `create_ticket` stored procedure (see database/schema.sql)
 * via executeProcedure('create_ticket', [title, description, priority]) and
 * return the created ticket_id.
 *
 * @param {{ title: string, description: string, priority: string }} data
 * @returns {Promise<number>} the new ticket_id
 */
const createTicket = async (data) => {
    const { title, description, priority, agentId } = data;
    const result = await executeProcedure('create_ticket', [title, description, priority, agentId]);
    return result[0][0].ticket_id;
};

/**
 * TODO (enunciado 1.1): implement findTickets.
 * Should build a parametrized query (no string concatenation of user input)
 * joining `tickets` with `agents`, returning all tickets ordered by
 * created_at descending. No filters for now (see enunciado 2.3 bonus if you
 * want to add them later).
 *
 * @returns {Promise<Array<object>>}
 */
const findTickets = async (filters = {}) => {
    const { status, priority, agentId } = filters;

    let query = `
        SELECT
            t.ticket_id,
            t.title,
            t.description,
            t.priority,
            t.status,
            t.agent_id,
            a.full_name AS agent_name,
            t.created_at,
            t.updated_at
        FROM tickets t
        LEFT JOIN agents a ON a.agent_id = t.agent_id
        WHERE 1=1
    `;

    const params = [];

    if (status) {
        query += ` AND t.status = ?`;
        params.push(status);
    }

    if (priority) {
        query += ` AND t.priority = ?`;
        params.push(priority);
    }

    if (agentId) {
        query += ` AND t.agent_id = ?`;
        params.push(agentId);
    }

    query += ` ORDER BY t.created_at DESC`;

    return executeQuery(query, params);
};

/**
 * TODO (enunciado 1.2): implement reassignTicketTx.
 * Meant to be invoked inside DatabaseUtility.withTransaction — receives the
 * transactional `runner` (see DatabaseUtility.js) instead of using the pool
 * directly, and should call the `reassign_ticket` stored procedure via
 * runner.executeProcedure('reassign_ticket', [ticketId, agentId]).
 *
 * @param {{ executeQuery: Function, executeProcedure: Function }} runner
 * @param {number} ticketId
 * @param {number} agentId
 */
const reassignTicketTx = async (runner, ticketId, agentId) => {
    const result = await runner.executeProcedure('reassign_ticket', [ticketId, agentId]);
    return result[0][0];
};


const ticketExists = async (ticketId) => {
    const rows = await executeQuery(
        'SELECT ticket_id FROM tickets WHERE ticket_id = ? LIMIT 1',
        [ticketId]
    );
    return rows.length > 0;
};

module.exports = {
    createTicket,
    findTickets,
    reassignTicketTx,
    ticketExists
};
