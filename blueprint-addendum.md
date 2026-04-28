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

## A4. Consecuencias de prioridad
- Week 4 ya no es solo "try-on" sino "try-on en `core-3d` con OrbitControls + pose seated + WebXR-ready".
- Week 7 SDK debe incluir Web Component + bundle WebXR.
- No introducir features que rompan el desacoplamiento (ej. importar Clerk dentro de `core-3d`).
