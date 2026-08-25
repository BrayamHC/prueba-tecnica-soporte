const AgentService = require('../services/AgentService');
const ResponseManager = require('../utils/ResponseManager');
const Logger = require('../config/Logger');
const { validateAuth } = require('../middleware/AuthMiddleware');
/**
 * Resolved example handler — use this as the reference for how to wire a
 * handler to a service and respond via ResponseManager. Candidates should
 * mirror this shape in ticketHandler.js.
 */
const handler = async (event, context) => {
    Logger.config(event, context);
    context.callbackWaitsForEmptyEventLoop = false;

    try {
        validateAuth(event);
    } catch (err) {
        return ResponseManager.failure(err);
    }

    Logger.info('agent_handler_invoked', { path: event.path, method: event.httpMethod });

    try {
        const agents = await AgentService.listAgents();
        return ResponseManager.success(agents);
    } catch (err) {
        return ResponseManager.failure(err);
    }
};

module.exports = { handler };
