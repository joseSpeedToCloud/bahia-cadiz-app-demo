// En dispositivo físico o emulador, "localhost" apunta al propio dispositivo, no al
// host que corre Drupal. Ajustar EXPO_PUBLIC_API_URL (ver .env.example) a la IP local
// de la máquina (ej: http://192.168.1.50:8080) para TASK-008.
export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8080';

// Centro aproximado de la Bahía de Cádiz para el tab de Mapa.
export const MAP_CENTER = {
  latitude: 36.53,
  longitude: -6.29,
  latitudeDelta: 0.35,
  longitudeDelta: 0.35,
};
