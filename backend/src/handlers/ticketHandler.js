const TicketService = require('../services/TicketService');
const AssignmentService = require('../services/AssignmentService');
const ResponseManager = require('../utils/ResponseManager');
const Logger = require('../config/Logger');
const { validateAuth } = require('../middleware/AuthMiddleware');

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

  try {
    validateAuth(event);
  } catch (err) {
    return ResponseManager.failure(err);
  }

  Logger.info('ticket_handler_invoked', { path: event.path, method: event.httpMethod });

  try {
    const { httpMethod, resource } = event;

    if (httpMethod === 'POST' && resource === '/tickets') {
      const payload = JSON.parse(event.body || '{}');
      const ticket = await TicketService.createTicket(payload);
      return ResponseManager.created(ticket);
    }

    if (httpMethod === 'GET' && resource === '/tickets') {
      const filters = event.queryStringParameters || {};
      if (filters.agentId) filters.agentId = Number(filters.agentId);
      const tickets = await TicketService.listTickets(filters);
      return ResponseManager.success(tickets);
    }

    if (httpMethod === 'PATCH' && resource === '/tickets/{id}/assign') {
      const ticketId = Number(event.pathParameters.id);
      const { agentId } = JSON.parse(event.body || '{}');
      const result = await AssignmentService.reassignTicket(ticketId, agentId);
      return ResponseManager.success(result);
    }

    return ResponseManager.failure({ statusCode: 404, message: 'route not found' });
  } catch (err) {
    return ResponseManager.failure(err);
  }
};

module.exports = { handler };
