import apiClient from './apiClient';

/**
 * TODO (enunciado 2.1): implement createTicket.
 * POST /tickets with { title, description, priority, agentId }.
 * Return res.data.data (the created ticket), following the pattern in
 * agentService.js.
 *
 * @param {{ title: string, description: string, priority: string, agentId: number }} payload
 */
export const createTicket = (payload) => {
  throw new Error('TODO: implement createTicket');
};

/**
 * TODO (enunciado 2.2): implement getTickets.
 * GET /tickets, returns res.data.data (the list of tickets).
 */
export const getTickets = () => {
  throw new Error('TODO: implement getTickets');
};

/**
 * Bonus (enunciado 2.3): implement reassignTicket.
 * PATCH /tickets/{ticketId}/assign with { agentId }.
 *
 * @param {number} ticketId
 * @param {number} agentId
 */
export const reassignTicket = (ticketId, agentId) => {
  throw new Error('TODO: implement reassignTicket');
};
