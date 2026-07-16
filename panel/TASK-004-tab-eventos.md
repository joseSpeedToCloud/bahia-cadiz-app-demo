# TASK-004 — Tab Eventos (lista + detalle)

**Categoría:** UI
**Requisito origen:** SPEC-001
**Prioridad:** Highest
**Story Points:** 5
**Labels:** app, ui, eventos
**Estado:** Hecho

## Descripción técnica

Lista de eventos (`FlatList`, tarjeta con fecha destacada, municipio, categoría y precio — mismo patrón visual que `EventCard` de la referencia) consumiendo `fetchEventos()` de TASK-002. Pantalla de detalle (`evento/[id]`) con descripción, fecha/hora, dirección, imagen, enlace de entradas y etiquetas semánticas.

## Entregable / Evidencia

Lista mostrando los eventos de ejemplo cargados en el backend (Feria de la Tapa, Concierto, Carrera Popular) + navegación a detalle funcionando.

**Avance:** `app/(tabs)/eventos.tsx` + `app/evento/[id].tsx` implementados. Datos reales de los 3 eventos de ejemplo confirmados vía `fetchEventos()` (municipio, categoría, precio, accesibilidad resueltos). Ruta de detalle responde 200.
