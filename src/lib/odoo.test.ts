import { afterEach, describe, expect, it, vi } from 'vitest';
import { createOdooLead } from './odoo';

const config = {
  url: 'https://example.odoo.com',
  db: 'example',
  user: 'user@example.com',
  apiKey: 'secret',
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('createOdooLead', () => {
  it('authenticates and creates a crm.lead via JSON-RPC', async () => {
    const calls: Array<{ url: string; body: { params: { service: string; method: string; args: unknown[] } } }> = [];
    const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body));
      calls.push({ url: String(url), body });
      const result = body.params.method === 'authenticate' ? 7 : 123;
      return new Response(JSON.stringify({ jsonrpc: '2.0', id: 1, result }), { status: 200 });
    });
    vi.stubGlobal('fetch', fetchMock);

    const id = await createOdooLead(config, {
      name: 'Llamada agendada — Ana',
      contact_name: 'Ana',
      email_from: 'ana@example.com',
      description: '<p>Llamada agendada por Calendly.</p>',
    });

    expect(id).toBe(123);
    expect(calls).toHaveLength(2);
    expect(calls[0].url).toBe('https://example.odoo.com/jsonrpc');
    expect(calls[0].body.params).toMatchObject({
      service: 'common',
      method: 'authenticate',
      args: ['example', 'user@example.com', 'secret', {}],
    });
    expect(calls[1].body.params).toMatchObject({
      service: 'object',
      method: 'execute_kw',
      args: ['example', 7, 'secret', 'crm.lead', 'create', [expect.objectContaining({ contact_name: 'Ana' })]],
    });
  });

  it('throws when authentication fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response(JSON.stringify({ jsonrpc: '2.0', id: 1, result: false }), { status: 200 }))
    );

    await expect(
      createOdooLead(config, { name: 'x', description: 'x' })
    ).rejects.toThrow('Odoo authentication failed');
  });
});
