import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import MapView, { Marker } from 'react-native-maps';
import { usePlayas, useEventos } from '@/hooks/useContent';
import { MAP_CENTER } from '@/constants/config';
import { Colors, FlagColors } from '@/constants/theme';

export default function MapaScreen() {
  const router = useRouter();
  const { data: playas, isLoading: loadingPlayas } = usePlayas();
  const { data: eventos, isLoading: loadingEventos } = useEventos();

  if (loadingPlayas || loadingEventos) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color={Colors.primary} />
      </View>
    );
  }

  return (
    <MapView style={styles.map} initialRegion={MAP_CENTER}>
      {(playas ?? [])
        .filter((p) => p.latitud != null && p.longitud != null)
        .map((p) => (
          <Marker
            key={`playa-${p.id}`}
            coordinate={{ latitude: p.latitud!, longitude: p.longitud! }}
            title={p.title}
            description={p.municipio}
            pinColor={FlagColors[p.bandera ?? ''] ?? Colors.primary}
            onCalloutPress={() => router.push(`/playa/${p.id}`)}
          />
        ))}
      {(eventos ?? [])
        .filter((e) => e.latitud != null && e.longitud != null)
        .map((e) => (
          <Marker
            key={`evento-${e.id}`}
            coordinate={{ latitude: e.latitud!, longitude: e.longitud! }}
            title={e.title}
            description={e.municipio}
            pinColor={Colors.accent}
            onCalloutPress={() => router.push(`/evento/${e.id}`)}
          />
        ))}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: { flex: 1 },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
