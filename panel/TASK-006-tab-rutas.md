# TASK-006 — Tab Rutas (Movilidad Sostenible)

**Categoría:** UI
**Requisito origen:** SPEC-001
**Prioridad:** High
**Story Points:** 5
**Labels:** app, ui, movilidad
**Estado:** Hecho

## Descripción técnica

Lista de rutas (ciclista/senderismo/accesible/urbana) con distancia, duración y dificultad, consumiendo `fetchRutas()`. Detalle (`ruta/[id]`) con descripción, municipios que recorre y enlace/descarga del track GPX/KML si existe.

## Entregable / Evidencia

Lista mostrando las rutas de ejemplo (Carril bici Cádiz-San Fernando, Sendero litoral, Ruta accesible) + detalle funcionando.

**Avance:** `app/(tabs)/rutas.tsx` + `app/ruta/[id].tsx` implementados. Datos reales confirmados vía `fetchRutas()` (tipo, distancia, dificultad). Ninguna de las 3 rutas de ejemplo tiene track GPX/KML todavía, así que el botón de descarga no se ha podido probar end-to-end.
