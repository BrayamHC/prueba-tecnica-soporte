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
  const payload = {
    ticket_id: ticket.ticket_id,
    title: ticket.title,
    priority: ticket.priority,
    event: 'ticket.created',
    timestamp: new Date().toISOString()
  };

  await QueueClient.enqueue('ticket-created-queue', payload);

  Logger.info('ticket_created_enqueued', {
    ticket_id: ticket.ticket_id,
    priority: ticket.priority,
    queue: 'ticket-created-queue'
  });
};

module.exports = { enqueueTicketCreated };
