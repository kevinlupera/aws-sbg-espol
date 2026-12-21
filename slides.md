---
theme: default
title: Respuesta Automática a Incidentes con AWS Nativo
info: Kevin Lupera
author: Kevin Lupera
colorSchema: dark
aspectRatio: 16/9
canvasWidth: 960
fonts:
  sans: Inter
  mono: IBM Plex Mono
  weights: '400,600,700'
htmlAttrs:
  lang: es
transition: fade
routerMode: hash
favicon: favicon.svg
seoMeta:
  ogTitle: Respuesta Automática a Incidentes con AWS Nativo
  ogDescription: Nadie apretó un botón — GuardDuty, Security Hub, EventBridge, Lambda y SNS. Charla de Kevin Lupera.
  ogImage: https://kevinlupera.github.io/aws-sbg-espol/og.png
  ogUrl: https://kevinlupera.github.io/aws-sbg-espol/
  twitterCard: summary_large_image
  twitterImage: https://kevinlupera.github.io/aws-sbg-espol/og.png
layout: cover
tags:
  - GuardDuty · Security Hub · EventBridge
  - Lambda · SNS
---

# Respuesta Automática a Incidentes con AWS Nativo

Nadie apretó un botón.

<!--
Texto original (pptx):
Respuesta Automática a Incidentes con AWS Nativo
3/7/2026

Bienvenida. Presentar el tema: respuesta automática a incidentes usando solo servicios nativos de AWS.
-->

---
layout: speaker
image: img/speaker.jpg
tags:
  - AWS Certified Solutions Architect - Professional
  - Engineering Manager · Alegra
---

# Kevin Lupera

Guayaquil<br>Universidad de Guayaquil

<!--
Texto original (pptx):
Kevin Lupera
AWS Certified Solutions Architect - Professional
Engineering Manager - Alegra
Guayaquil
Universidad de Guayaquil
Flyer: "Nadie apretó un botón. Respuesta automática a incidentes utilizando servicios nativos de AWS — Kevin Lupera. Martes, 7 | Abril 2026, 19:00"
-->

---
layout: agenda
---

# Agenda

1. AWS Security Hub
2. AWS Guard Duty
3. AWS Event Bridge
4. Seguridad en la nube
5. Automatización de respuesta
6. Demo
7. Preguntas

<!--
Texto original (pptx):
Agenda: AWS Security Hub · AWS Guard Duty · AWS Event Bridge · Seguridad en la nube · Automatización de respuesta · Demo · Preguntas
-->

---
kicker: Servicios AWS · 1/2
---

# Detectar y auditar

<ServiceGrid :services="[
  { icon: 'security-hub', name: 'AWS Security Hub', role: 'El Cerebro · agregar', color: 'purple' },
  { icon: 'guardduty', name: 'Amazon GuardDuty', role: 'Los Sentidos · detectar', color: 'blue' },
  { icon: 'cloudtrail', name: 'AWS CloudTrail', role: 'La Memoria · auditar', color: 'green' },
]" />

<!--
Texto original (pptx):
AWS Security Hub · AWS Guard Duty · AWS CloudTrail

Qué hace cada uno:
- **Security Hub (el Cerebro):** junta los hallazgos de GuardDuty y otras herramientas en un solo formato (ASFF), los prioriza por severidad y evalúa la cuenta contra estándares (CIS, AWS Foundational). Sirve para ver toda la postura de seguridad en un solo panel.
- **GuardDuty (los Sentidos):** detección de amenazas administrada. Analiza CloudTrail, VPC Flow Logs y DNS con ML y threat intel, sin agentes ni reglas que escribir. Sirve para detectar cripto-minería, credenciales robadas, comunicación con botnets.
- **CloudTrail (la Memoria):** registra cada llamada a la API de AWS (quién, qué, cuándo, desde dónde). Sirve para auditoría, forense y como evidencia de cumplimiento (LOPDP).
-->

---
kicker: Servicios AWS · 2/2
---

# Orquestar y responder

<ServiceGrid :services="[
  { icon: 'eventbridge', name: 'Amazon EventBridge', role: 'Sistema nervioso · orquestar', color: 'orange' },
  { icon: 'lambda', name: 'AWS Lambda', role: 'Glóbulos blancos · ejecutar', color: 'purple' },
  { icon: 'sns', name: 'Amazon SNS', role: 'La Conciencia · notificar', color: 'blue' },
]" />

