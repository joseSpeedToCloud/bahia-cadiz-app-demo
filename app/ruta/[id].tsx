import { View, Text, StyleSheet, ScrollView, ActivityIndicator, Image, Linking, TouchableOpacity } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useRuta } from '@/hooks/useContent';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';

export default function RutaDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: ruta, isLoading, isError } = useRuta(id);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color={Colors.primary} />
      </View>
    );
  }

  if (isError || !ruta) {
    return (
      <View style={styles.centered}>
        <Ionicons name="cloud-offline-outline" size={48} color={Colors.border} />
        <Text style={styles.emptyText}>No se pudo cargar la ruta.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {ruta.imagenUrl && <Image source={{ uri: ruta.imagenUrl }} style={styles.image} />}

      <Text style={styles.title}>{ruta.title}</Text>

      {ruta.tipo && (
        <View style={styles.metaItem}>
          <Ionicons name="bicycle-outline" size={16} color={Colors.textMuted} />
          <Text style={[styles.metaText, { textTransform: 'capitalize' }]}>{ruta.tipo}</Text>
        </View>
      )}

      <View style={styles.statsRow}>
        {ruta.distanciaKm != null && (
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Distancia</Text>
            <Text style={styles.statValue}>{ruta.distanciaKm} km</Text>
          </View>
        )}
        {ruta.duracionMin != null && (
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Duración</Text>
            <Text style={styles.statValue}>{ruta.duracionMin} min</Text>
          </View>
        )}
        {ruta.dificultad && (
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Dificultad</Text>
            <Text style={styles.statValue}>{ruta.dificultad}</Text>
          </View>
        )}
      </View>

      {ruta.municipios.length > 0 && (
        <Text style={styles.metaText}>Recorre: {ruta.municipios.join(', ')}</Text>
      )}

      {ruta.descripcion && <Text style={styles.body}>{ruta.descripcion}</Text>}

      {ruta.trackUrl && (
        <TouchableOpacity style={styles.linkButton} onPress={() => Linking.openURL(ruta.trackUrl!)}>
          <Ionicons name="download-outline" size={18} color={Colors.white} />
          <Text style={styles.linkButtonText}>Descargar track (GPX/KML)</Text>
        </TouchableOpacity>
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
  metaText: { ...Typography.bodySmall, color: Colors.textSecondary, marginBottom: Spacing.sm },
  statsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginVertical: Spacing.sm },
  stat: { backgroundColor: Colors.surfaceSecondary, borderRadius: BorderRadius.md, padding: Spacing.sm, minWidth: 90 },
  statLabel: { ...Typography.caption, color: Colors.textMuted },
  statValue: { ...Typography.h4, color: Colors.text, marginTop: 2, textTransform: 'capitalize' },
  body: { ...Typography.body, color: Colors.text, marginTop: Spacing.md, lineHeight: 22 },
  linkButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.sm,
    backgroundColor: Colors.primary, borderRadius: BorderRadius.md, padding: Spacing.md, marginTop: Spacing.lg,
  },
  linkButtonText: { ...Typography.button, color: Colors.white },
});
