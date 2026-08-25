const TicketRepository = require('../repository/TicketRepository');
const AgentDirectoryClient = require('./external/AgentDirectoryClient');
const { withTransaction } = require('../utils/DatabaseUtility');
const MetricsClient = require('../utils/MetricsClient');
const AppError = require('../exceptions/AppError');

/**
 * TODO (enunciado 1.2): implement reassignTicket.
 * Steps:
 *   1. Call AgentDirectoryClient.verifyAgentExists(agentId). If it throws
 *      (simulated external outage), do NOT let that error reach the
 *      handler as a raw 500 — translate/rethrow as a controlled AppError
 *      (AgentDirectoryClient already throws AppError.serviceUnavailable,
 *      so this may just mean letting it propagate, but make sure
 *      ResponseManager.failure ends up producing a clean response).
 *      If it resolves false (agent does not exist), throw
 *      AppError.badRequest('agent does not exist').
 *   2. If verification passes, run the DB update + history insert inside
 *      DatabaseUtility.withTransaction, delegating the actual queries to
 *      TicketRepository.reassignTicketTx(runner, ticketId, agentId).
 *
 * Bonus (enunciado 1.3): when AgentDirectoryClient fails, call
 * MetricsClient.increment('AgentDirectoryFailures', { ticketId }) before
 * rethrowing.
 *
 * @param {number} ticketId
 * @param {number} agentId
 */
const reassignTicket = async (ticketId, agentId) => {
    const exists = await TicketRepository.ticketExists(ticketId);

    if (!exists) {
        throw AppError.notFound('ticket does not exist');
    }

    let agentExists;

    try {
        agentExists = await AgentDirectoryClient.verifyAgentExists(agentId);
    } catch (err) {
        await MetricsClient.increment('AgentDirectoryFailures', { ticketId });
        throw err;
    }

    if (!agentExists) {
        throw AppError.badRequest('agent does not exist');
    }

    return withTransaction((runner) => TicketRepository.reassignTicketTx(runner, ticketId, agentId));
};

module.exports = { reassignTicket };
