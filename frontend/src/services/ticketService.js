import apiClient from './apiClient';

/**
 * TODO (enunciado 2.1): implement createTicket.
 * POST /tickets with { title, description, priority, agentId }.
 * Return res.data.data (the created ticket), following the pattern in
 * agentService.js.
 *
 * @param {{ title: string, description: string, priority: string, agentId: number }} payload
 */
export const createTicket = (payload) => apiClient
  .post('/tickets', {
    title: payload.title,
    description: payload.description,
    priority: payload.priority,
    agentId: payload.agentId
  })
  .then((res) => res.data.data);

/**
 * TODO (enunciado 2.2): implement getTickets.
 * GET /tickets, returns res.data.data (the list of tickets).
 */
export const getTickets = (params = {}) => {
  const queryParams = {};
  if (params.status) queryParams.status = params.status;
  if (params.priority) queryParams.priority = params.priority;
  if (params.agentId) queryParams.agentId = params.agentId;

  return apiClient.get('/tickets', { params: queryParams })
    .then((res) => res.data.data);
};

/**
 * Bonus (enunciado 2.3): implement reassignTicket.
 * PATCH /tickets/{ticketId}/assign with { agentId }.
 *
 * @param {number} ticketId
 * @param {number} agentId
 */
export const reassignTicket = (ticketId, agentId) => apiClient
  .patch(`/tickets/${ticketId}/assign`, { agentId })
  .then((res) => res.data.data);
