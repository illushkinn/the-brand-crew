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

export interface CaseStudyGalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface CaseStudy {
  key: string;
  slug: string;
  name: string;
  url?: string;
  /** Google Maps del negocio (opcional). */
  mapsUrl?: string;
  logo: CaseStudyLogo;
  screenshot?: string;
  /** How the cover screenshot fits its frame. Default 'cover'. Wide captures use 'contain' to avoid zoom-cropping. */
  shotFit?: 'cover' | 'contain';
  gallery?: CaseStudyGalleryImage[];
  /** Static per-client accent (oklch). Decorative only: bars/rings, never text. */
  accent: string;
  summary: string;
  build: string[];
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
      slug: 'luisito-playa-grande',
      accent: 'oklch(0.55 0.16 35)',
      summary: t('caseStudies.luisitoSummary'),
      build: [t('caseStudies.luisitoBuild1'), t('caseStudies.luisitoBuild2'), t('caseStudies.luisitoBuild3')],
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
      slug: 'apolonia',
      accent: 'oklch(0.55 0.15 150)',
      summary: t('caseStudies.apoloniaSummary'),
      build: [t('caseStudies.apoloniaBuild1'), t('caseStudies.apoloniaBuild2'), t('caseStudies.apoloniaBuild3')],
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
      slug: 'hoco',
      accent: 'oklch(0.52 0.14 285)',
      summary: t('caseStudies.hocoSummary'),
      build: [t('caseStudies.hocoBuild1'), t('caseStudies.hocoBuild2'), t('caseStudies.hocoBuild3')],
      name: 'Catálogo Hoco',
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
      slug: 'escolta-miami',
      accent: 'oklch(0.45 0.08 240)',
      summary: t('caseStudies.escoltaSummary'),
      build: [t('caseStudies.escoltaBuild1'), t('caseStudies.escoltaBuild2'), t('caseStudies.escoltaBuild3')],
      name: 'Escolta Miami',
      // Sin link público al sitio del cliente: la ficha interna se mantiene.
      logo: { kind: 'img', src: '/assets/logos/escolta-miami.png', alt: 'Logotipo de Escolta Miami', class: 'dark-bg' },
      screenshot: '/assets/Escolta.jpg',
      metrics: [
        { value: t('caseStudies.escoltaMetric1Value'), label: t('caseStudies.escoltaMetric1Label') },
        { value: t('caseStudies.escoltaMetric2Value'), label: t('caseStudies.escoltaMetric2Label') },
      ],
    },
    {
      key: 'pragma',
      slug: 'pragma',
      accent: 'oklch(0.52 0.10 190)',
      summary: t('caseStudies.pragmaSummary'),
      build: [t('caseStudies.pragmaBuild1'), t('caseStudies.pragmaBuild2'), t('caseStudies.pragmaBuild3')],
      name: 'Pragma',
      // El dominio histórico (pragma.com.ar) ya no resuelve (NXDOMAIN); el
      // sitio vive en el deployment de Vercel.
      url: 'https://pragma-gules.vercel.app',
      logo: { kind: 'img', src: '/assets/logos/pragma.webp', alt: 'Logotipo de Pragma', class: 'dark-bg' },
      screenshot: '/assets/Pragma.webp',
      metrics: [
        { value: t('caseStudies.pragmaMetric1Value'), label: t('caseStudies.pragmaMetric1Label') },
        { value: t('caseStudies.pragmaMetric2Value'), label: t('caseStudies.pragmaMetric2Label') },
      ],
    },
    {
      key: 'mt-proyecto',
      slug: 'mt-proyecto-tecnologico',
      accent: 'oklch(0.58 0.13 220)',
      summary: t('caseStudies.mtSummary'),
      build: [t('caseStudies.mtBuild1'), t('caseStudies.mtBuild2'), t('caseStudies.mtBuild3')],
      name: 'MT Proyecto Tecnológico',
      url: 'https://mt-proyecto-tecnologico.vercel.app/',
      mapsUrl: 'https://www.google.com/maps/place/MT+Proyecto+Tecnologico/@-38.0259092,-57.571874,17z/data=!3m1!4b1!4m6!3m5!1s0x9584df91d796371d:0x20850d7c2fc45938!8m2!3d-38.0259135!4d-57.5692991!16s%2Fg%2F11zxs7py5d?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
      logo: { kind: 'img', src: '/assets/mt/logo-mt.png', alt: 'Logotipo de MT Proyecto Tecnológico' },
      screenshot: '/assets/mt-proyecto.webp',
      shotFit: 'contain',
      gallery: [
        { src: '/assets/mt/01-hero.webp', alt: t('caseStudies.mtGallery1Alt'), caption: t('caseStudies.mtGallery1Caption') },
        { src: '/assets/mt/02-modelos.webp', alt: t('caseStudies.mtGallery2Alt'), caption: t('caseStudies.mtGallery2Caption') },
        { src: '/assets/mt/03-como-funciona.webp', alt: t('caseStudies.mtGallery3Alt'), caption: t('caseStudies.mtGallery3Caption') },
        { src: '/assets/mt/04-servicios.webp', alt: t('caseStudies.mtGallery4Alt'), caption: t('caseStudies.mtGallery4Caption') },
      ],
      metrics: [
        { value: t('caseStudies.mtMetric1Value'), label: t('caseStudies.mtMetric1Label') },
      ],
    },
    {
      key: 'ecopanda',
      slug: 'ecopanda-ba',
      accent: 'oklch(0.50 0.12 90)',
      summary: t('caseStudies.ecopandaSummary'),
      build: [t('caseStudies.ecopandaBuild1'), t('caseStudies.ecopandaBuild2'), t('caseStudies.ecopandaBuild3')],
      name: 'Ecopanda BA',
      url: 'https://ecopanda-productos-sustentables.vercel.app',
      logo: { kind: 'img', src: '/assets/logos/ecopanda-card.webp', alt: 'Logotipo de Ecopanda BA' },
      screenshot: '/assets/ecopanda.webp',
      metrics: [],
    },
  ];
}
