import { useCallback, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { ClothingCard } from '@/components/ClothingCard';
import { PrimaryButton } from '@/components/PrimaryButton';
import { COLORS } from '@/constants/colors';
import { deleteClothingItem, getClothingItems } from '@/database/clothingRepo';
import type { ClothingItem } from '@/types/clothing';

export default function ClosetScreen() {
  const [items, setItems] = useState<ClothingItem[]>([]);

  const loadItems = useCallback(() => {
    getClothingItems().then(setItems);
  }, []);

  useFocusEffect(loadItems);

  function confirmDelete(item: ClothingItem) {
    Alert.alert(
      'Eliminar prenda',
      `¿Quieres eliminar "${item.nombre}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            await deleteClothingItem(item.id);
            loadItems();
          }
        }
      ]
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Mi clóset</Text>
          <Text style={styles.subtitle}>{items.length} prendas registradas</Text>
        </View>
        <PrimaryButton title="+" onPress={() => router.push('/add-item')} style={styles.addButton} />
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>Aún no hay prendas</Text>
            <Text style={styles.emptyText}>Agrega tu primera prenda para empezar a crear combinaciones.</Text>
            <PrimaryButton title="Agregar prenda" onPress={() => router.push('/add-item')} />
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <ClothingCard item={item} onPress={() => router.push({ pathname: '/item-detail', params: { id: item.id } })} />
            <PrimaryButton title="Eliminar" variant="outline" onPress={() => confirmDelete(item)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 20,
    paddingTop: 16
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14
  },
  title: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: '900'
  },
  subtitle: {
    color: COLORS.mutedText,
    marginTop: 4
  },
  addButton: {
    width: 52,
    height: 52,
    paddingHorizontal: 0,
    paddingVertical: 0
  },
  list: {
    gap: 16,
    paddingBottom: 28
  },
  cardWrapper: {
    gap: 10
  },
  empty: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: 24,
    gap: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '900'
  },
  emptyText: {
    color: COLORS.mutedText,
    textAlign: 'center',
    lineHeight: 20
  }
});
