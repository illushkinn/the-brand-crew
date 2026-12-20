import { describe, expect, it } from 'vitest';
import { createHmac } from 'node:crypto';
import { mapCalendlyInviteeToLead, verifyCalendlySignature } from './calendly';

describe('verifyCalendlySignature', () => {
  const key = 'super-secret-key';
  const body = '{"event":"invitee.created"}';
  const t = '1700000000';

  function headerFor(signature: string): string {
    return `t=${t},v1=${signature}`;
  }

  it('accepts a valid signature', () => {
    const sig = createHmac('sha256', key).update(`${t}.${body}`).digest('hex');
    expect(verifyCalendlySignature(body, headerFor(sig), key)).toBe(true);
  });

  it('rejects a bad signature, missing header or empty key', () => {
    const bad = 'a'.repeat(64);
    expect(verifyCalendlySignature(body, headerFor(bad), key)).toBe(false);
    expect(verifyCalendlySignature(body, null, key)).toBe(false);
    expect(verifyCalendlySignature(body, headerFor(bad), '')).toBe(false);
  });
});

describe('mapCalendlyInviteeToLead', () => {
  it('maps identity, phone question and answers into an Odoo lead', () => {
    const lead = mapCalendlyInviteeToLead({
      name: 'Ana Pérez',
      email: 'ana@example.com',
      timezone: 'America/Argentina/Buenos_Aires',
      event: 'https://api.calendly.com/scheduled_events/abc',
      questions_and_answers: [
        { question: '¿De qué es tu negocio?', answer: 'Indumentaria' },
        { question: 'Teléfono / WhatsApp', answer: '+54 9 11 5555-5555' },
      ],
    });

    expect(lead.name).toBe('Llamada agendada — Ana Pérez');
    expect(lead.contact_name).toBe('Ana Pérez');
    expect(lead.email_from).toBe('ana@example.com');
    expect(lead.phone).toBe('+54 9 11 5555-5555');
    expect(lead.description).toContain('Indumentaria');
    expect(lead.description).toContain('Calendly');
  });

  it('falls back to first + last name and escapes HTML in answers', () => {
    const lead = mapCalendlyInviteeToLead({
      first_name: 'Juan',
      last_name: 'Gómez',
      questions_and_answers: [{ question: 'Negocio', answer: '<script>alert(1)</script>' }],
    });

    expect(lead.contact_name).toBe('Juan Gómez');
    expect(lead.email_from).toBeUndefined();
    expect(lead.description).not.toContain('<script>');
    expect(lead.description).toContain('&lt;script&gt;');
  });
});
