const { v4: uuidv4 } = require('uuid');

/**
 * Minimal structured JSON logger, modeled after the CloudWatch Logs pattern
 * used in production: every log line is a single JSON object so it can be
 * queried with CloudWatch Logs Insights (e.g. filter by requestId to
 * correlate logs across Lambdas for a single request).
 */
let currentRequestId = null;

const config = (event, context) => {
    currentRequestId = (context && context.awsRequestId) || uuidv4();
};

const emit = (level, eventName, payload = {}) => {
    const line = {
        level,
        event: eventName,
        requestId: currentRequestId,
        timestamp: new Date().toISOString(),
        ...payload
    };
    console.log(JSON.stringify(line));
};

const info = (eventName, payload) => emit('INFO', eventName, payload);
const warn = (eventName, payload) => emit('WARN', eventName, payload);
const error = (eventName, payload) => emit('ERROR', eventName, payload);

module.exports = {
    config,
    info,
    warn,
    error
};
