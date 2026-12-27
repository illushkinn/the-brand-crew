// whatsapp.ts — link de contacto único para todo el sitio
import type { Lang } from '../i18n/ui';
import { WHATSAPP_NUMBER } from './constants';

export const MESSAGES: Record<Lang, string> = {
  es: 'Hola, vi su sitio y quiero saber más sobre sus servicios.',
};

export const MESSAGES_CONFETTI: Record<Lang, string> = {
  es: '🎉 Hola, vi su sitio y quiero saber más sobre sus servicios.',
};

export function getWhatsAppLink(lang: Lang = 'es', message?: string): string {
  const text = message ?? MESSAGES[lang];
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}