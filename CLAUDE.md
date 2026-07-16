# Demo app móvil nativa — Plataforma Digital Bahía de Cádiz

Prueba de concepto de app móvil nativa que consume el backend headless Drupal del expediente 312/2026 (repo hermano `../drupal-bahia-cadiz`). **No es el entregable contractual** de "aplicación móvil" del PPT (que recomienda PWA Angular/Ionic) — es una demo técnica adicional para validar la experiencia nativa.

## Convención de trabajo: specs y tasks

Misma convención que `drupal-bahia-cadiz`:

- `especificaciones/SPEC-XXX-*.md` — especificaciones de alto nivel.
- `panel/TASK-XXX-*.md` — una task por entregable concreto (Descripción técnica, Estado, Entregable/Evidencia).
- `panel/README.md` — índice de tasks con su estado y orden recomendado.

Antes de empezar una task, leer la SPEC de la que depende. Al completarla, actualizar su "Estado" en el propio archivo y en `panel/README.md`.

## Proyectos relacionados

- **Backend:** `../drupal-bahia-cadiz` — Drupal headless, expone JSON:API en `http://localhost:8080/jsonapi` (tipos `evento`, `playa`, `ruta`).
- **Arquitectura de referencia:** `../app_demo_orce/demo_orce_front-main` — app Expo/React Native de otro proyecto (Orce), de la que se reutiliza el patrón técnico (expo-router, TanStack Query, Axios, tema centralizado) pero no el contenido ni el backend (ese usa Strapi; aquí consumimos Drupal).

## Entorno local

Requiere el backend de `../drupal-bahia-cadiz` levantado (`docker compose up -d` en ese repo, puerto 8080) para tener datos reales. Sin backend, la app debe seguir arrancando (estados de carga/error visibles, no debe crashear).
