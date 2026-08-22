const Logger = require('../config/Logger');

const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*'
};

const success = (data) => ({
    statusCode: 200,
    headers,
    body: JSON.stringify({ success: true, data: data ?? {} })
});

const created = (data) => ({
    statusCode: 201,
    headers,
    body: JSON.stringify({ success: true, data: data ?? {} })
});

/**
 * Never leak err.stack or internal details in the response body.
 * Full error detail goes to the structured logger only (CloudWatch Logs).
 */
const failure = (err) => {
    const statusCode = err && err.statusCode ? err.statusCode : 500;
    const message = statusCode < 500 && err && err.message
        ? err.message
        : 'service unavailable';

    Logger.error('unhandled_error', {
        message: err && err.message,
        stack: err && err.stack
    });

    return {
        statusCode,
        headers,
        body: JSON.stringify({ success: false, error: message })
    };
};

module.exports = {
    success,
    created,
    failure
};
