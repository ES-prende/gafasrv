# Blueprint Addendum — Supervisor Directives

Capturas de requisitos añadidos por el supervisor después del blueprint original.
Tratar como **vinculantes** durante la implementación.

## A1. Avatar 3D + entorno 360° navegable
- El avatar debe ser **3D real** (no sprite/2D), renderizado con Three.js.
- La escena debe permitir **órbita 360°** alrededor del avatar (todos los ángulos: frontal, lateral, trasera, picado, contrapicado).
- El usuario debe poder **moverse libremente por el ambiente** (cámara orbital + zoom; opcionalmente cámara libre WASD en desktop).
- El avatar debe soportar **poses dinámicas**, mínimo: `idle` (de pie) y `seated` (sentado). Arquitectura preparada para añadir más poses sin refactor (sistema de animation clips / skeletal rig).

**Implicaciones técnicas (afectan Week 4):**
- `AvatarViewer` debe usar `OrbitControls` (o equivalente) con `enableDamping`, límites de polar angle configurables.
- Rig esquelético compatible con SMPL (SMPL ya soporta pose params β + θ; el seated pose se compone vía θ).
- Escena con suelo, iluminación HDR/IBL, sombras.
- Estado de pose en el store (`avatarStore.pose: 'idle' | 'seated'`).

## A2. Producto genérico / embebible (B2B core)
SILUETA no es solo un SaaS: el **núcleo de try-on debe ser embebible** en cualquier producto host. Targets prioritarios:
1. **Smart glasses** (XREAL, Meta Ray-Ban, Apple Vision, etc.)
2. **Headsets VR** (Quest, Vision Pro)
3. Web embed (iframe / Web Component)
4. Mobile SDK (React Native + native bridges)

**Implicaciones de arquitectura (afectan Week 4 y Week 7, adelantar decisiones):**
- El renderer 3D y la lógica de try-on deben vivir en un **paquete reutilizable**, no acoplados a `apps/web`.
  - Nuevo paquete planeado: `packages/core-3d` — escena Three.js + AvatarViewer + pose system + clothing fitter, **sin dependencias de Next.js, Clerk, ni la DB**.
  - `apps/web` solo consume `@silueta/core-3d` vía componente React wrapper.
- El `packages/sdk` (Week 7) expone:
  - JS/TS client para REST API.
  - Web Component (`<silueta-tryon>`) que monta `core-3d` en cualquier host web.
  - Builds adicionales: ESM, UMD, y un bundle WebXR-ready.
- **WebXR**: `core-3d` debe poder entrar en sesión `immersive-vr` / `immersive-ar`. Three.js soporta WebXR nativamente — añadir `xr.enabled = true` en el renderer y un `XRButton` opcional.
- Para smart glasses con runtimes propios (Snapdragon Spaces, Meta Spatial SDK), el core debe poder exportar la escena en **glTF/GLB** y exponer hooks para integración nativa.

## A3. Cambios al directory structure original (§3 del blueprint)
Añadir bajo `packages/`:
```
packages/
  core-3d/        # Three.js scene + avatar + try-on (framework-agnostic)
  shared-types/
  sdk/
```

## A4. Pendiente de investigación — Captura holográfica del cuerpo
**Estado**: research, no implementación todavía. Decisión bloqueada hasta tener evidencia técnica.

**Objetivo del supervisor**: que el escaneo corporal se sienta innovador, sorprendente y futurista —
idealmente un "holograma de tu cuerpo" capturable desde el móvil o cualquier dispositivo.

**Vías técnicas a evaluar antes de Week 2 final / Week 5**:
1. **LiDAR de iPhone Pro / iPad Pro** (`ARKit` + `RoomPlan` / `ObjectCapture`) — mesh denso real con depth, no solo siluetas. iOS-only.
2. **ARCore Depth API** (Android) — depth estimation en móviles sin LiDAR. Calidad inferior a LiDAR pero amplia compatibilidad.
3. **Photogrammetry multi-foto** (Apple Object Capture, Reality Composer; o `nerfstudio` / `instant-ngp` server-side) — usuario gira alrededor con video, server reconstruye mesh/NeRF.
4. **Gaussian Splatting** (3DGS) — captura tipo "holograma" navegable 360°, encaja perfecto con el requisito A1. Reconstrucción server-side desde video del móvil. Estado del arte 2025.
5. **MediaPipe + SMPL** (plan actual del blueprint) — rápido (<5s) pero produce avatar paramétrico estilizado, NO holograma fotorealista.
6. **WebXR Depth Sensing API** — depth desde Quest/Vision Pro nativamente.

