import apiClient from './apiClient';

/**
 * Resolved example — reference for the service-layer pattern to follow in
 * ticketService.js.
 */
export const getAgents = () => apiClient.get('/agents').then((res) => res.data.data);