<!--
Texto original (pptx):
AWS SNS · AWS Lambda · AWS Event Bridge

Qué hace cada uno:
- **EventBridge (el Sistema Nervioso):** bus de eventos serverless. Recibe eventos (ej. hallazgos de Security Hub), los filtra con reglas JSON (severidad, tipo) y los enruta a un destino. Sirve para separar lo urgente del ruido y disparar la respuesta.
- **Lambda (los Glóbulos Blancos):** ejecuta código sin administrar servidores; se enciende ante un evento y cobras solo por milisegundos usados. Sirve para la remediación: aislar una EC2, desactivar una access key, bloquear un bucket S3.
- **SNS (la Conciencia):** servicio de notificaciones pub/sub. Un mensaje publicado en un tópico llega a todos los suscriptores (email, SMS, Lambda, Slack vía Chatbot). Sirve para avisar al equipo qué pasó y qué se hizo.
-->

---
kicker: El problema
organ: infeccion
---

# La amenaza vs. la realidad humana

<ThreatVsHuman />

<!--
Texto original (pptx):
0:003 Segundos — LA AMENAZA / 4 Horas, 12 Minutos — LA REALIDAD HUMANA
Un script automatizado puede escanear tu red, comprometer credenciales y exfiltrar datos en fracciones de segundo.
Un analista tarda horas en leer la alerta, buscar contexto, obtener aprobación y aplicar una mitigación manual.
-->

---
kicker: Marco legal
---

# La presión legal: LOPDP (Artículo 43)

<LopdpTimeline />

<!--
Texto original (pptx):
Día 2 — El Encargado: plazo máximo legal para informar una brecha de seguridad al Responsable.
Día 5 — El Responsable: plazo crítico para notificar a la ARCOTEL y a la Autoridad de Protección de Datos.
El costo del retraso: recolectar datos manualmente te pone en riesgo de multas de hasta el 1% de la facturación anual.
La automatización es tu seguro legal: genera evidencia y mitiga el impacto antes de que el reloj comience a correr.
-->

---
kicker: La solución
---

# Tu Sistema Inmunológico Digital

<ImmuneSystem />

<!--
Texto original (pptx):
No necesitas contratar un ejército de analistas para apagar incendios. Necesitas una arquitectura que se defienda sola usando herramientas nativas de AWS (alineado al Cloud Adoption Framework).
1. Los Sentidos detectan el virus. 2. El Cerebro procesa los síntomas. 3. El Sistema Nervioso enruta las señales de dolor. 4. Los Glóbulos Blancos atacan y aíslan la amenaza. 5. La Conciencia te informa que ya estás curado.
-->

---
kicker: El flujo
---

# El viaje de una alerta: de la infección a la cura

<AlertJourney />

<!--
Texto original (pptx):
Paso 1 Detectar (GuardDuty, los Sentidos) → Paso 2 Agregar (Security Hub, el Cerebro) → Paso 3 Orquestar (EventBridge, el Sistema Nervioso) → Paso 4 Ejecutar (Lambda, los Glóbulos Blancos) → Paso 5 Notificar (SNS & Slack, el Informe).
-->

---
kicker: Paso 1 · Detectar
organ: sentidos
---

# Detección inteligente con Amazon GuardDuty

<GuardDutyRadar />

<!--
Texto original (pptx):
Adiós a las reglas manuales. GuardDuty ingiere silenciosamente los registros de tu red y utiliza Inteligencia Automática (ML) para entender cuál es el comportamiento 'normal' de tu empresa.
Si de repente una instancia EC2 comienza a comunicarse con una botnet o intenta minar criptomonedas, GuardDuty lo detecta inmediatamente como una anomalía, incluso si nunca escribiste una regla para buscarlo.
-->

---
kicker: Paso 2 · Agregar
organ: cerebro
---

# Agregación y postura con AWS Security Hub

<SecurityHubFunnel />

<!--
Texto original (pptx):
Un solo idioma para todo el caos. Tu nube genera miles de señales diarias. Security Hub recibe las alertas de GuardDuty (y de herramientas de terceros) y las traduce a un único formato estándar: el Formato de Hallazgo de Seguridad de AWS (ASFF).
Funciona como un auditor continuo: compara constantemente tu entorno contra estándares como el CIS Benchmark para asegurar que cumples con la LOPDP 'por diseño'.
-->

