const AgentRepository = require('../repository/AgentRepository');

/**
 * Resolved example — trivial pass-through, reference for the Service layer.
 */
const listAgents = () => AgentRepository.findAllAgents();

module.exports = { listAgents };
