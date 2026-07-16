import { View, Text, StyleSheet, ScrollView, ActivityIndicator, Image } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { usePlaya } from '@/hooks/useContent';
import { Colors, Typography, Spacing, BorderRadius, FlagColors } from '@/constants/theme';

export default function PlayaDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: playa, isLoading, isError } = usePlaya(id);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color={Colors.primary} />
      </View>
    );
  }

  if (isError || !playa) {
    return (
      <View style={styles.centered}>
        <Ionicons name="cloud-offline-outline" size={48} color={Colors.border} />
        <Text style={styles.emptyText}>No se pudo cargar la playa.</Text>
      </View>
    );
  }

  const flagColor = FlagColors[playa.bandera ?? ''] ?? Colors.textMuted;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {playa.imagenUrl && <Image source={{ uri: playa.imagenUrl }} style={styles.image} />}

      <Text style={styles.title}>{playa.title}</Text>

      {playa.municipio && (
        <View style={styles.metaItem}>
          <Ionicons name="location-outline" size={16} color={Colors.textMuted} />
          <Text style={styles.metaText}>{playa.municipio}</Text>
        </View>
      )}

      <View style={styles.statsRow}>
        {playa.bandera && (
          <View style={[styles.stat, { backgroundColor: flagColor + '20' }]}>
            <Text style={[styles.statLabel, { color: flagColor }]}>Bandera</Text>
            <Text style={[styles.statValue, { color: flagColor }]}>{playa.bandera}</Text>
          </View>
        )}
        {playa.estadoMar && (
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Estado del mar</Text>
            <Text style={styles.statValue}>{playa.estadoMar}</Text>
          </View>
        )}
        {playa.ocupacion && (
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Ocupación</Text>
            <Text style={styles.statValue}>{playa.ocupacion}</Text>
          </View>
        )}
        {playa.longitudMetros != null && (
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Longitud</Text>
            <Text style={styles.statValue}>{playa.longitudMetros} m</Text>
          </View>
        )}
      </View>

      {playa.accesible && (
        <View style={styles.metaItem}>
          <Ionicons name="accessibility-outline" size={16} color={Colors.success} />
          <Text style={[styles.metaText, { color: Colors.success }]}>Accesible para movilidad reducida</Text>
        </View>
      )}

      {playa.descripcion && <Text style={styles.body}>{playa.descripcion}</Text>}

      {playa.servicios.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>Servicios</Text>
          <View style={styles.tags}>
            {playa.servicios.map((s) => (
              <View key={s} style={styles.tag}><Text style={styles.tagText}>{s}</Text></View>
            ))}
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.md, paddingBottom: Spacing.xxl },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: Spacing.md },
  emptyText: { ...Typography.body, color: Colors.textMuted },
  image: { width: '100%', height: 200, borderRadius: BorderRadius.lg, marginBottom: Spacing.md, backgroundColor: Colors.surfaceSecondary },
  title: { ...Typography.h2, color: Colors.text, marginBottom: Spacing.sm },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, marginBottom: Spacing.sm },
  metaText: { ...Typography.bodySmall, color: Colors.textSecondary },
  statsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginVertical: Spacing.sm },
  stat: { backgroundColor: Colors.surfaceSecondary, borderRadius: BorderRadius.md, padding: Spacing.sm, minWidth: 100 },
  statLabel: { ...Typography.caption, color: Colors.textMuted },
  statValue: { ...Typography.h4, color: Colors.text, marginTop: 2, textTransform: 'capitalize' },
  body: { ...Typography.body, color: Colors.text, marginTop: Spacing.md, lineHeight: 22 },
  sectionTitle: { ...Typography.h4, color: Colors.text, marginTop: Spacing.lg, marginBottom: Spacing.sm },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs },
  tag: { backgroundColor: Colors.surfaceSecondary, paddingHorizontal: Spacing.sm, paddingVertical: 4, borderRadius: BorderRadius.full },
  tagText: { ...Typography.caption, color: Colors.primary },
});
