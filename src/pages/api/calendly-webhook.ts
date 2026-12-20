// POST /api/calendly-webhook — recibe el webhook de Calendly y crea un lead en el CRM de Odoo.
import type { APIRoute } from 'astro';
import {
  mapCalendlyInviteeToLead,
  verifyCalendlySignature,
  type CalendlyInviteePayload,
} from '../../lib/calendly';
import { createOdooLead, type OdooConfig } from '../../lib/odoo';

export const prerender = false;

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function getOdooConfig(): OdooConfig | null {
  const apiKey = process.env.ODOO_API_KEY;
  const user = process.env.ODOO_USER;
  if (!apiKey || !user) return null;
  return {
    url: process.env.ODOO_URL ?? 'https://the-brand-crew.odoo.com',
    db: process.env.ODOO_DB ?? 'the-brand-crew',
    user,
    apiKey,
  };
}

export const POST: APIRoute = async ({ request }) => {
  const rawBody = await request.text();
  const signingKey = process.env.CALENDLY_WEBHOOK_SIGNING_KEY;
  if (signingKey) {
    const signature = request.headers.get('calendly-webhook-signature');
    if (!verifyCalendlySignature(rawBody, signature, signingKey)) {
      return jsonResponse({ error: 'invalid_signature' }, 401);
    }
  }

  let event: { event?: string; payload?: CalendlyInviteePayload };
  try {
    event = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ error: 'invalid_json' }, 400);
  }

  // Solo invitee.created crea la tarjeta; cancelaciones/reagendamientos se ignoran.
  if (event.event !== 'invitee.created') {
    return jsonResponse({ ok: true, ignored: event.event ?? null });
  }

  const config = getOdooConfig();
  if (!config) {
    return jsonResponse({ error: 'odoo_not_configured' }, 500);
  }

  try {
    const lead = mapCalendlyInviteeToLead(event.payload ?? {});
    const id = await createOdooLead(config, lead);
    return jsonResponse({ ok: true, leadId: id });
  } catch (error) {
    console.error('[calendly-webhook] Odoo error:', error);
    return jsonResponse({ error: 'odoo_error' }, 500);
  }
};
