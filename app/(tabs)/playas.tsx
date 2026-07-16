import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePlayas } from '@/hooks/useContent';
import type { Playa } from '@/types/content';
import { Colors, Typography, Spacing, BorderRadius, Shadows, FlagColors } from '@/constants/theme';

function PlayaCard({ playa, onPress }: { playa: Playa; onPress: () => void }) {
  const flagColor = FlagColors[playa.bandera ?? ''] ?? Colors.textMuted;
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={[styles.flagDot, { backgroundColor: flagColor }]} />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={1}>{playa.title}</Text>
        {playa.municipio && (
          <View style={styles.row}>
            <Ionicons name="location-outline" size={12} color={Colors.textMuted} />
            <Text style={styles.rowText}>{playa.municipio}</Text>
          </View>
        )}
        <View style={styles.footer}>
          {playa.bandera && (
            <View style={[styles.badge, { backgroundColor: flagColor + '25' }]}>
              <Text style={[styles.badgeText, { color: flagColor }]}>Bandera {playa.bandera}</Text>
            </View>
          )}
          {playa.ocupacion && (
            <Text style={styles.ocupacion}>Ocupación: {playa.ocupacion}</Text>
          )}
        </View>
      </View>
      {playa.accesible && <Ionicons name="accessibility-outline" size={18} color={Colors.primary} />}
    </TouchableOpacity>
  );
}

export default function PlayasScreen() {
  const router = useRouter();
  const { data: playas, isLoading, isError, refetch, isRefetching } = usePlayas();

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
        data={playas ?? []}
        keyExtractor={(p) => p.id}
        renderItem={({ item }) => <PlayaCard playa={item} onPress={() => router.push(`/playa/${item.id}`)} />}
        contentContainerStyle={styles.list}
        onRefresh={refetch}
        refreshing={isRefetching}
        ListEmptyComponent={
          <View style={styles.centered}>
            <Ionicons name={isError ? 'cloud-offline-outline' : 'sunny-outline'} size={48} color={Colors.border} />
            <Text style={styles.emptyText}>
              {isError ? 'No se pudo conectar con el backend' : 'No hay playas todavía'}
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
  flagDot: { width: 12, height: 12, borderRadius: 6 },
  cardContent: { flex: 1 },
  cardTitle: { ...Typography.h4, color: Colors.text },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, marginTop: 2, marginBottom: Spacing.xs },
  rowText: { ...Typography.caption, color: Colors.textMuted },
  footer: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  badge: { paddingHorizontal: Spacing.sm, paddingVertical: 2, borderRadius: BorderRadius.full },
  badgeText: { ...Typography.caption, fontWeight: '600' },
  ocupacion: { ...Typography.caption, color: Colors.textMuted },
});
