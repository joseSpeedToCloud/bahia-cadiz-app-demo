# TASK-001 — Scaffold del proyecto Expo

**Categoría:** Setup
**Requisito origen:** SPEC-001 (demo técnica, sin REQ de pliego asociado)
**Prioridad:** Highest
**Story Points:** 3
**Labels:** app, expo, setup
**Estado:** Hecho

## Descripción técnica

Crear el proyecto Expo con TypeScript y `expo-router`, replicando las versiones de dependencias probadas en `../app_demo_orce/demo_orce_front-main/package.json` (expo, expo-router, react, react-native, react-native-maps, @tanstack/react-query, axios). Configurar `app.json` (nombre, slug, icono, splash) con branding propio de la Bahía de Cádiz (no reutilizar el de Orce). Estructura de carpetas: `app/(tabs)/`, `services/`, `hooks/`, `constants/`, `types/`.

## Entregable / Evidencia

Proyecto arrancando con `npx expo start --web` (o Expo Go) mostrando la pantalla de inicio por defecto, sin errores de compilación.

**Avance:** scaffold generado con `create-expo-app` (plantilla `tabs`, SDK 57) y adaptado: dependencias añadidas (`react-native-maps`, `@tanstack/react-query`, `axios`, `@expo/vector-icons`), branding propio en `app.json` (nombre, slug, bundle id, colores), boilerplate de la plantilla eliminado. `npx tsc --noEmit` sin errores. Servidor web arrancado y verificado (`curl` a `http://localhost:8082` devuelve 200 con el HTML ya renderizado).
