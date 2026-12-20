// calendly.ts — helpers para el webhook de Calendly (firma + mapeo a lead de Odoo).
import { createHmac, timingSafeEqual } from 'node:crypto';

export interface CalendlyQuestionAnswer {
  question?: string;
  answer?: string;
}

export interface CalendlyInviteePayload {
  name?: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  timezone?: string;
  /** En el webhook suele ser la URL del scheduled_event; algunos payloads traen objeto. */
  event?: string | { name?: string; start_time?: string; end_time?: string };
  scheduled_event?: { name?: string; start_time?: string; end_time?: string };
  questions_and_answers?: CalendlyQuestionAnswer[];
  [key: string]: unknown;
}

export interface OdooLeadInput {
  name: string;
  contact_name?: string;
  email_from?: string;
  phone?: string;
  description: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Verifica la firma de Calendly.
 * Header esperado: `t=<unix>,v1=<hmac-sha256 hex>`.
 * El HMAC se calcula sobre `${t}.${rawBody}` con la signing key del webhook.
 */
export function verifyCalendlySignature(
  rawBody: string,
  header: string | null,
  signingKey: string
): boolean {
  if (!header || !signingKey) return false;

  const parts: Record<string, string> = {};
  for (const piece of header.split(',')) {
    const eq = piece.indexOf('=');
    if (eq <= 0) continue;
    parts[piece.slice(0, eq).trim()] = piece.slice(eq + 1).trim();
  }

  const timestamp = parts.t;
  const signature = parts.v1;
  if (!timestamp || !signature) return false;

  const expected = createHmac('sha256', signingKey)
    .update(`${timestamp}.${rawBody}`)
    .digest('hex');

  const actualBuf = Buffer.from(signature, 'hex');
  const expectedBuf = Buffer.from(expected, 'hex');
  if (actualBuf.length !== expectedBuf.length) return false;

  return timingSafeEqual(actualBuf, expectedBuf);
}

function findPhone(payload: CalendlyInviteePayload): string | undefined {
  const qas = payload.questions_and_answers ?? [];
  const answer = qas.find((qa) => /phone|tel[eé]fono|whatsapp|celular|m[oó]vil/i.test(qa.question ?? ''))?.answer;
  const phone = answer?.trim();
  return phone || undefined;
}

/**
 * Convierte el payload `invitee.created` de Calendly en los campos de un `crm.lead` de Odoo.
 */
export function mapCalendlyInviteeToLead(payload: CalendlyInviteePayload): OdooLeadInput {
  const names = [payload.first_name, payload.last_name].filter(Boolean).join(' ').trim();
  const fullName = (payload.name ?? '').trim() || names || 'Sin nombre';
  const email = payload.email?.trim() || undefined;
  const phone = findPhone(payload);

  const eventObj = typeof payload.event === 'object' && payload.event !== null ? payload.event : undefined;
  const eventName = payload.scheduled_event?.name ?? eventObj?.name;
  const startTime = payload.scheduled_event?.start_time ?? eventObj?.start_time;
  const eventUri = typeof payload.event === 'string' ? payload.event : undefined;

  const descriptionParts: string[] = ['<p>Llamada agendada por Calendly.</p>'];
  if (eventName) descriptionParts.push(`<p><b>Evento:</b> ${escapeHtml(eventName)}</p>`);
  if (startTime) descriptionParts.push(`<p><b>Fecha:</b> ${escapeHtml(startTime)}</p>`);
  if (email) descriptionParts.push(`<p><b>Email:</b> ${escapeHtml(email)}</p>`);
  if (phone) descriptionParts.push(`<p><b>Teléfono:</b> ${escapeHtml(phone)}</p>`);
  if (payload.timezone) descriptionParts.push(`<p><b>Zona horaria:</b> ${escapeHtml(payload.timezone)}</p>`);

  const qas = payload.questions_and_answers ?? [];
  if (qas.length > 0) {
    const items = qas
      .map((qa) => `<li>${escapeHtml(qa.question ?? '')}: ${escapeHtml(qa.answer ?? '')}</li>`)
      .join('');
    descriptionParts.push(`<p><b>Respuestas:</b></p><ul>${items}</ul>`);
  }
  if (eventUri) descriptionParts.push(`<p><b>Calendly:</b> ${escapeHtml(eventUri)}</p>`);

  return {
    name: `Llamada agendada — ${fullName}`,
    contact_name: fullName,
    ...(email ? { email_from: email } : {}),
    ...(phone ? { phone } : {}),
    description: descriptionParts.join(''),
  };
}
