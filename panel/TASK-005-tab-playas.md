# TASK-005 — Tab Playas (lista + detalle)

**Categoría:** UI
**Requisito origen:** SPEC-001
**Prioridad:** Highest
**Story Points:** 5
**Labels:** app, ui, playas
**Estado:** Hecho

## Descripción técnica

Lista de playas con indicadores visuales de bandera (verde/amarilla/roja) y ocupación (baja/media/alta), consumiendo `fetchPlayas()`. Detalle (`playa/[id]`) con descripción, estado del mar, servicios disponibles (taxonomía), accesibilidad y longitud de la playa.

## Entregable / Evidencia

Lista mostrando las playas de ejemplo (Victoria, Calzada, Puntilla) con su bandera/ocupación visibles de un vistazo + detalle funcionando.

**Avance:** `app/(tabs)/playas.tsx` + `app/playa/[id].tsx` implementados. Datos reales confirmados vía `fetchPlayas()` (bandera, servicios, municipio resueltos). Ruta de detalle responde 200.
