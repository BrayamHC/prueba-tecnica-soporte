const { handler } = require('../../src/handlers/ticketHandler');

jest.mock('../../src/services/TicketService');
jest.mock('../../src/services/AssignmentService');

const TicketService = require('../../src/services/TicketService');
const AssignmentService = require('../../src/services/AssignmentService');

describe('ticketHandler', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('module loads without throwing', () => {
    expect(typeof handler).toBe('function');
  });

  it('creates a ticket and returns 201', async () => {
    const event = {
      httpMethod: 'POST',
      resource: '/tickets',
      body: JSON.stringify({ title: 'Test ticket', description: 'Test', priority: 'high' })
    };

    TicketService.createTicket.mockResolvedValue({ ticket_id: 1, title: 'Test ticket', status: 'open' });

    const result = await handler(event, {});

    expect(result.statusCode).toBe(201);
    expect(TicketService.createTicket).toHaveBeenCalled();
  });

  it('rejects a ticket with a missing title', async () => {
    const event = {
      httpMethod: 'POST',
      resource: '/tickets',
      body: JSON.stringify({ description: 'Test', priority: 'high' })
    };

    const err = new Error('title is required');
    err.statusCode = 400;
    TicketService.createTicket.mockRejectedValue(err);

    const result = await handler(event, {});

    expect(result.statusCode).toBe(400);
  });

  it('lists all tickets', async () => {
    const event = { httpMethod: 'GET', resource: '/tickets' };

    TicketService.listTickets.mockResolvedValue([{ ticket_id: 1, title: 'Ticket 1' }]);

    const result = await handler(event, {});

    expect(result.statusCode).toBe(200);
    expect(TicketService.listTickets).toHaveBeenCalled();
  });

  it('returns a controlled error when the agent directory is unavailable', async () => {
    const event = {
      httpMethod: 'PATCH',
      resource: '/tickets/{id}/assign',
      pathParameters: { id: '1' },
      body: JSON.stringify({ agentId: 999 })
    };

    const err = new Error('agent-directory unreachable');
    err.statusCode = 503;
    AssignmentService.reassignTicket.mockRejectedValue(err);

    const result = await handler(event, {});

    expect(result.statusCode).toBe(503);
  });

  it('reassigns a ticket inside a transaction', async () => {
    const event = {
      httpMethod: 'PATCH',
      resource: '/tickets/{id}/assign',
      pathParameters: { id: '1' },
      body: JSON.stringify({ agentId: 2 })
    };

    AssignmentService.reassignTicket.mockResolvedValue({ ticket_id: 1, agent_id: 2 });

    const result = await handler(event, {});

    expect(result.statusCode).toBe(200);
    expect(AssignmentService.reassignTicket).toHaveBeenCalledWith(1, 2);
  });
});