**Compromiso arquitectónico** (independiente de qué vía gane):
- El pipeline de captura debe estar **detrás de una interfaz `BodyCaptureProvider`** en `core-3d`, con implementaciones intercambiables: `MediapipeSmplProvider`, `LidarObjectCaptureProvider`, `GaussianSplattingProvider`, etc.
- Esto permite empezar Week 2 con MediaPipe+SMPL (rápido, gratis, multiplataforma) y **swap-in** de Gaussian Splatting o LiDAR cuando estén validados, sin reescribir el resto del producto.
- El formato de salida del avatar debe abstraerse: `AvatarAsset = { type: 'smpl' | 'mesh-glb' | 'gaussian-splat' | 'nerf', url, metadata }`. El `AvatarViewer` decide cómo renderizar según `type`.

**Acción**: investigar opción 4 (Gaussian Splatting) con prioridad — es la que más cumple "holograma futurista 360°".
Crear spike técnico antes de Week 5 con un PoC móvil → server → render web.

### A4.1. Restricción dura: asequible para cualquier persona
El supervisor exige que la captura sea **gratis o casi gratis para el usuario final** y que funcione en
**cualquier móvil**, no solo gama alta. Esto reordena las vías:

- ❌ **LiDAR (ObjectCapture)** — descartado como requisito. Solo iPhone Pro / iPad Pro = no asequible. Puede quedar como "tier premium" opcional si el usuario lo tiene, pero NUNCA como camino obligatorio.
- ❌ **WebXR Depth** — requiere Quest/Vision Pro. Mismo razonamiento: opcional, no obligatorio.
- ✅ **Gaussian Splatting desde video de móvil estándar** — el usuario solo necesita grabar un video girando alrededor de sí mismo (selfie stick, espejo, o un amigo). Funciona en cualquier teléfono con cámara desde ~2018. Toda la compute pesada vive en nuestro servidor → coste lo absorbemos nosotros, no el usuario. **Esta es la apuesta principal.**
- ✅ **MediaPipe + SMPL** — sigue siendo el tier rápido / fallback para usuarios que no quieren grabar video o tienen mala conexión. Una sola foto, <5s. No es "holograma" pero sí avatar 3D usable.
- ⚠️ **Photogrammetry clásica** — más lenta y menos espectacular que 3DGS. Solo si 3DGS no escala económicamente.

**Estrategia de tiers (define la UX de onboarding del Week 2)**:
1. **Tier Quick** (default, todos): foto única → MediaPipe+SMPL → avatar 3D paramétrico en segundos.
2. **Tier Hologram** (opt-in, todos): video 15-30s girando → server-side 3DGS → "holograma" navegable 360°. Tiempo de procesamiento ~2-5 min.
3. **Tier Pro** (opcional, si dispositivo soporta): LiDAR ObjectCapture en el propio teléfono. No bloqueamos a nadie por no tenerlo.

Los tres tiers producen un `AvatarAsset` con `type` distinto y el `AvatarViewer` los renderiza
con la misma API. **El usuario elige tier; la innovación está disponible para todos.**

**Coste a vigilar**: 3DGS server-side requiere GPU. Necesario benchmark de coste-por-captura
(estimado inicial: 0.10-0.50 € por captura con GPU spot en Modal/RunPod) antes de
prometer "Tier Hologram gratis ilimitado". Probable política: 1 holograma gratis al
mes, recapturas con cuota / pago.

## A4.2. Restricción dura: solo Anthropic como proveedor de IA
El supervisor no puede contratar otras APIs de IA. Anthropic es el único proveedor permitido.

- ✅ Permitido: cualquier modelo de la familia Claude (Haiku, Sonnet, Opus) vía Anthropic API.
- ❌ Prohibido: OpenAI, Google Gemini, mocks que sustituyan llamadas reales en producción,
  cualquier otro proveedor SaaS de LLM.
- **Estrategia de coste en dev**: usar Claude Haiku para iteración (≈12× más barato que Sonnet).
  Subir a Sonnet solo para el beta y producción. Sigue siendo 100% Anthropic.
- ML local (MediaPipe, YOLO, SMPL, Gaussian Splatting) NO cuenta como "API externa" — corre en
  nuestro backend, no es un proveedor.

## A5. Consecuencias de prioridad
- Week 4 ya no es solo "try-on" sino "try-on en `core-3d` con OrbitControls + pose seated + WebXR-ready".
- Week 7 SDK debe incluir Web Component + bundle WebXR.
- No introducir features que rompan el desacoplamiento (ej. importar Clerk dentro de `core-3d`).
