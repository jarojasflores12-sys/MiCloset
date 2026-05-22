import { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/Screen';
import { COLORS, SHADOW } from '@/constants/colors';
import { getClothingItemById } from '@/database/clothingRepo';
import type { ClothingItem } from '@/types/clothing';

function DetailRow({ label, value }: { label: string; value?: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value?.trim() || 'Sin información'}</Text>
    </View>
  );
}

export default function ItemDetailScreen() {
  const params = useLocalSearchParams<{ id?: string }>();
  const [item, setItem] = useState<ClothingItem | null>(null);

  useEffect(() => {
    const id = Number(params.id);
    if (!Number.isNaN(id)) {
      getClothingItemById(id).then(setItem);
    }
  }, [params.id]);

  if (!item) {
    return (
      <Screen>
        <Text style={styles.value}>No se encontró la prenda.</Text>
      </Screen>
    );
  }

  return (
    <Screen>
      <Image source={{ uri: item.imagenUri }} style={styles.image} />

      <View style={styles.card}>
        <Text style={styles.title}>{item.nombre}</Text>
        <Text style={styles.subtitle}>{item.tipo} · {item.color || 'Color sin definir'}</Text>

        <DetailRow label="Temporada" value={item.temporada} />
        <DetailRow label="Ocasión" value={item.ocasion} />
        <DetailRow label="Nivel de abrigo" value={item.nivelAbrigo} />
        <DetailRow label="Notas" value={item.notas} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: 360,
    borderRadius: 28,
    backgroundColor: COLORS.surfaceAlt
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: 18,
    gap: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW
  },
  title: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: '900'
  },
  subtitle: {
    color: COLORS.mutedText,
    fontWeight: '700'
  },
  row: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 12,
    gap: 4
  },
  label: {
    color: COLORS.primaryDark,
    fontSize: 13,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 0.5
  },
  value: {
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 21
  }
});
