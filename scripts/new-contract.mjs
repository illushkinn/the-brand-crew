#!/usr/bin/env node
// new-contract.mjs — genera contratos y NDA de The Brand Crew a partir de las
// plantillas modulares de templates/. Sin dependencias: Node 20+.
//
// Uso:
//   node scripts/new-contract.mjs --data templates/ejemplo-cliente.json
//   node scripts/new-contract.mjs --data cliente.json --out business/contratos
//
// El JSON del cliente tiene la forma:
// {
//   "cliente": { "razonSocial", "cuit", "domicilio", "representante", "email" },
//   "contrato": { "modulos": ["A","B"], "montoTotal": 390000, "moneda": "ARS",
//                 "fecha": "2026-12-20", "plazoEntrega", "soporteMeses", "revisiones" }
// }
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const TEMPLATES = join(ROOT, 'templates');

// Módulos de servicio que se insertan en la plantilla maestra.
const MODULES = {
  A: 'modules/modulo-a-branding.md',
  B: 'modules/modulo-b-web-catalogo.md',
  C: 'modules/modulo-c-ecommerce.md',
  E: 'modules/modulo-e-retainer.md',
};
const NDA_FILE = 'modules/modulo-d-nda.md';

function usage() {
  console.log(`Uso: node scripts/new-contract.mjs --data <cliente.json> [--out <carpeta>]

  --data  JSON con los datos del cliente y del contrato (ver templates/ejemplo-cliente.json)
  --out   Carpeta de salida (default: business/contratos, ya gitignoreada)
  --help  Esta ayuda`);
}

function parseArgs(argv) {
  const args = { data: null, out: null, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--help' || a === '-h') args.help = true;
    else if (a === '--data') args.data = argv[++i];
    else if (a === '--out') args.out = argv[++i];
    else throw new Error(`Argumento desconocido: ${a}`);
  }
  return args;
}

function slugify(value) {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Acepta 390000, "390000" o "390.000".
function parseAmount(value) {
  if (typeof value === 'number') return value;
  if (typeof value !== 'string') return NaN;
  return Number(value.replace(/[^\d]/g, ''));
}

const money = (n) => new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 }).format(n);

function readTemplate(relPath) {
  return readFileSync(join(TEMPLATES, relPath), 'utf8');
}

// Reemplaza {{VARIABLE}} y falla con la lista completa de variables faltantes.
function render(template, vars, source) {
  const missing = new Set();
  const out = template.replace(/\{\{([A-Z0-9_]+)\}\}/g, (_, key) => {
    const value = vars[key];
    if (value === undefined || value === null || value === '') {
      missing.add(key);
      return '';
    }
    return String(value);
  });
  if (missing.size > 0) {
    throw new Error(`Faltan variables en ${source}: ${[...missing].join(', ')}`);
  }
  return out;
}

function formatDate(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('es-AR', { timeZone: 'UTC' });
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) return usage();
  if (!args.data) {
    usage();
    throw new Error('Falta --data <cliente.json>');
  }

  const data = JSON.parse(readFileSync(args.data, 'utf8'));
  const agency = JSON.parse(readTemplate('agency.json'));
  const cliente = data.cliente ?? {};
  const contrato = data.contrato ?? {};

  const modulos = (contrato.modulos ?? ['B']).map((m) => String(m).toUpperCase());
  for (const m of modulos) {
    if (m !== 'D' && !MODULES[m]) throw new Error(`Módulo desconocido: ${m} (usá A, B, C, D o E)`);
  }
  const serviceModules = modulos.filter((m) => m !== 'D');
  const wantsNda = modulos.includes('D');

  const isoDate = contrato.fecha ?? new Date().toISOString().slice(0, 10);
  const fecha = formatDate(isoDate);

  const total = parseAmount(contrato.montoTotal);
  if (serviceModules.length > 0 && !Number.isFinite(total)) {
    throw new Error('contrato.montoTotal es obligatorio para contratos de servicio');
  }
  const senaPct = contrato.senaPct ?? 50;
  const sena = Math.round((total * senaPct) / 100);

  const vars = {
    PRESTADOR_NOMBRE: agency.prestador.nombre,
    PRESTADOR_CUIT: agency.prestador.cuit,
    PRESTADOR_NOMBRE_COMERCIAL: agency.prestador.nombreComercial,
    PRESTADOR_DOMICILIO: agency.prestador.domicilio,
    PRESTADOR_EMAIL: agency.prestador.email,
    PRESTADOR_WHATSAPP: agency.prestador.whatsapp,
    CLIENTE_RAZON_SOCIAL: cliente.razonSocial,
    CLIENTE_CUIT: cliente.cuit,
    CLIENTE_DOMICILIO: cliente.domicilio,
    CLIENTE_REPRESENTANTE: cliente.representante,
    CLIENTE_EMAIL: cliente.email,
    NUMERO_CONTRATO: contrato.numero ?? `TBC-${isoDate.replace(/-/g, '')}`,
    FECHA: fecha,
    MONEDA: contrato.moneda ?? 'ARS',
    MONTO_TOTAL: Number.isFinite(total) ? money(total) : '',
    MONTO_SENA: Number.isFinite(total) ? money(sena) : '',
    MONTO_SALDO: Number.isFinite(total) ? money(total - sena) : '',
    PLAZO_ENTREGA: contrato.plazoEntrega ?? '7 días hábiles',
    SOPORTE_MESES: contrato.soporteMeses ?? 12,
    REVISIONES: contrato.revisiones ?? 2,
  };

  const outDir = resolve(args.out ?? join(ROOT, 'business/contratos'), `${slugify(cliente.razonSocial ?? 'cliente')}-${isoDate}`);
  mkdirSync(outDir, { recursive: true });

  const written = [];

  if (serviceModules.length > 0) {
    const renderedModules = serviceModules
      .map((m) => render(readTemplate(MODULES[m]), vars, MODULES[m]))
      .join('\n\n---\n\n');
    const master = render(
      readTemplate('master-contract-template.md'),
      { ...vars, MODULOS: renderedModules },
      'master-contract-template.md'
    );
    const file = join(outDir, `contrato-${slugify(cliente.razonSocial ?? 'cliente')}.md`);
    writeFileSync(file, master);
    written.push(file);
  }

  if (wantsNda) {
    const nda = render(readTemplate(NDA_FILE), vars, NDA_FILE);
    const file = join(outDir, `nda-${slugify(cliente.razonSocial ?? 'cliente')}.md`);
    writeFileSync(file, nda);
    written.push(file);
  }

  for (const f of written) console.log(`✓ ${f}`);
}

try {
  main();
} catch (error) {
  console.error(`✗ ${error.message}`);
  process.exit(1);
}
