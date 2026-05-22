import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { ClothingCard } from '@/components/ClothingCard';
import { PrimaryButton } from '@/components/PrimaryButton';
import { COLORS } from '@/constants/colors';
import { getClothingItems } from '@/database/clothingRepo';
import { generateOutfitIdeas } from '@/services/aiService';
import type { ClothingItem } from '@/types/clothing';

export default function AiOutfitsScreen() {
  const [items, setItems] = useState<ClothingItem[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [contexto, setContexto] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      getClothingItems().then(setItems);
    }, [])
  );

  const selectedItems = useMemo(
    () => items.filter((item) => selectedIds.includes(item.id)),
    [items, selectedIds]
  );

  function toggleItem(id: number) {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((itemId) => itemId !== id) : [...current, id]
    );
  }

  async function handleGenerate() {
    try {
      setLoading(true);
      setResult('');
      const text = await generateOutfitIdeas({ prendas: selectedItems, contexto });
      setResult(text);
    } catch (error) {
      console.error(error);
      setResult('No se pudo generar la propuesta. Revisa la API key o intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <Text style={styles.title}>Crear outfit</Text>
            <Text style={styles.subtitle}>Selecciona prendas guardadas y agrega contexto si quieres algo más específico.</Text>

            <TextInput
              value={contexto}
              onChangeText={setContexto}
              placeholder="Ej: look para día frío, casual, con falda o vestido"
              placeholderTextColor={COLORS.mutedText}
              multiline
              style={styles.contextInput}
            />

            <PrimaryButton
              title={loading ? 'Generando...' : `Generar con ${selectedItems.length} prenda(s)`}
              disabled={loading || selectedItems.length === 0}
              onPress={handleGenerate}
            />

            {loading ? <ActivityIndicator color={COLORS.primary} /> : null}

            {result ? (
              <View style={styles.resultBox}>
                <Text style={styles.resultTitle}>Propuesta</Text>
                <Text style={styles.resultText}>{result}</Text>
              </View>
            ) : null}

            <Text style={styles.sectionTitle}>Prendas disponibles</Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No hay prendas guardadas</Text>
            <Text style={styles.emptyText}>Primero agrega prendas a tu clóset.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <ClothingCard
            item={item}
            selected={selectedIds.includes(item.id)}
            onPress={() => toggleItem(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  content: {
    padding: 20,
    gap: 16,
    paddingBottom: 30
  },
  headerBlock: {
    gap: 14
  },
  title: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: '900'
  },
  subtitle: {
    color: COLORS.mutedText,
    lineHeight: 21
  },
  contextInput: {
    minHeight: 92,
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    color: COLORS.text,
    textAlignVertical: 'top'
  },
  resultBox: {
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  resultTitle: {
    color: COLORS.primaryDark,
    fontWeight: '900',
    marginBottom: 8,
    fontSize: 16
  },
  resultText: {
    color: COLORS.text,
    lineHeight: 21
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '900',
    marginTop: 6
  },
  empty: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: 20,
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
    marginTop: 8
  }
});
