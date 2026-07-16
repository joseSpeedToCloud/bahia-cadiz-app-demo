import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants/theme';

const SHORTCUTS = [
  { href: '/(tabs)/eventos', icon: 'calendar-outline', label: 'Agenda de Eventos', desc: 'Cultura, ocio y actividades de los municipios' },
  { href: '/(tabs)/playas', icon: 'sunny-outline', label: 'Playas', desc: 'Estado del mar, banderas y ocupación en tiempo real' },
  { href: '/(tabs)/rutas', icon: 'bicycle-outline', label: 'Movilidad Sostenible', desc: 'Rutas ciclistas, senderistas y accesibles' },
  { href: '/(tabs)/mapa', icon: 'map-outline', label: 'Mapa', desc: 'Todo lo anterior localizado en el mapa' },
] as const;

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Bahía de Cádiz</Text>
        <Text style={styles.heroSubtitle}>Demo de app móvil — expediente 312/2026</Text>
      </View>

      <View style={styles.list}>
        {SHORTCUTS.map((s) => (
          <TouchableOpacity key={s.href} style={styles.card} onPress={() => router.push(s.href as any)}>
            <View style={styles.iconWrap}>
              <Ionicons name={s.icon as any} size={24} color={Colors.primary} />
            </View>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>{s.label}</Text>
              <Text style={styles.cardDesc}>{s.desc}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.textMuted} />
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  hero: { backgroundColor: Colors.primary, padding: Spacing.lg, paddingTop: Spacing.xl },
  heroTitle: { ...Typography.h1, color: Colors.white },
  heroSubtitle: { ...Typography.bodySmall, color: 'rgba(255,255,255,0.85)', marginTop: Spacing.xs },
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
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardText: { flex: 1 },
  cardTitle: { ...Typography.h4, color: Colors.text },
  cardDesc: { ...Typography.caption, color: Colors.textMuted, marginTop: 2 },
});
