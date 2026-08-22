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
    throw new Error('TODO: implement createTicket');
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
const findTickets = async () => {
    throw new Error('TODO: implement findTickets');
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
    throw new Error('TODO: implement reassignTicketTx');
};

module.exports = {
    createTicket,
    findTickets,
    reassignTicketTx
};
