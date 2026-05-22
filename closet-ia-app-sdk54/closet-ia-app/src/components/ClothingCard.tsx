import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, SHADOW } from '@/constants/colors';
import type { ClothingItem } from '@/types/clothing';

type Props = {
  item: ClothingItem;
  onPress?: () => void;
  selected?: boolean;
};

export function ClothingCard({ item, onPress, selected = false }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, selected && styles.selected, pressed && styles.pressed]}
    >
      <Image source={{ uri: item.imagenUri }} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={1}>{item.nombre}</Text>
        <Text style={styles.meta} numberOfLines={1}>{item.tipo} · {item.color || 'Color sin definir'}</Text>
        <Text style={styles.badge}>{item.temporada || 'Sin temporada'}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW
  },
  selected: {
    borderColor: COLORS.primary,
    borderWidth: 2
  },
  pressed: {
    opacity: 0.88
  },
  image: {
    width: '100%',
    height: 180,
    backgroundColor: COLORS.surfaceAlt
  },
  body: {
    padding: 14,
    gap: 6
  },
  name: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '800'
  },
  meta: {
    color: COLORS.mutedText,
    fontSize: 13
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.surfaceAlt,
    color: COLORS.primaryDark,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: '700'
  }
});