---
kicker: Paso 3 · Orquestar
organ: nervioso
---

# Filtrado de ruido con Amazon EventBridge

<EventRouter />

<!--
Texto original (pptx):
El despachador automático que nunca duerme. EventBridge captura las alertas de Security Hub y evalúa reglas lógicas JSON en tiempo real. Su trabajo es separar lo urgente de lo trivial.
Si la severidad es baja → enviar a un registro en Amazon S3. Si la severidad es alta → ¡disparar la alarma de curación instantánea!
-->

---
kicker: Paso 4 · Ejecutar
organ: globulos
---

# La cura: código de acción con AWS Lambda

<LambdaActions />

<!--
Texto original (pptx):
Código de acción sin servidores. Es el músculo del sistema: cuando EventBridge da la orden, una función Lambda se enciende en milisegundos para ejecutar un script de contención.
1. Aislar: mueve un servidor EC2 infectado a un Grupo de Seguridad cerrado. 2. Bloquear: desactiva credenciales IAM comprometidas. 3. Proteger: aplica bloqueos a cubetas S3 expuestas públicamente.
-->

---
kicker: Paso 5 · Notificar
organ: conciencia
---

# Notificación con contexto: Amazon SNS & Slack

<SlackNotify />

<!--
Texto original (pptx):
El humano como supervisor, no como bombero. La automatización no reemplaza al analista; lo eleva. Una vez que la amenaza está neutralizada, el sistema envía un mensaje enriquecido a tu canal de Slack (cuenta, región, acción).
"Ya no te despiertan a las 3 AM para investigar un posible ataque. Te despiertas a las 8 AM para leer un reporte sobre un ataque que ya fue bloqueado a las 3:00:01 AM."
-->

---
kicker: Paso 4 en código
organ: globulos
---

# Anatomía de una cura: no temas al código

<CodeAnatomy />

<!--
Texto original (pptx):
Una función Lambda no es magia oscura; es una receta sencilla de 3 pasos escrita en Python (boto3).
1. Identificar al paciente: extrae automáticamente el ID del servidor atacado desde la alerta.
2. Aplicar cuarentena: cambia la red del servidor a un entorno de aislamiento sin tráfico de salida.
3. Reportar éxito: confirma al sistema que la amenaza ha sido encapsulada de manera exitosa.
-->

---
kicker: Humano vs. máquina
organ: inmunidad
---

# El cambio de paradigma

<ParadigmTable />

<!--
Texto original (pptx):
Tiempo de respuesta (MTTR): horas o días, depende de turnos y disponibilidad → milisegundos, respuesta instantánea 24/7.
Cumplimiento legal (LOPDP): riesgo de incumplir el plazo de 5 días por lentitud en la recolección de evidencia → evidencia y mitigación demostrable generada el 'Día 0'.
Rol del analista: tareas repetitivas, fatiga de alertas, reactivo → investigación forense profunda, estratégico, proactivo.
-->

---
kicker: Safe-to-Fail
organ: hipocrates
---

# Regla de oro: primero, no hacer daño

<SafeToFail />

<!--
Texto original (pptx):
¿Miedo a apagar un servidor crítico por error? Dos estrategias Safe-to-Fail.
Modo 'Solo Notificar' (Notify-Only): antes de automatizar bloqueos en producción, configura tu Lambda para que solo simule la acción y envíe una alerta detallada. Así validas si la lógica es precisa y evitas falsos positivos.
Listas Blancas (Allowlisting): haz que tu código respete excepciones legítimas consultando etiquetas (Tags). Si una cubeta S3 tiene la etiqueta PublicAccessAllowed: True, la automatización sabrá que debe ignorarla.
-->

---
kicker: Métricas
organ: vitales
---

# Dashboards: el monitor de signos vitales

<VitalsDashboard />

<!--
Texto original (pptx):
Lo que no se mide, no se mejora. Amazon CloudWatch te permite visualizar la agilidad técnica y el cumplimiento de la LOPDP en tiempo real.
Score de Security Hub: porcentaje de cumplimiento contra marcos CIS/PCI-DSS. Horas hombre ahorradas: impacto financiero directo de la automatización.
Transforma tu equipo de un 'centro de costos' a una ventaja estratégica.
-->

