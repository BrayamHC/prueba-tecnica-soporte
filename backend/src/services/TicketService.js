const TicketRepository = require('../repository/TicketRepository');
const AppError = require('../exceptions/AppError');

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
    throw new Error('TODO: implement createTicket');
};

/**
 * TODO (enunciado 1.1): implement listTickets.
 * Delegates to TicketRepository.findTickets().
 */
const listTickets = async () => {
    throw new Error('TODO: implement listTickets');
};

module.exports = {
    createTicket,
    listTickets
};
