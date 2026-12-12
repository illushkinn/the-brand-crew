/**
 * Case study data for The Brand Crew
 * Centralized data structure for case studies displayed in carousel
 */

import type { Lang } from '../i18n/ui';
import { useTranslations } from '../i18n/ui';

type ImageLogo = {
  kind: 'img';
  src: string;
  alt: string;
  class?: 'invert-dark' | 'dark-bg';
};

type LetterLogo = {
  kind: 'letter';
  letter: string;
};

export type CaseStudyLogo = ImageLogo | LetterLogo;

export interface CaseStudyMetric {
  value: string;
  label: string;
  rating?: boolean;
}

export interface CaseStudy {
  key: string;
  name: string;
  url?: string;
  logo: CaseStudyLogo;
  screenshot?: string;
  metrics: CaseStudyMetric[];
}

/**
 * Get case studies with translated metrics
 * @param lang - Current language
 * @returns Array of case studies with i18n-resolved metrics
 */
export function getCaseStudies(lang: Lang): CaseStudy[] {
  const t = useTranslations(lang);

  return [
    {
      key: 'luisito',
      name: 'Luisito Playa Grande',
      // El dominio propio (luisitoplayagrande.com) está caído (NXDOMAIN);
      // el sitio vive en el deployment de Vercel.
      url: 'https://luisito-playa-grande.vercel.app',
      logo: { kind: 'img', src: '/assets/logos/luisito.svg', alt: 'Logotipo de Luisito Playa Grande', class: 'invert-dark' },
      screenshot: '/assets/Luisito.webp',
      metrics: [
        { value: t('caseStudies.luisitoMetric1Value'), label: t('caseStudies.luisitoMetric1Label') },
      ],
    },
    {
      key: 'apolonia',
      name: 'Apolonia',
      url: 'https://verduleria-apolonia-mar-del-plata.vercel.app',
      logo: { kind: 'img', src: '/assets/logos/apolonia.svg', alt: 'Logotipo de Apolonia' },
      screenshot: '/assets/Apolonia.webp',
      metrics: [
        { value: t('caseStudies.apoloniaMetric1Value'), label: t('caseStudies.apoloniaMetric1Label') },
        { value: t('caseStudies.apoloniaMetric2Value'), label: t('caseStudies.apoloniaMetric2Label') },
      ],
    },
    {
      key: 'hoco',
      name: 'Hoco - Accesorios Premium',
      url: 'https://hococatalog.vercel.app',
      logo: { kind: 'letter', letter: 'H' },
      screenshot: '/assets/Hoco.webp',
      metrics: [
        { value: t('caseStudies.hocoMetric1Value'), label: t('caseStudies.hocoMetric1Label') },
        { value: t('caseStudies.hocoMetric2Value'), label: t('caseStudies.hocoMetric2Label') },
        { value: t('caseStudies.hocoMetric3Value'), label: t('caseStudies.hocoMetric3Label') },
      ],
    },
    {
      key: 'escolta',
      name: 'Escolta Miami',
      url: 'https://escoltamiami.com',
      logo: { kind: 'img', src: '/assets/logos/escolta-miami.png', alt: 'Logotipo de Escolta Miami', class: 'dark-bg' },
      screenshot: '/assets/Escolta.jpg',
      metrics: [
        { value: t('caseStudies.escoltaMetric1Value'), label: t('caseStudies.escoltaMetric1Label') },
        { value: t('caseStudies.escoltaMetric2Value'), label: t('caseStudies.escoltaMetric2Label') },
      ],
    },
    {
      key: 'pragma',
      name: 'Pragma',
      // Sin URL: el dominio histórico (pragma.com.ar) ya no resuelve (NXDOMAIN).
      logo: { kind: 'img', src: '/assets/logos/pragma.webp', alt: 'Logotipo de Pragma', class: 'dark-bg' },
      screenshot: '/assets/Pragma.webp',
      metrics: [
        { value: t('caseStudies.pragmaMetric1Value'), label: t('caseStudies.pragmaMetric1Label') },
        { value: t('caseStudies.pragmaMetric2Value'), label: t('caseStudies.pragmaMetric2Label') },
      ],
    },
    {
      key: 'mt-proyecto',
      name: 'MT Proyecto Tecnológico',
      logo: { kind: 'letter', letter: 'MT' },
      screenshot: '/assets/mt-proyecto.webp',
      metrics: [
        { value: t('caseStudies.mtMetric1Value'), label: t('caseStudies.mtMetric1Label') },
      ],
    },
  ];
}
