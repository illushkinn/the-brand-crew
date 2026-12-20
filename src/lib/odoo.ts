// odoo.ts — cliente mínimo de Odoo JSON-RPC para crear leads en el CRM.
import type { OdooLeadInput } from './calendly';

export interface OdooConfig {
  url: string;
  db: string;
  user: string;
  apiKey: string;
}

interface JsonRpcResponse {
  result?: unknown;
  error?: { message?: string; data?: { message?: string } };
}

async function odooCall(
  config: OdooConfig,
  service: 'common' | 'object',
  method: string,
  args: unknown[]
): Promise<unknown> {
  const endpoint = `${config.url.replace(/\/$/, '')}/jsonrpc`;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      method: 'call',
      params: { service, method, args },
      id: Math.floor(Math.random() * 1_000_000_000),
    }),
  });

  if (!response.ok) {
    throw new Error(`Odoo HTTP ${response.status}`);
  }

  const data = (await response.json()) as JsonRpcResponse;
  if (data.error) {
    throw new Error(data.error.data?.message ?? data.error.message ?? 'Odoo JSON-RPC error');
  }
  return data.result;
}

export async function authenticateOdoo(config: OdooConfig): Promise<number> {
  const uid = await odooCall(config, 'common', 'authenticate', [
    config.db,
    config.user,
    config.apiKey,
    {},
  ]);
  if (typeof uid !== 'number') {
    throw new Error('Odoo authentication failed');
  }
  return uid;
}

export async function createOdooLead(config: OdooConfig, lead: OdooLeadInput): Promise<number> {
  const uid = await authenticateOdoo(config);
  const id = await odooCall(config, 'object', 'execute_kw', [
    config.db,
    uid,
    config.apiKey,
    'crm.lead',
    'create',
    [lead],
  ]);
  const leadId = Number(id);
  if (!Number.isFinite(leadId)) {
    throw new Error('Odoo did not return a lead id');
  }
  return leadId;
}
