const TicketService = require('../services/TicketService');
const AssignmentService = require('../services/AssignmentService');
const ResponseManager = require('../utils/ResponseManager');
const Logger = require('../config/Logger');

/**
 * TODO (enunciado 1.1, 1.2): implement handler.
 * Mirror the shape of agentHandler.js (Logger.config, try/catch,
 * ResponseManager.success/created/failure). Route based on event.httpMethod
 * and event.resource / event.path:
 *
 *   - POST   /tickets              -> TicketService.createTicket(JSON.parse(event.body))
 *                                     respond with ResponseManager.created(ticket)
 *   - GET    /tickets               -> TicketService.listTickets()
 *                                     respond with ResponseManager.success(tickets)
 *   - PATCH  /tickets/{id}/assign   -> AssignmentService.reassignTicket(id, agentId)
 *                                     (id from event.pathParameters.id,
 *                                     agentId from JSON.parse(event.body).agentId)
 *                                     respond with ResponseManager.success(result)
 *
 * Any thrown AppError (or unexpected error) should be caught and passed to
 * ResponseManager.failure — do not let raw errors escape the handler.
 */
const handler = async (event, context) => {
    Logger.config(event, context);
    context.callbackWaitsForEmptyEventLoop = false;

    throw new Error('TODO: implement ticketHandler');
};

module.exports = { handler };
