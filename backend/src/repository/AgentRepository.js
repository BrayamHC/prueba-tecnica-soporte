const { executeQuery } = require('../utils/DatabaseUtility');

/**
 * Resolved example — reference for repository style and DatabaseUtility usage.
 */
const findAllAgents = () => {
    const query = 'SELECT agent_id, full_name, email, is_active FROM agents WHERE is_active = 1 ORDER BY full_name;';
    return executeQuery(query);
};

module.exports = { findAllAgents };
