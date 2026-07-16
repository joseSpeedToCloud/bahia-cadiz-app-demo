import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRutas } from '@/hooks/useContent';
import type { Ruta } from '@/types/content';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants/theme';

const TIPO_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  ciclista: 'bicycle-outline',
  senderismo: 'walk-outline',
  accesible: 'accessibility-outline',
  urbana: 'business-outline',
};

function RutaCard({ ruta, onPress }: { ruta: Ruta; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.iconWrap}>
        <Ionicons name={TIPO_ICONS[ruta.tipo ?? ''] ?? 'trail-sign-outline'} size={22} color={Colors.primary} />
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={1}>{ruta.title}</Text>
        <View style={styles.footer}>
          {ruta.distanciaKm != null && <Text style={styles.meta}>{ruta.distanciaKm} km</Text>}
          {ruta.duracionMin != null && <Text style={styles.meta}>· {ruta.duracionMin} min</Text>}
          {ruta.dificultad && <Text style={styles.meta}>· Dificultad {ruta.dificultad}</Text>}
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function RutasScreen() {
  const router = useRouter();
  const { data: rutas, isLoading, isError, refetch, isRefetching } = useRutas();

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color={Colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <FlatList
        data={rutas ?? []}
        keyExtractor={(r) => r.id}
        renderItem={({ item }) => <RutaCard ruta={item} onPress={() => router.push(`/ruta/${item.id}`)} />}
        contentContainerStyle={styles.list}
        onRefresh={refetch}
        refreshing={isRefetching}
        ListEmptyComponent={
          <View style={styles.centered}>
            <Ionicons name={isError ? 'cloud-offline-outline' : 'bicycle-outline'} size={48} color={Colors.border} />
            <Text style={styles.emptyText}>
              {isError ? 'No se pudo conectar con el backend' : 'No hay rutas todavía'}
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: Spacing.md, paddingTop: Spacing.xxl },
  emptyText: { ...Typography.body, color: Colors.textMuted },
  list: { padding: Spacing.md, gap: Spacing.md },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    gap: Spacing.md,
    ...Shadows.sm,
  },
  iconWrap: {
    width: 44, height: 44, borderRadius: BorderRadius.md,
    backgroundColor: Colors.surfaceSecondary, alignItems: 'center', justifyContent: 'center',
  },
  cardContent: { flex: 1 },
  cardTitle: { ...Typography.h4, color: Colors.text, marginBottom: 2 },
  footer: { flexDirection: 'row', gap: 4 },
  meta: { ...Typography.caption, color: Colors.textMuted },
});
