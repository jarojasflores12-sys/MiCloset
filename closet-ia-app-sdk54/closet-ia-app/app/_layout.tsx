import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { initDatabase } from '@/database/db';
import { COLORS } from '@/constants/colors';

export default function RootLayout() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initDatabase()
      .catch((error) => console.error('Error inicializando base de datos:', error))
      .finally(() => setReady(true));
  }, []);

  if (!ready) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.background }}>
        <ActivityIndicator color={COLORS.primary} />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.background },
          headerTintColor: COLORS.text,
          headerTitleStyle: { fontWeight: '800' },
          contentStyle: { backgroundColor: COLORS.background }
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Clóset IA' }} />
        <Stack.Screen name="add-item" options={{ title: 'Agregar prenda' }} />
        <Stack.Screen name="closet" options={{ title: 'Mi clóset' }} />
        <Stack.Screen name="item-detail" options={{ title: 'Detalle' }} />
        <Stack.Screen name="ai-outfits" options={{ title: 'Outfits con IA' }} />
      </Stack>
    </>
  );
}
