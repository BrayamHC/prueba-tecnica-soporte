const TicketRepository = require('../repository/TicketRepository');
const NotificationService = require('./NotificationService');
const AppError = require('../exceptions/AppError');
const AgentRepository = require('../repository/AgentRepository');

const VALID_PRIORITIES = ['low', 'medium', 'high'];

/**
 * TODO (enunciado 1.1): implement createTicket.
 * Validation rules:
 *   - title is required (non-empty string)
 *   - priority, if provided, must be one of VALID_PRIORITIES — throw
 *     AppError.badRequest(...) otherwise
 *
 * Bonus (enunciado 1.3): after the repository creates the ticket, call
 * NotificationService.enqueueTicketCreated(ticket) before returning
 * (require('./NotificationService') if you implement this).
 *
 * @param {{ title: string, description: string, priority?: string }} payload
 */
const createTicket = async (payload) => {
  const { title, description, priority, agentId } = payload || {};

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    throw AppError.badRequest('title is required');
  }

  if (priority !== undefined && !VALID_PRIORITIES.includes(priority)) {
    throw AppError.badRequest('priority must be one of: low, medium, high');
  }

  if (agentId !== undefined && agentId !== null) {
    const exists = await AgentRepository.agentExists(agentId);
    if (!exists) {
      throw AppError.badRequest('agent does not exist');
    }
  }

  const ticketId = await TicketRepository.createTicket({
    title: title.trim(),
    description: description || '',
    priority: priority || 'medium',
    agentId: agentId || null
  });

  const ticket = { ticket_id: ticketId, title, description, priority: priority || 'medium', status: 'open', agent_id: agentId || null };

  await NotificationService.enqueueTicketCreated(ticket);

  return ticket;
};

/**
 * TODO (enunciado 1.1): implement listTickets.
 * Delegates to TicketRepository.findTickets().
 */
const listTickets = async (filters = {}) => TicketRepository.findTickets(filters);

module.exports = {
  createTicket,
  listTickets
};
