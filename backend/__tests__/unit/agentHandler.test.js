jest.mock('../../src/repository/AgentRepository');

const AgentRepository = require('../../src/repository/AgentRepository');
const { handler } = require('../../src/handlers/agentHandler');
const AUTH_HEADERS = { Authorization: 'Bearer test-token' };

/**
 * Resolved example test — reference for mocking the repository layer and
 * asserting on the handler's HTTP-shaped response.
 */
describe('agentHandler', () => {
    const context = { awsRequestId: 'test-request-id', callbackWaitsForEmptyEventLoop: true };

    it('returns 200 with the list of agents', async () => {
        const agents = [{ agent_id: 1, full_name: 'Ana Torres', email: 'ana.torres@example.com', is_active: 1 }];
        AgentRepository.findAllAgents.mockResolvedValue(agents);

        const event = { httpMethod: 'GET', path: '/agents', headers: AUTH_HEADERS, };
        const result = await handler(event, context);

        expect(result.statusCode).toBe(200);
        const body = JSON.parse(result.body);
        expect(body.success).toBe(true);
        expect(body.data).toEqual(agents);
    });

    it('returns a controlled error response when the repository fails', async () => {
        AgentRepository.findAllAgents.mockRejectedValue(new Error('connection lost'));

        const event = { httpMethod: 'GET', path: '/agents', headers: AUTH_HEADERS, };
        const result = await handler(event, context);

        expect(result.statusCode).toBe(500);
        const body = JSON.parse(result.body);
        expect(body.success).toBe(false);
    });
});
