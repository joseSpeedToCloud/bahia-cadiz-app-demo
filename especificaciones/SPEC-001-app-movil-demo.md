# SPEC-001 — Demo de app móvil nativa (Bahía de Cádiz)

**Estado:** En desarrollo
**Relación con el expediente 312/2026:** prueba de concepto técnica, **no** el entregable contractual de "aplicación móvil" (el PPT recomienda PWA Angular/Ionic — ver `../drupal-bahia-cadiz/especificaciones/SPEC-001-plataforma-bahia-cadiz.md`).

## Objeto

Validar en una app nativa real (Android/iOS vía Expo) cómo se consumiría el backend headless Drupal ya construido, mostrando los tres tipos de contenido dados de alta en TASK-015 del panel de backend: **Evento** (Agenda), **Playa** y **Ruta** (Movilidad Sostenible).

## Por qué una demo aparte

- El backend (`drupal-bahia-cadiz`) ya expone JSON:API funcional (TASK-011) con datos de ejemplo cargados.
- Antes de comprometerse con el stack Angular/Ionic del pliego, tiene valor probar la experiencia nativa con un framework rápido de iterar (Expo/React Native), usando como base arquitectónica un proyecto ya probado: `app_demo_orce` (app de patrimonio de Orce, mismo autor/cliente, backend distinto —Strapi—, pero patrón técnico reutilizable).
- Si la demo convence, se decide después si se traduce a Angular/Ionic para el entregable oficial o se justifica ante la Mancomunidad un cambio de stack.

## Alcance

Incluye:

- Consumo del JSON:API de `http://localhost:8080/jsonapi` (backend local del repo hermano) para los bundles `evento`, `playa`, `ruta`.
- Navegación por pestañas: Inicio, Eventos, Playas, Rutas, Mapa.
- Listado + detalle por cada tipo de contenido.
- Mapa con marcadores (coordenadas lat/lng ya presentes en los 3 tipos de contenido).
- Tema visual propio de la Bahía de Cádiz (no reutilizar branding de Orce).

Fuera de alcance (a diferencia de `app_demo_orce`, que sí lo tiene):

- Autenticación de usuarios.
- Modo offline / cache local.
- Escáner QR, realidad aumentada, geofencing/alertas de proximidad, quiz gamificado.
- Multiidioma (se deja para cuando el backend tenga TASK-016 resuelto).
- Publicación en stores (Google Play / App Store) — solo Expo Go / build de desarrollo.

## Base tecnológica de referencia

Arquitectura calcada de `../app_demo_orce/demo_orce_front-main` (mismas versiones de dependencias probadas):

- Expo + `expo-router` (navegación por ficheros, grupo `(tabs)`).
- TypeScript.
- TanStack Query (`@tanstack/react-query`) para el fetching y cache de datos.
- Axios como cliente HTTP.
- `react-native-maps` para el tab de Mapa.
- Tema centralizado en `constants/theme.ts` (colores, tipografía, espaciados).

Diferencia clave respecto a la referencia: el backend es **Drupal JSON:API** (no Strapi REST), así que la capa de servicios necesita un parser propio para el formato JSON:API (recursos `included`, relaciones, `attributes` con prefijo `field_`).

## Requisitos técnicos del backend que esta demo asume ya resueltos

- TASK-010/011 (`drupal-bahia-cadiz`): Drupal headless con JSON:API habilitado.
- TASK-015 (`drupal-bahia-cadiz`): tipos de contenido `evento`, `playa`, `ruta` con los campos definidos en `scripts/provision-content-types.php`.

## Referencias

- Backend: `../drupal-bahia-cadiz`.
- Arquitectura de referencia: `../app_demo_orce/demo_orce_front-main`.
- Ver `panel/README.md` para el estado de las tasks derivadas de esta spec.
