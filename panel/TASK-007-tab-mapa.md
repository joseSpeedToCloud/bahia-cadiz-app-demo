# TASK-007 — Tab Mapa

**Categoría:** UI
**Requisito origen:** SPEC-001
**Prioridad:** High
**Story Points:** 5
**Labels:** app, ui, mapa, gis
**Estado:** Hecho (fallback web) — mapa nativo pendiente de probar en dispositivo

## Descripción técnica

Mapa (`react-native-maps`) centrado en la Bahía de Cádiz (aprox. 36.53, -6.29) con marcadores de playas y eventos que tengan coordenadas (`field_playa_latitud/longitud`, `field_evento_latitud/longitud`), diferenciados por color/icono según tipo. Tocar un marcador navega al detalle correspondiente.

## Entregable / Evidencia

Mapa mostrando al menos los marcadores de las 3 playas y 3 eventos de ejemplo (una vez se les añadan coordenadas de prueba, ya que el contenido de ejemplo cargado en el backend no las incluye todavía).

**Avance:**

- `app/(tabs)/mapa.tsx` implementado con `react-native-maps` (marcadores de playas en color de bandera, eventos en color de acento, navegación al detalle al tocar el marcador).
- `react-native-maps` no tiene soporte oficial en web: `app/(tabs)/mapa.web.tsx` sirve de fallback (listado de coordenadas) para el preview de navegador, gracias a la resolución de extensión `.web.tsx` de Metro.

- Se añadieron coordenadas reales a los 3 eventos y 3 playas de ejemplo del backend (Victoria, Calzada, Puntilla / Feria de la Tapa, Concierto, Carrera Popular) y se comprobó que `/jsonapi` ya las expone.

**Pendiente para cerrar la task:**

- El mapa nativo (`mapa.tsx`, `react-native-maps`) no se ha podido probar visualmente todavía porque este entorno no tiene un dispositivo/emulador conectado — se verá en TASK-008. El fallback web (`mapa.web.tsx`) sí está probado end-to-end con las coordenadas reales.
