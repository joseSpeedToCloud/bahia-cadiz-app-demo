import { View, Text, StyleSheet, ScrollView, ActivityIndicator, Image, Linking, TouchableOpacity } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useEvento } from '@/hooks/useContent';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';

function formatFechaHora(iso?: string) {
  if (!iso) return undefined;
  const d = new Date(iso);
  return d.toLocaleString('es-ES', { dateStyle: 'long', timeStyle: 'short' });
}

export default function EventoDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: evento, isLoading, isError } = useEvento(id);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color={Colors.primary} />
      </View>
    );
  }

  if (isError || !evento) {
    return (
      <View style={styles.centered}>
        <Ionicons name="cloud-offline-outline" size={48} color={Colors.border} />
        <Text style={styles.emptyText}>No se pudo cargar el evento.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {evento.imagenUrl && <Image source={{ uri: evento.imagenUrl }} style={styles.image} />}

      <Text style={styles.title}>{evento.title}</Text>

      <View style={styles.metaRow}>
        {evento.municipio && (
          <View style={styles.metaItem}>
            <Ionicons name="location-outline" size={16} color={Colors.textMuted} />
            <Text style={styles.metaText}>{evento.municipio}</Text>
          </View>
        )}
        {evento.precio && (
          <View style={styles.metaItem}>
            <Ionicons name="pricetag-outline" size={16} color={Colors.textMuted} />
            <Text style={styles.metaText}>{evento.precio}</Text>
          </View>
        )}
      </View>

      {formatFechaHora(evento.fechaInicio) && (
        <View style={styles.metaItem}>
          <Ionicons name="calendar-outline" size={16} color={Colors.textMuted} />
          <Text style={styles.metaText}>{formatFechaHora(evento.fechaInicio)}</Text>
        </View>
      )}

      {evento.direccion && (
        <View style={styles.metaItem}>
          <Ionicons name="navigate-outline" size={16} color={Colors.textMuted} />
          <Text style={styles.metaText}>{evento.direccion}</Text>
        </View>
      )}

      {evento.accesible && (
        <View style={styles.metaItem}>
          <Ionicons name="accessibility-outline" size={16} color={Colors.success} />
          <Text style={[styles.metaText, { color: Colors.success }]}>Evento accesible</Text>
        </View>
      )}

      {evento.descripcion && <Text style={styles.body}>{evento.descripcion}</Text>}

      {evento.categorias.length > 0 && (
        <View style={styles.tags}>
          {evento.categorias.map((c) => (
            <View key={c} style={styles.tag}><Text style={styles.tagText}>{c}</Text></View>
          ))}
        </View>
      )}

      {evento.organizador && <Text style={styles.organizador}>Organiza: {evento.organizador}</Text>}

      {evento.enlace && (
        <TouchableOpacity style={styles.linkButton} onPress={() => Linking.openURL(evento.enlace!)}>
          <Text style={styles.linkButtonText}>Más información / entradas</Text>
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
  metaRow: { flexDirection: 'row', gap: Spacing.lg, marginBottom: Spacing.xs },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, marginBottom: Spacing.xs },
  metaText: { ...Typography.bodySmall, color: Colors.textSecondary },
  body: { ...Typography.body, color: Colors.text, marginTop: Spacing.md, lineHeight: 22 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs, marginTop: Spacing.md },
  tag: { backgroundColor: Colors.surfaceSecondary, paddingHorizontal: Spacing.sm, paddingVertical: 4, borderRadius: BorderRadius.full },
  tagText: { ...Typography.caption, color: Colors.primary },
  organizador: { ...Typography.caption, color: Colors.textMuted, marginTop: Spacing.md },
  linkButton: { backgroundColor: Colors.primary, borderRadius: BorderRadius.md, padding: Spacing.md, alignItems: 'center', marginTop: Spacing.lg },
  linkButtonText: { ...Typography.button, color: Colors.white },
});
