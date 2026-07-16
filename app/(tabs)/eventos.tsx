import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEventos } from '@/hooks/useContent';
import type { Evento } from '@/types/content';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants/theme';

function formatFecha(iso?: string) {
  if (!iso) return { day: '--', month: '' };
  const d = new Date(iso);
  const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  return { day: String(d.getDate()), month: meses[d.getMonth()] };
}

function EventoCard({ evento, onPress }: { evento: Evento; onPress: () => void }) {
  const { day, month } = formatFecha(evento.fechaInicio);
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.dateBadge}>
        <Text style={styles.dateDay}>{day}</Text>
        <Text style={styles.dateMonth}>{month}</Text>
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={2}>{evento.title}</Text>
        {evento.municipio && (
          <View style={styles.row}>
            <Ionicons name="location-outline" size={12} color={Colors.textMuted} />
            <Text style={styles.rowText} numberOfLines={1}>{evento.municipio}</Text>
          </View>
        )}
        <View style={styles.footer}>
          {evento.categorias[0] && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{evento.categorias[0]}</Text>
            </View>
          )}
          {evento.precio && <Text style={styles.precio}>{evento.precio}</Text>}
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function EventosScreen() {
  const router = useRouter();
  const { data: eventos, isLoading, isError, refetch, isRefetching } = useEventos();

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
        data={eventos ?? []}
        keyExtractor={(e) => e.id}
        renderItem={({ item }) => <EventoCard evento={item} onPress={() => router.push(`/evento/${item.id}`)} />}
        contentContainerStyle={styles.list}
        onRefresh={refetch}
        refreshing={isRefetching}
        ListEmptyComponent={
          <View style={styles.centered}>
            <Ionicons name={isError ? 'cloud-offline-outline' : 'calendar-outline'} size={48} color={Colors.border} />
            <Text style={styles.emptyText}>
              {isError ? 'No se pudo conectar con el backend' : 'No hay eventos todavía'}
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
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    ...Shadows.sm,
  },
  dateBadge: { width: 60, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', padding: Spacing.sm },
  dateDay: { fontSize: 24, fontWeight: '800', color: Colors.white, lineHeight: 28 },
  dateMonth: { ...Typography.caption, color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase' },
  cardContent: { flex: 1, padding: Spacing.md },
  cardTitle: { ...Typography.h4, color: Colors.text, marginBottom: Spacing.xs },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, marginBottom: Spacing.sm },
  rowText: { ...Typography.caption, color: Colors.textMuted, flex: 1 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  badge: { backgroundColor: Colors.primaryLighter + '30', paddingHorizontal: Spacing.sm, paddingVertical: 2, borderRadius: BorderRadius.full },
  badgeText: { ...Typography.caption, color: Colors.primary },
  precio: { ...Typography.caption, color: Colors.accent, fontWeight: '700' },
});
