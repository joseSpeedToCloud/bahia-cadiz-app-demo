# TASK-002 — Capa de servicios JSON:API

**Categoría:** Datos
**Requisito origen:** SPEC-001
**Prioridad:** Highest
**Story Points:** 5
**Labels:** app, api, jsonapi
**Estado:** Hecho

## Descripción técnica

Cliente Axios apuntando a `EXPO_PUBLIC_API_URL` (por defecto `http://localhost:8080`) y un parser propio del formato JSON:API (a diferencia de la referencia Orce, que consume REST de Strapi): resolver `data`/`included`, desnormalizar relaciones (`field_evento_municipio`, `field_evento_categoria`, `field_playa_servicios`, etc.) y construir URLs absolutas de imágenes. Tipos TypeScript para `Evento`, `Playa`, `Ruta` alineados con los campos de `scripts/provision-content-types.php` del backend. Funciones `fetchEventos`, `fetchEvento(id)`, `fetchPlayas`, `fetchPlaya(id)`, `fetchRutas`, `fetchRuta(id)`.

## Entregable / Evidencia

Llamada de prueba (script o pantalla temporal) que liste los eventos/playas/rutas de ejemplo ya cargados en el backend, con nombres de municipio/categoría resueltos (no solo IDs).

**Avance:** `services/jsonapi.ts` (cliente + denormalizador genérico de `data`/`included`) y `services/api.ts` (`fetchEventos/Evento`, `fetchPlayas/Playa`, `fetchRutas/Ruta`). Probado con un script (`tsx`) ejecutado contra el backend real: los 3 eventos y 3 playas de ejemplo se listan con municipio, categoría/bandera/servicios ya resueltos a texto legible, no IDs.
