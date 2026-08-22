const Logger = require('../config/Logger');

/**
 * Mock queue client that simulates publishing to an AWS SQS queue.
 * In production this would be an AWS.SQS().sendMessage(...) call.
 */
const enqueue = async (queueName, message) => {
    Logger.info('queue_message_enqueued', { queueName, message });
    return { messageId: `mock-${Date.now()}` };
};

module.exports = { enqueue };
