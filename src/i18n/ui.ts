/**
 * i18n dictionary — Español Rioplatense
 * All site strings in one typed file. Components pull via `useTranslations(lang)`.
 */

export type Lang = 'es';

export const defaultLang: Lang = 'es';

/** Supported locale codes for HTML lang attribute */
export const localeMap: Record<Lang, string> = {
  es: 'es-AR',
};

/** hreflang codes */
export const hreflangMap: Record<Lang, string> = {
  es: 'es',
};

export const dictionaries = {
  es: {
    nav: {
      cases: 'Casos',
      pricing: 'Planes',
      faq: 'Preguntas',
      about: 'Nosotros',
      menu: 'Menú',
      close: 'Cerrar',
    },
    hero: {
      headline2: 'Páginas web',
      headline3: 'que garpan',
      sub: 'Para negocios que laburan.',
      cta: 'Agendar una llamada',
      tag: 'Diseño · Desarrollo · Branding'
    },
    caseStudies: {
      kicker: 'Casos.',
      seeCase: 'Ver caso',
      // Luisito
      luisitoTag: 'Rotisería · Mar del Plata',
      luisitoMetric1Value: 'Menú digital',
      luisitoMetric1Label: 'Pedidos online',
      // Hoco
      hocoTag: 'Mayorista · Buenos Aires',
      hocoMetric1Value: 'Catálogo online',
      hocoMetric1Label: 'Productos + precios',
      hocoMetric2Value: 'Mayorista',
      hocoMetric2Label: 'Accesorios',
      hocoMetric3Value: 'Envíos',
      hocoMetric3Label: 'A todo el país',
      // MT Proyecto Tecnológico
      'mt-proyectoTag': 'MT Proyecto Tecnológico · Mar del Plata',
      mtMetric1Value: '6 cuotas sin interés',
      mtMetric1Label: 'Todos los medios de pago',
      mtGallery1Alt: 'Captura de la portada de MT Proyecto Tecnológico',
      mtGallery1Caption: 'Inicio — iPhone en cuotas',
      mtGallery2Alt: 'Captura de la sección de modelos de MT',
      mtGallery2Caption: 'Modelos disponibles',
      mtGallery3Alt: 'Captura de la sección cómo funciona de MT',
      mtGallery3Caption: 'Cómo accedés a tu equipo',
      mtGallery4Alt: 'Captura de la sección de servicios de MT',
      mtGallery4Caption: 'Servicios y accesorios',
      // Ecopanda BA
      ecopandaTag: 'Ecopanda BA · Buenos Aires',
      viewSheet: 'Ver ficha',
      galleryTitle: 'Capturas del sitio',
      builtTitle: 'Qué construimos',
      resultsTitle: 'Señales del proyecto',
      visitSite: 'Visitar sitio',
      viewMap: 'Ver ubicación',
      nextProject: 'Siguiente proyecto',
      backToCases: 'Volver a casos',
      luisitoSummary: 'Rotisería de Playa Grande que necesitaba vender más allá del salón: menú digital claro y pedidos online desde el celular.',
      luisitoBuild1: 'Menú digital por categorías',
      luisitoBuild2: 'Pedidos online por WhatsApp',
      luisitoBuild3: 'Diseño mobile-first para clientes de paso',
      hocoSummary: 'Mayorista de accesorios de Buenos Aires que necesitaba mostrar catálogo y precios sin responder cada consulta a mano.',
      hocoBuild1: 'Catálogo mayorista con precios',
      hocoBuild2: 'Acceso claro para revendedores',
      hocoBuild3: 'Envíos a todo el país visibles desde el inicio',
      mtSummary: 'Tienda de tecnología de Mar del Plata:\niPhones con garantía, cuotas sin interés y envíos a todo el país.',
      mtBuild1: 'Sitio corporativo orientado a ventas',
      mtBuild2: 'Modelos, cuotas y envíos visibles',
      mtBuild3: 'Contacto directo por WhatsApp',
      ecopandaSummary: 'Ecopanda BA: reseller autorizado de Maraki Sustentable, en higiene personal y cosmética natural, con productos vistos en Instagram (cepillos de bamboo, hisopos compostables, Kima Heat Coffee) y canal por Instagram + WhatsApp.',
      ecopandaBuild1: 'Repo esqueleto en etapa 0',
      ecopandaBuild2: 'Canal de ventas por Instagram y WhatsApp',
      ecopandaBuild3: 'Catálogo pendiente (bloquea el V1 real)',
    },
    pricing: {
      title1: 'Planes',
      backToHome: '← Volver al inicio',
      // Kit 1 — Diseño web
      starterTitle: 'Kit 01',
      starterPrice: '390.000',
      starterTagline: 'Tu primera web, lista para recibir consultas.',
      // Lista canónica y acumulativa de features: cada plan muestra las 10,
      // y las bloqueadas se atenúan (ver lib/plans.ts, FEATURE_TIERS).
      pricingFeatures: [
        'Web (mobile-first) + dominio personalizado',
        'Identidad tipográfica',
        'Identidad verbal + SEO coherente',
        'Ficha de Google',
        'Branding completo + estrategia',
        'Brand Book + guía de marca',
        'Soporte 12 meses',
        'Web multi-sección',
        'SEO on-page',
        'Contenido de venta + 30 días de redes',
      ],
      featureLockedHint: 'Se desbloquea en {plan}',
      proTitle: 'Kit 02',
      proPrice: '790.000',
      proTagline: 'Identidad de marca completa, SEO avanzado y presencia digital.',
      metaTitle: 'Precios de web, marca y contenido | The Brand Crew',
      metaDescription: 'Precios claros desde $390.000: web, marca y contenido. Prototipo en 48 hs, 50% al aprobarlo y 50% a la entrega. Hosting del primer año y factura incluidos.',
      planCta: 'Anotame',
      planTapHint: 'Tocá para ver en detalle',
      planCtaMessage: 'Hola 👋, me interesa el plan {plan}.',
      planRefLabel: 'ref',
      planFootnote: 'Dominio + hosting 1° año + factura incluida.',
      planGrowthText: '¿Buscás acompañamiento mensual?',
      planGrowthLink: 'Socio de crecimiento desde $490.000/mes',
      // Kit 2 — Socio de crecimiento (antes "Growth Partner"; URL /pricing/growth-partner se mantiene por SEO)
      kit2Title: 'Socio de crecimiento<br>',
      growthTitle: 'Crecimiento mensual',
      growthPriceRange: '490.000–2.500.000',
      growthPriceFrom: 'Desde',
      growthPriceMin: '490.000',
      growthSub: 'Mejoras continuas + más conversiones, mes a mes',
      growthF1: 'Rediseño continuo',
      growthF2: 'Más visibilidad + hasta 8 creativos por semana',
      growthF3: 'Te manejamos las redes',
      growthF4: 'Reporte mensual de métricas',
      systemsBadge: 'Próximamente · enero 2027',
      systemsTitle: 'Sistemas',
      systemsSub: 'CRM, ERP y automatizaciones conectados a tu web y WhatsApp.',
      systemsF1: 'Todas tus consultas (web + WhatsApp) en un solo panel',
      systemsF2: 'Seguimiento de clientes y automatizaciones',
      systemsF3: 'ERP a medida cuando el negocio lo pide',
      systemsCta: 'Anotarme en la lista',
      systemsWaMessage: 'Hola, quiero anotarme en la lista de espera de Sistemas (CRM/ERP/automatizaciones).',
    },
    growthPartner: {
      label: 'Socio de crecimiento',
      title: 'Tu <span class="text-verde">socio de crecimiento</span>.',
      sub: 'Acompañamiento mes a mes para negocios que necesitan evolucionar. No es una web y listo: es un socio que trabaja con vos.',
      backLink: 'Volver al inicio',
      description: 'Socio de crecimiento mensual: mejoras continuas, más visibilidad y contenido para redes. Desde $490.000/mes.',
      metaTitle: 'Socio de crecimiento mensual desde $490.000 | The Brand Crew',
    },
    socios: {
      label: 'Kit socios',
      title: 'Dos planes. <span class="text-verde">Un precio claro.</span>',
      description: 'Planes de The Brand Crew para socios estratégicos: web, marca y contenido desde $390.000, con precios publicados y factura.',
      metaTitle: 'Kit de socios estratégicos | The Brand Crew',
      badge: 'Más elegido',
    },
    notFound: {
      message: 'Esta página no existe',
      backHome: 'Volver al inicio',
    },
    cookieBanner: {
      text: 'Cookies para mejorar tu experiencia.',
      privacyLink: 'Política de privacidad',
      accept: 'Entendido',
    },
    faq: {
      kicker: 'Preguntas frecuentes',
      title1: 'Antes de',
      title2: 'arrancar',
      q1: '¿Para qué quiero una web si ya tengo Instagram?',
      a1: 'Instagram es alquilado: si cambia el algoritmo o suspenden la cuenta, perdés todo. La web es tuya, aparece en Google y es un activo de venta que trabaja las 24 horas.',
      q2: '¿Por qué The Brand Crew y no un freelancer o Wix?',
      a2: 'Un freelancer trabaja solo; una plantilla de Wix se ve como miles de otras. En The Brand Crew tenés diseño, desarrollo y estrategia en un solo equipo, con acompañamiento después de la entrega.',
      q3: '¿Cuánto sale y cómo se paga?',
      a3: 'Desde $390.000 el Kit 01. Incluye dominio, hosting del primer año y factura. Se paga el 50% al aprobar el diseño y el 50% a la entrega.',
      q4: '¿Necesito tener logo, fotos y textos listos antes de empezar?',
      a4: 'No. Nosotros resolvemos la identidad tipográfica, los textos de venta y las imágenes base. Si ya tenés marca, la integramos; si no, la construimos con vos.',
      q5: '¿Cuánto tarda y qué necesito?',
      a5: 'Una web simple está online en 7 días. Solo necesitamos que nos cuentes qué vendés y a quién; el resto lo resolvemos nosotros.',
      q6: '¿Qué incluye el soporte?',
      a6: 'Kit 01 y Kit 02 incluyen 12 meses de soporte. Cubrimos ajustes, consultas y mantenimiento. Páginas nuevas o rediseños van en el plan mensual de Socio de crecimiento.',
      q7: '¿Qué pasa después de entregar la web?',
      a7: 'La web queda online y vos tenés el acceso. Si querés mejoras continuas, más visibilidad y contenido para redes, el Socio de crecimiento te acompaña mes a mes.',
      q8: '¿Quién es dueño de mi web y del contenido?',
      a8: 'Vos. La web, los textos y las imágenes son tuyos una vez entregada y pagada. Te damos los accesos y la propiedad total.',
      q9: '¿Trabajan solo en Mar del Plata o en toda Argentina?',
      a9: 'Trabajamos con negocios de toda Argentina. Las reuniones son por videollamada o presenciales en Mar del Plata si lo preferís.',
    },
    team: {
      title1: 'Nuestro',
      title2: 'equipo',
      since: 'Desde 2025',
      illyaRole: 'Founder & Developer',
      illyaBio: 'Desarrollo web, growth, estrategia.',
      illyaSkills: ['Frontend', 'UI/UX', 'Estrategia'],
      carlosRole: 'Co-fundador & Diseñador',
      carlosBio: 'Community management y dirección creativa.',
      carlosSkills: ['Diseño gráfico', 'Identidad', 'Contenido'],
    },
    cta: {
      title1: 'The Brand Crew',
      title2: '',
      schedule: 'Agendar una llamada',
    },
    footer: {
      privacy: 'Política de privacidad',
      terms: 'Términos y condiciones',
    },
    tech: {
      label: 'Método y herramientas de The Brand Crew',
    },
    scrollToTop: {
      label: 'Volver arriba',
    },
    privacy: {
      backHome: 'Volver al inicio',
      title: 'Política de privacidad',
      description: 'Política de privacidad de The Brand Crew: cómo recopilamos, usamos y protegemos tus datos personales, qué cookies usamos y cómo ejercer tus derechos.',
      updated: 'Última actualización: 1 de julio de 2026',
      h2_1: '1. Información que recopilamos',
      p1: 'Recopilamos la información que nos proporcionás directamente cuando nos contactás a través de nuestro sitio web, incluyendo tu nombre, dirección de correo electrónico y cualquier otra información que elijas brindarnos.',
      h2_2: '2. Cómo usamos tu información',
      p2: 'Usamos la información recopilada para:',
      li2_1: 'Responder a tus consultas y brindar atención al cliente',
      li2_2: 'Enviarte información sobre nuestros servicios',
      li2_3: 'Mejorar nuestro sitio web y servicios',
      h2_3: '3. Compartir información',
      p3: 'No vendemos, comercializamos ni transferimos tu información personal a terceros sin tu consentimiento, excepto cuando lo requiera la ley.',
      h2_4: '4. Seguridad de datos',
      p4: 'Implementamos medidas de seguridad adecuadas para proteger tu información personal. Sin embargo, ningún método de transmisión por internet es 100% seguro.',
      h2_5: '5. Cookies',
      p5: 'Usamos cookies y tecnologías similares de rastreo para analizar el tráfico y los patrones de uso del sitio. Podés controlar las cookies desde la configuración de tu navegador.',
      h2_6: '6. Tus derechos',
      p6: 'Tenés derecho a acceder, corregir o eliminar tu información personal. Para ejercer estos derechos, contactanos a',
      h2_7: '7. Cambios en esta política',
      p7: 'Podemos actualizar esta Política de Privacidad de vez en cuando. Te notificaremos de cualquier cambio publicando la nueva política en esta página.',
      h2_8: '8. Contacto',
      p8: 'Si tenés alguna pregunta sobre esta Política de Privacidad, contactanos:',
      email: 'Correo',
      whatsapp: 'WhatsApp',
    },
    terms: {
      backHome: 'Volver al inicio',
      title: 'Términos y condiciones',
      description: 'Términos y Condiciones de The Brand Crew: servicios de diseño web, marca y marketing digital. Condiciones de pago, plazos de proyecto y responsabilidades.',
      updated: 'Última actualización: 1 de julio de 2026',
      h2_1: '1. Aceptación de los términos',
      p1: 'Al acceder y usar el sitio web y los servicios de The Brand Crew, aceptás y estás de acuerdo en estar sujeto a estos Términos y Condiciones.',
      h2_2: '2. Servicios',
      p2: 'The Brand Crew brinda servicios de diseño web, desarrollo, hosting y marketing digital. Nos reservamos el derecho de modificar o discontinuar servicios en cualquier momento sin previo aviso.',
      h2_3: '3. Condiciones de pago',
      p3: 'El pago de los servicios se realiza según nuestra estructura de precios:',
      li3_1: '50% cuando aprobás la v1 andando (nada de pagar a ciegas)',
      li3_2: '50% de saldo a la entrega llave en mano, con tu dominio incluido',
      li3_3: 'Todos los precios están en pesos argentinos (ARS)',
      li3_4: 'Los pagos no son reembolsables una vez iniciado el trabajo',
      h2_4: '4. Plazos del proyecto',
      p4: 'Los plazos son estimados y pueden variar según la complejidad del proyecto, las respuestas del cliente y las revisiones solicitadas. Haremos esfuerzos razonables para cumplir con los plazos acordados.',
      h2_5: '5. Revisiones',
      p5: 'Nuestros precios incluyen múltiples rondas de revisiones. Revisiones adicionales fuera del alcance acordado pueden generar cargos extras.',
      h2_6: '6. Propiedad intelectual',
      p6: 'Tras el pago completo, vos sos dueño del diseño y contenido final del sitio. Nos reservamos el derecho de exhibir el trabajo en nuestro portfolio salvo acuerdo en contrario.',
      h2_7: '7. Responsabilidades del cliente',
      p7: 'Los clientes deben proveer:',
      li7_1: 'Feedback y aprobaciones a tiempo',
      li7_2: 'Contenido y materiales requeridos',
      li7_3: 'Acceso a cuentas y servicios necesarios',
      h2_8: '8. Hosting y mantenimiento',
      p8: 'El registro de dominio (2 años) y hosting están incluidos en nuestros precios. Después del período inicial, aplican tarifas de renovación.',
      h2_9: '9. Limitación de responsabilidad',
      p9: 'The Brand Crew no es responsable por daños indirectos, incidentales o consecuentes derivados del uso de nuestros servicios.',
      h2_10: '10. Terminación',
      p10: 'Cualquiera de las partes puede terminar el acuerdo con notificación por escrito. Los anticipos y pagos por trabajo completado no son reembolsables.',
      h2_11: '11. Legislación aplicable',
      p11: 'Estos términos se rigen por las leyes de la República Argentina.',
      h2_12: '12. Contacto',
      p12: 'Para consultas sobre estos Términos, contactanos:',
      email: 'Correo',
      whatsapp: 'WhatsApp',
    },
    seo: {
      title: 'Desarrollo web, diseño y branding en Mar del Plata | The Brand Crew',
      description: 'Agencia de desarrollo web, diseño y branding en Mar del Plata para negocios de toda Argentina. Precios publicados desde $390.000 y online en 7 días.',
      ogTitle: 'Desarrollo web, diseño y branding en Mar del Plata | The Brand Crew',
      ogDescription: 'Agencia creativa en Mar del Plata: desarrollo web, diseño y branding para que tu negocio venda online. Precios publicados desde $390.000.',
      ogImageAlt: 'The Brand Crew · Agencia creativa argentina',
      websiteDescription: 'The Brand Crew, agencia creativa argentina: desarrollo web, diseño y branding para negocios que quieren crecer online.',
      businessDescription: 'Agencia creativa argentina: The Brand Crew hace desarrollo web, diseño y branding para negocios que quieren crecer online.',
    },
    servicios: {
      web: {
        kicker: 'Servicio · Diseño web',
        title: 'Diseño web a medida en Argentina | Precios publicados | The Brand Crew',
        description: 'Diseño web a medida en Argentina: dos packs desde $390.000. Landing en 7 días o web multi-sección. Hosting del 1° año y factura incluidos.',
        h1: 'Diseño web a medida en Argentina',
        sub: 'Precios publicados, proceso en tres pasos y tu web online en una semana.',
        backHome: '← Volver al inicio',
        introH2: 'Qué hacemos',
        intro: 'Diseñamos webs a medida para negocios que necesitan vender online: dev senior + diseñador, textos para tu cliente y SEO técnico desde el día uno. Sin plantillas; precio publicado abajo.',
        fitsH2: 'Para quién es',
        fits: [
          'Pymes y negocios locales sin web, o con una que no convierte.',
          'Quienes ya venden por WhatsApp o en el local y quieren canal propio.',
          'Emprendedores que validan rápido con una landing.',
          'Quien quiere precios por escrito antes de firmar.',
        ],
        priceH2: 'Precios de diseño web en Argentina',
        priceIntro: 'Dos packs con precios publicados: diseño a medida, textos, hosting del primer año y factura. 50% al aprobar la v1, 50% a la entrega, con dominio incluido.',
        colPack: 'Pack',
        colPrice: 'Precio',
        colWhat: 'Qué incluye',
        pack1Desc: 'Landing a medida, una sola página, para validar una oferta.',
        pack2Desc: 'Web multi-sección con marca completa, textos que venden y 30 días de contenido.',
        packLink: 'Detalle',
        priceNote: '¿Seguimos después del launch? Socio de crecimiento desde $490.000 por mes:',
        growthLink: 'Socio de crecimiento desde $490.000/mes',
        processH2: 'Cómo trabajamos',
        processIntro: 'Mismo proceso para los tres packs:',
        steps: [
          { title: 'Llamada de 15 minutos', text: 'Nos contás qué vendés y qué tiene que lograr la web. Te decimos si se puede y cuánto sale, sin compromiso.' },
          { title: 'V1 en 48 horas', text: 'En dos días tenés la web andando para mirar y criticar; ahí arranca la fecha formal.' },
          { title: 'Online en una semana', text: 'Publicamos, te dejamos los accesos y te enseñamos a editar en cinco minutos. Después te quedás vos o seguimos.' },
        ],
        ctaLabel: 'Charlá con nosotros por WhatsApp',
        ctaMessage: 'Hola 👋, vi la página de diseño web y quiero consultar por mi proyecto.',
        guidePrefix: 'Antes de decidir, leé la guía:',
        guideLabel: 'cuánto cuesta una página web en Argentina (2026)',
        guideHref: '/guias/cuanto-cuesta-una-pagina-web-en-argentina',
        footNote: 'Hosting del 1° año y factura incluidos.',
      },
    },
  },

} as const;

/** Helper: get a nested value by dot path from a specific language */
export function getTranslation(lang: Lang, key: string): string {
  const dict = dictionaries[lang];
  const keys = key.split('.');
  let value: unknown = dict;
  for (const k of keys) {
    if (value && typeof value === 'object' && k in (value as Record<string, unknown>)) {
      value = (value as Record<string, unknown>)[k];
    } else {
      return key;
    }
  }
  return String(value ?? key);
}

/** Returns a bound `t(key)` function for the given language */
export function useTranslations(lang: Lang) {
  return (key: string): string => getTranslation(lang, key);
}
