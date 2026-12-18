# Respuesta Automática a Incidentes con AWS Nativo

Charla de Kevin Lupera, migrada del `.pptx` original a [Slidev](https://sli.dev) con un estilo de posts de referencia: fondo negro, líneas de marco, títulos en mono, etiquetas verdes y bloques de colores con íconos.

## Comandos

```bash
pnpm install
pnpm dev      # http://localhost:3030 — presentador en /presenter
pnpm build    # SPA estática en dist/
pnpm export   # PDF (usa playwright-chromium; espera 3 s para que terminen las animaciones)
pnpm icons    # regenera public/icons desde diagrams/aws-icons.json (necesita red)
pnpm brand    # regenera og.png, apple-touch-icon.png y el retrato pixel (img/speaker-pixel.png)
pnpm aws-icons <carpeta>          # copia los íconos oficiales de AWS (paquete descomprimido) a public/icons/aws
pnpm check-diagrams <ruta/cdk.out> # verifica diagrams/*.diagram.json contra el cdk synth real
pnpm shoot [slides]               # tras pnpm build: capturas en shots/ (+ daltonismo, hoja de contactos) y auditoría de tamaño, contraste y desbordes
pnpm test                         # tests del layout de AwsDiagram
```

## Estructura

| Archivo | Uso |
|---------|-----|
| `slides.md` | Las 26 slides; las notas del presentador tienen el texto original del pptx |
| `global-top.vue` | Marco (líneas) y pie "Kevin Lupera" con número de página |
| `layouts/cover.vue` · `speaker.vue` · `agenda.vue` · `default.vue` | Layouts base |
| `layouts/full-image.vue` | Infografía original a pantalla completa (`image: /img/slide-XX.png`) por si querés volver |
| `components/*.vue` | Una UI animada por slide: ServiceGrid (4–5), ThreatVsHuman (6), LopdpTimeline (7), ImmuneSystem (8), AlertJourney (9), GuardDutyRadar (10), SecurityHubFunnel (11), EventRouter (12), LambdaActions (13), SlackNotify (14), CodeAnatomy (15), ParadigmTable (16), SafeToFail (17), VitalsDashboard (18), ClosingSteps (19), AwsDiagram (20–21), ImagePanel (22, 24), ContactCard (26), Tiles (portada) |
| `diagrams/*.diagram.json` · `components/AwsDiagram.vue` · `components/aws-diagram-layout.mjs` | Diagramas como código de las slides 20–21, verificados contra `cdk.out` de aws-incident-response |
| `public/icons/aws/*.svg` | Íconos oficiales de AWS Architecture Icons (paquete 07/2026), sin modificar |
| `public/icons/*.svg` | Íconos AWS dibujados a mano ([childishgirl/aws-architecture-icons](https://libraries.excalidraw.com/#childishgirl-aws-architecture-icons)), generados con `pnpm icons` |
| `public/img/art/` | Ilustraciones recortadas de las infografías originales |
| `public/img/slide-XX.png` | Infografías originales (6–19) |
| `public/favicon.svg` · `apple-touch-icon.png` · `og.png` | Favicon, ícono y tarjeta OpenGraph (1200×630) con el retrato pixel; generados con `pnpm brand` |
| `index.html` | Tags extra del `<head>` (apple-touch-icon, theme-color) |
| `styles/index.css` | Tokens de color y tipografía (IBM Plex Mono + Inter) |

El canvas es de 960×540 px, igual que la diapositiva original en puntos, así que las posiciones del pptx se copian tal cual.

## Guion

| Slides | Bloque |
|--------|--------|
| 1–3 | Portada, speaker, agenda |
| 4–5 | Servicios: Security Hub, GuardDuty, CloudTrail, SNS, Lambda, EventBridge |
| 6–19 | Problema, LOPDP, arquitectura "sistema inmunológico", pasos 1–5, buenas prácticas, cierre |
| 20–22 | Pipeline, stacks CDK, lógica de la Lambda |
| 23–24 | Demo y resultado |
| 25–26 | Preguntas y contacto |

## Controles

Flechas / espacio para avanzar, `o` vista general, `d` modo oscuro, `f` pantalla completa.
