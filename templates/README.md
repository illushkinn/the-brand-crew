# Sistema de contratos y NDA — The Brand Crew

Plantillas modulares en Markdown + un script de Node que completa los datos de cada cliente.
Los contratos generados **no se versionan** (van a `business/contratos/`, ya gitignoreado).

> ⚠️ Estos documentos son **borradores profesionales**, no asesoría legal.
> Un abogado matriculado debe revisarlos antes de usarlos con un cliente real.

## Estructura

```
templates/
├── agency.json                  datos fijos del prestador (CUIT, domicilio, contacto)
├── master-contract-template.md  contrato maestro con variables {{...}}
├── ejemplo-cliente.json         fixture de ejemplo para probar el script
└── modules/
    ├── modulo-a-branding.md
    ├── modulo-b-web-catalogo.md
    ├── modulo-c-ecommerce.md
    ├── modulo-d-nda.md          (NDA independiente)
    └── modulo-e-retainer.md
scripts/new-contract.mjs         generador
```

## Uso

```bash
node scripts/new-contract.mjs --data templates/ejemplo-cliente.json
# → business/contratos/estudio-norte-sas-2026-12-20/contrato-estudio-norte-sas.md
#   business/contratos/estudio-norte-sas-2026-12-20/nda-estudio-norte-sas.md
```

Con salida a otra carpeta:

```bash
node scripts/new-contract.mjs --data mi-cliente.json --out business/contratos
```

## JSON del cliente

```json
{
  "cliente": {
    "razonSocial": "Nombre o razón social",
    "cuit": "30-00000000-0",
    "domicilio": "Calle 1234, Ciudad",
    "representante": "Nombre Apellido",
    "email": "cliente@email.com"
  },
  "contrato": {
    "modulos": ["A", "B", "D"],
    "montoTotal": 390000,
    "moneda": "ARS",
    "fecha": "2026-12-20",
    "plazoEntrega": "7 días hábiles",
    "soporteMeses": 12,
    "revisiones": 2
  }
}
```

## Módulos

| Código | Módulo | Entra en |
|---|---|---|
| A | Branding e identidad visual | contrato maestro |
| B | Web institucional / catálogo | contrato maestro |
| C | E-commerce / desarrollo a medida | contrato maestro |
| D | NDA independiente | archivo aparte (`nda-*.md`) |
| E | Retainer mensual | contrato maestro |

Si combinás `["D"]` solo, se genera únicamente el NDA.
Si falta una variable, el script falla y te lista cuáles faltan (no genera documentos incompletos).

## Datos del prestador

Se editan en `templates/agency.json`:
- Illya Grytsyk · CUIT 20-19.025.451-9 · Mar del Plata, Buenos Aires
- **Completar el domicilio exacto** antes de firmar contratos.
