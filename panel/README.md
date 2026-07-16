# Panel de Tasks — Demo app móvil nativa (Bahía de Cádiz)

Deriva de [`especificaciones/SPEC-001-app-movil-demo.md`](../especificaciones/SPEC-001-app-movil-demo.md). Prueba de concepto técnica, no el entregable contractual de "aplicación móvil" del expediente 312/2026. Total: 8 tasks, 32 story points.

| ID | Título | Prioridad | SP | Estado |
|----|--------|-----------|----|--------|
| [TASK-001](TASK-001-scaffold-proyecto-expo.md) | Scaffold del proyecto Expo | Highest | 3 | Hecho |
| [TASK-002](TASK-002-capa-servicios-jsonapi.md) | Capa de servicios JSON:API | Highest | 5 | Hecho |
| [TASK-003](TASK-003-tab-inicio.md) | Tab Inicio | Medium | 2 | Hecho |
| [TASK-004](TASK-004-tab-eventos.md) | Tab Eventos (lista + detalle) | Highest | 5 | Hecho |
| [TASK-005](TASK-005-tab-playas.md) | Tab Playas (lista + detalle) | Highest | 5 | Hecho |
| [TASK-006](TASK-006-tab-rutas.md) | Tab Rutas (Movilidad Sostenible) | High | 5 | Hecho |
| [TASK-007](TASK-007-tab-mapa.md) | Tab Mapa | High | 5 | Hecho (nativo pendiente de dispositivo) |
| [TASK-008](TASK-008-prueba-dispositivo.md) | Prueba en dispositivo/emulador | Medium | 2 | Pendiente |

## Fuera de alcance de esta demo

Autenticación, offline/cache local, QR/AR/geofencing, multiidioma, publicación en stores. Ver "Alcance" en la SPEC para el detalle completo.

## Orden recomendado

1. **TASK-001** — scaffold del proyecto (base de todo lo demás).
2. **TASK-002** — capa de servicios JSON:API (necesaria antes de poder pintar ninguna pantalla con datos reales).
3. **TASK-003 → TASK-004 → TASK-005 → TASK-006 → TASK-007** — pantallas, en el orden de las tabs.
4. **TASK-008** — prueba final en dispositivo/emulador.

## Requisito previo

El backend `../drupal-bahia-cadiz` debe estar levantado (`docker compose up -d`) con los tipos de contenido de TASK-015 de su panel ya provisionados (`scripts/provision-content-types.php`).
