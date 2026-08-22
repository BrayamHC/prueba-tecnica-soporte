const AppError = require('../../exceptions/AppError');
const Logger = require('../../config/Logger');

const MIN_DELAY_MS = 100;
const MAX_DELAY_MS = 400;
const FAILURE_RATE = 0.15;

const randomDelay = () => new Promise((resolve) => {
    const delay = MIN_DELAY_MS + Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS);
    setTimeout(resolve, delay);
});

/**
 * Simulates an unreliable third-party REST integration (comparable to a
 * real DMS/Salesforce/GDS call): variable latency and a random failure rate.
 * Callers must treat failures as expected and translate them into a
 * controlled AppError, never let them bubble up as a raw 500.
 *
 * @param {number} agentId
 * @returns {Promise<boolean>} whether the agent exists in the external directory
 */
const verifyAgentExists = async (agentId) => {
    await randomDelay();

    if (Math.random() < FAILURE_RATE) {
        Logger.warn('agent_directory_unavailable', { agentId });
        throw AppError.serviceUnavailable('agent-directory unreachable');
    }

    return Number.isInteger(agentId) && agentId > 0;
};

module.exports = { verifyAgentExists };
