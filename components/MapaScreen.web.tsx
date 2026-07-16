import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePlayas, useEventos } from '@/hooks/useContent';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants/theme';

// react-native-maps no tiene soporte oficial en web (TASK-007). En el preview
// de navegador mostramos un listado de coordenadas en su lugar; en dispositivo
// o emulador (MapaScreen.tsx) se ve el mapa real con los marcadores.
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

  const puntos = [
    ...(playas ?? [])
      .filter((p) => p.latitud != null && p.longitud != null)
      .map((p) => ({ id: `playa-${p.id}`, title: p.title, coords: `${p.latitud}, ${p.longitud}`, icon: 'sunny-outline' as const, href: `/playa/${p.id}` })),
    ...(eventos ?? [])
      .filter((e) => e.latitud != null && e.longitud != null)
      .map((e) => ({ id: `evento-${e.id}`, title: e.title, coords: `${e.latitud}, ${e.longitud}`, icon: 'calendar-outline' as const, href: `/evento/${e.id}` })),
  ];

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.notice}>
        <Ionicons name="information-circle-outline" size={18} color={Colors.primary} />
        <Text style={styles.noticeText}>El mapa nativo solo está disponible en dispositivo/emulador. Aquí tienes las coordenadas.</Text>
      </View>
      <FlatList
        data={puntos}
        keyExtractor={(p) => p.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Ionicons name={item.icon} size={20} color={Colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardCoords}>{item.coords}</Text>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.centered}>
            <Text style={styles.emptyText}>Todavía no hay contenido con coordenadas.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: Spacing.xxl },
  emptyText: { ...Typography.body, color: Colors.textMuted },
  notice: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.sm,
    backgroundColor: Colors.surfaceSecondary, padding: Spacing.md,
  },
  noticeText: { ...Typography.caption, color: Colors.textSecondary, flex: 1 },
  list: { padding: Spacing.md, gap: Spacing.sm },
  card: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    backgroundColor: Colors.surface, borderRadius: BorderRadius.md, padding: Spacing.md,
    ...Shadows.sm,
  },
  cardTitle: { ...Typography.h4, color: Colors.text },
  cardCoords: { ...Typography.caption, color: Colors.textMuted, marginTop: 2 },
});