---
kicker: Cierre
---

# Automatiza lo predecible. Enfócate en lo excepcional.

<ClosingSteps />

<!--
Texto original (pptx):
La arquitectura basada en eventos marca el fin de la ciberseguridad puramente reactiva. Las herramientas nativas de AWS ya están en tu cuenta, esperando ser conectadas.
1. Activa GuardDuty hoy. 2. Centraliza tus alertas en Security Hub. 3. Construye tu primera regla de remediación 'Solo Notificar'.
Despliega tu inmunidad digital mediante Infraestructura como Código y asegura el futuro de tus operaciones.
-->

---
kicker: Arquitectura
---

# Pipeline de respuesta automática

<AwsDiagram name="pipeline" />

<!--
Diagrama generado desde diagrams/pipeline.diagram.json y verificado contra cdk.out (pnpm check-diagrams).
Ojo: la regla de EventBridge escucha a GuardDuty directo (source aws.guardduty, severity >= 7); Security Hub agrega los hallazgos en paralelo, no está en el camino del disparo.

Texto original (pptx):
Pipeline de respuesta automática a incidentes:
GuardDuty (detección con ML y threat intel) → finding generado → Security Hub (agrega y prioriza hallazgos; CloudTrail: auditoría multi-región) → severity ≥ 7 → EventBridge (regla: filtra HIGH / CRITICAL) → dispara Lambda → Lambda isolate-resource (aísla EC2 o bloquea IAM user) → publica alerta → SNS (email al equipo de seguridad)
-->

---
kicker: Infraestructura como código
---

# Stacks CDK

<AwsDiagram name="cdk-stacks" />

<!--
Diagrama generado desde diagrams/cdk-stacks.diagram.json y verificado contra cdk.out/manifest.json: incluye EC2DemoStack (instancia víctima del demo), que el diagrama original no tenía.

Texto original (pptx):
Estructura de stacks CDK (AWS account / región): GuardDutyStack (guardduty-stack.ts), CloudTrailStack (cloudtrail-stack.ts), NotificationStack (notification-stack.ts), SecurityHubStack (securityhub-stack.ts), ResponseStack (response-stack.ts), config.ts (email, región, severidad). GuardDutyStack → depende → SecurityHubStack; orden de deploy → ResponseStack.
-->

---
kicker: Lambda isolate-resource
---

# Diagrama de logica

<ImagePanel :src="'img/diagram-lambda-logic.png'" label="lambda · isolate-resource" accent="orange" />

<!--
Texto original (pptx):
Lambda isolate-resource — lógica interna: Evento EventBridge (finding de GuardDuty) → ¿severity ≥ MIN_SEVERITY? (env var configurable; no → skip) → ¿Tipo de recurso? (resourceType del finding): Instance → Aislar EC2 (SG vacío de cuarentena); AccessKey → Bloquear IAM (policy deny-all adjunta); otro → Log + continuar (sin aislamiento automático) → SNS (notificar al equipo)
-->

---
layout: cover
kicker: En vivo
tags:
  - GuardDuty → Security Hub → EventBridge → Lambda → SNS
---

# Demo

<!--
Texto original (pptx):
Demo
-->

---
kicker: Demo
---

# Resultado

<ImagePanel :src="'img/demo-result-email.png'" label="email · alerta recibida" accent="purple" />

<!--
Texto original (pptx):
Resultado: email "Alertas de Incidentes de Seguridad AWS — ALERTA DE SEGURIDAD AWS - RESPUESTA AUTOMÁTICA ACTIVADA" con detalles del hallazgo, acción de aislamiento ejecutada y próximos pasos recomendados.
-->

---
layout: cover
kicker: Tu turno
---

# Preguntas

<!--
Texto original (pptx):
Preguntas
-->

---
kicker: Sigamos conversando
---

# Contacto

<ContactCard />

<!--
Texto original (pptx):
Contacto
@kevin-lupera (LinkedIn)
@kevinlupera (GitHub)
https://linktr.ee/kevinlupera
Repo Demo: https://github.com/kevinlupera/aws-incident-response-security-ecuador-demo.git
-->
