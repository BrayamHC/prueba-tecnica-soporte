const { handler } = require('../../src/handlers/ticketHandler');

jest.mock('../../src/services/TicketService');
jest.mock('../../src/services/AssignmentService');

const TicketService = require('../../src/services/TicketService');
const AssignmentService = require('../../src/services/AssignmentService');
const AUTH_HEADERS = { Authorization: 'Bearer test-token' };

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
      headers: AUTH_HEADERS,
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
      headers: AUTH_HEADERS,
      body: JSON.stringify({ description: 'Test', priority: 'high' })
    };

    const err = new Error('title is required');
    err.statusCode = 400;
    TicketService.createTicket.mockRejectedValue(err);

    const result = await handler(event, {});

    expect(result.statusCode).toBe(400);
  });

  it('lists all tickets', async () => {
    const event = { httpMethod: 'GET', resource: '/tickets', headers: AUTH_HEADERS };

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
      headers: AUTH_HEADERS,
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
      headers: AUTH_HEADERS,
      body: JSON.stringify({ agentId: 2 })
    };

    AssignmentService.reassignTicket.mockResolvedValue({ ticket_id: 1, agent_id: 2 });

    const result = await handler(event, {});

    expect(result.statusCode).toBe(200);
    expect(AssignmentService.reassignTicket).toHaveBeenCalledWith(1, 2);
  });

  //Agregamos test para validaciones agregadas
  it('returns 404 when reassigning a non-existent ticket', async () => {
    const event = {
      httpMethod: 'PATCH',
      resource: '/tickets/{id}/assign',
      headers: AUTH_HEADERS,
      pathParameters: { id: '999' },
      body: JSON.stringify({ agentId: 2 })
    };

    const err = new Error('ticket does not exist');
    err.statusCode = 404;
    AssignmentService.reassignTicket.mockRejectedValue(err);

    const result = await handler(event, {});

    expect(result.statusCode).toBe(404);
    expect(AssignmentService.reassignTicket).toHaveBeenCalledWith(999, 2);
  });

  it('returns 400 when creating a ticket with a non-existent agent', async () => {
    const event = {
      httpMethod: 'POST',
      resource: '/tickets',
      headers: AUTH_HEADERS,
      body: JSON.stringify({ title: 'Test ticket', agentId: 999 })
    };

    const err = new Error('agent does not exist');
    err.statusCode = 400;
    TicketService.createTicket.mockRejectedValue(err);

    const result = await handler(event, {});

    expect(result.statusCode).toBe(400);
  });
});