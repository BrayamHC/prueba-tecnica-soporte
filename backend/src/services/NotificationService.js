const QueueClient = require('../utils/QueueClient');
const Logger = require('../config/Logger');

/**
 * TODO (enunciado 1.3, bonus): implement enqueueTicketCreated.
 * Should:
 *   - Call QueueClient.enqueue('ticket-created-queue', <payload>) to
 *     simulate publishing to SQS.
 *   - Log the event via Logger.info(...) in structured JSON, including at
 *     least the ticket id and priority — this is the pattern used to
 *     correlate logs in CloudWatch Logs Insights.
 *
 * @param {{ ticket_id: number, title: string, priority: string }} ticket
 */
const enqueueTicketCreated = async (ticket) => {
    throw new Error('TODO: implement enqueueTicketCreated');
};

module.exports = { enqueueTicketCreated };
