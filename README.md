# SoFIFA Formula Calculator (Manual)

Aplicacion web en React + Vite para calcular rating por posicion usando la formula del calculador de SoFIFA (FC 26), sin OCR y sin carga de imagenes.

## Estado actual

- Solo entrada manual de atributos (0-99).
- Formula completa del calculador de SoFIFA con posiciones traducidas:
  - POR
  - LI, LD, DFC
  - CAI, CAD
  - MCD, MC, MCO
  - MI, MD
  - EI, ED
  - SD, DC
- Bonus por reputacion internacional (IR) aplicado igual que en SoFIFA.

## Desarrollo

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Prueba rapida de formula

```bash
npm run test:attached
```

Puedes editar los valores en `scripts/test-attached-stats.mjs` para validar casos concretos.

