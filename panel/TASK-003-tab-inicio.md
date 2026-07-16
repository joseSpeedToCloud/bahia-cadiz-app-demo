# TASK-003 — Tab Inicio

**Categoría:** UI
**Requisito origen:** SPEC-001
**Prioridad:** Medium
**Story Points:** 2
**Labels:** app, ui
**Estado:** Hecho

## Descripción técnica

Pantalla de bienvenida con el tema visual de la Bahía de Cádiz (tonos azul/turquesa marino, en vez de la paleta verde de Orce) y accesos directos a los otros tabs. Reutiliza la estructura de `constants/theme.ts` de la referencia (Colors, Typography, Spacing, BorderRadius, Shadows) con paleta propia.

## Entregable / Evidencia

Pantalla de inicio navegable a Eventos, Playas, Rutas y Mapa.

**Avance:** `app/(tabs)/index.tsx` implementado con tema propio (`constants/theme.ts`, paleta azul-verdoso Atlántico) y accesos directos a los 4 módulos. Verificado por render del lado servidor (`curl http://localhost:8082/` incluye "Agenda de Eventos" e "Inicio").
