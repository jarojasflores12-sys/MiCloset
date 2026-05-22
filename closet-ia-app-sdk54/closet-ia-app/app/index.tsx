import { useCallback, useState } from 'react';
import { useFocusEffect, router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '@/components/Screen';
import { PrimaryButton } from '@/components/PrimaryButton';
import { COLORS, SHADOW } from '@/constants/colors';
import { getClothingItems } from '@/database/clothingRepo';

export default function HomeScreen() {
  const [total, setTotal] = useState(0);

  useFocusEffect(
    useCallback(() => {
      getClothingItems().then((items) => setTotal(items.length));
    }, [])
  );

  return (
    <Screen>
      <View style={styles.hero}>
        <Text style={styles.kicker}>Guardar · combinar · reutilizar</Text>
        <Text style={styles.title}>Tu clóset inteligente</Text>
        <Text style={styles.description}>
          Registra tus prendas, organiza tu ropa y genera ideas de outfits con IA cuando quieras.
        </Text>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryNumber}>{total}</Text>
        <Text style={styles.summaryLabel}>{total === 1 ? 'prenda guardada' : 'prendas guardadas'}</Text>
      </View>

      <View style={styles.actions}>
        <PrimaryButton title="Agregar prenda" onPress={() => router.push('/add-item')} />
        <PrimaryButton title="Ver mi clóset" variant="secondary" onPress={() => router.push('/closet')} />
        <PrimaryButton title="Crear outfit con IA" variant="outline" onPress={() => router.push('/ai-outfits')} />
      </View>

      <View style={styles.note}>
        <Text style={styles.noteTitle}>MVP inicial</Text>
        <Text style={styles.noteText}>
          Esta versión guarda datos en tu celular. La IA funciona en modo demo hasta configurar una API key.
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: COLORS.surface,
    borderRadius: 28,
    padding: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW
  },
  kicker: {
    color: COLORS.primaryDark,
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 10
  },
  title: {
    color: COLORS.text,
    fontSize: 32,
    fontWeight: '900',
    lineHeight: 36
  },
  description: {
    color: COLORS.mutedText,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 12
  },
  summaryCard: {
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border
  },
  summaryNumber: {
    color: COLORS.primaryDark,
    fontSize: 42,
    fontWeight: '900'
  },
  summaryLabel: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700'
  },
  actions: {
    gap: 12
  },
  note: {
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  noteTitle: {
    color: COLORS.text,
    fontWeight: '800',
    marginBottom: 6
  },
  noteText: {
    color: COLORS.mutedText,
    lineHeight: 20
  }
});
